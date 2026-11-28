#!/usr/bin/env node
/**
 * install.mjs — transactional Vitruvius installer.
 *
 * Project installs carry a self-contained `.vitruvius/` runtime plus native
 * host adapters. Global installs carry the selected skills and runtime under
 * each harness's global root. Every install writes an ownership receipt;
 * doctor verifies it and uninstall removes only unchanged owned files.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { hosts, homeHosts } from "./contract.mjs";
import { product, scopes, skillsForScope } from "./catalog.mjs";
import { renderAdapterFiles } from "./render.mjs";
import { walkFiles } from "../scripts/fs-walk.mjs";

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RECEIPT = ".vitruvius-install.json";
const USAGE = `install.mjs — install Vitruvius host adapters and runtime.

Usage:
  node installer/install.mjs --target <dir> (--host <id>... | --all) [--scope <scope>] [--skill <name>]...
  node installer/install.mjs --global (--host <id>... | --all) [--scope <scope>] [--skill <name>]...
  node installer/install.mjs --target <dir> --doctor
  node installer/install.mjs --target <dir> --uninstall
  node installer/install.mjs --global --host <id> --doctor
  node installer/install.mjs --global --host <id> --uninstall

Options:
  --target <dir>   Project root (default: current directory)
  --global         Install into a harness global config root
  --host <id>      Select one host (repeatable); required unless --all
  --all            Select every host for the chosen mode
  --scope <scope>  core | disciplines | advanced | applications | full (default: core)
  --skill <name>   Select one skill (repeatable); overrides --scope
  --dry-run        Print the plan and conflicts without writing
  --force          Overwrite conflicting files that are not receipt-owned
  --doctor         Verify an existing install receipt and runtime
  --uninstall      Remove unchanged files named by the receipt
  --help           Show this message

Project hosts: ${hosts.map((host) => host.id).join(", ")}
Global hosts:  ${homeHosts.map((host) => host.id).join(", ")}`;

function parseArgs(argv) {
  const options = {
    target: process.cwd(), hosts: [], all: false, global: false, help: false,
    scope: "core", skills: [], dryRun: false, force: false, doctor: false, uninstall: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target" && argv[i + 1]) options.target = argv[++i];
    else if (arg === "--host" && argv[i + 1]) options.hosts.push(argv[++i]);
    else if (arg === "--all") options.all = true;
    else if (arg === "--global") options.global = true;
    else if (arg === "--scope" && argv[i + 1]) options.scope = argv[++i];
    else if (arg === "--skill" && argv[i + 1]) options.skills.push(argv[++i]);
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--force") options.force = true;
    else if (arg === "--doctor") options.doctor = true;
    else if (arg === "--uninstall") options.uninstall = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else {
      console.error(`Unknown argument: ${arg} (try --help)`);
      process.exit(2);
    }
  }
  return options;
}

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const display = (root, path) => relative(root, path).split(sep).join("/");

/** The global skill-discovery root for a host, honoring its env override. */
export function resolveHomeRoot(host, env = process.env, home = homedir()) {
  const spec = host.home;
  if (spec.env && env[spec.env]) return join(env[spec.env], ...spec.suffix);
  return join(home, ...spec.fallback);
}

function availableSkills() {
  return readdirSync(join(REPO_ROOT, "skills"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(REPO_ROOT, "skills", entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

function selectedSkills(options) {
  const available = availableSkills();
  const requested = options.skills.length > 0 ? [...new Set(options.skills)] : skillsForScope(options.scope);
  const unknown = requested.filter((skill) => !available.includes(skill));
  if (unknown.length > 0) throw new Error(`Unknown skill(s): ${unknown.join(", ")}. Available: ${available.join(", ")}`);
  return requested;
}

function runtimeFiles(skills, global) {
  const files = [];
  const addTree = (sourceRoot, destinationRoot) => {
    for (const source of walkFiles(sourceRoot)) {
      files.push({ source, path: join(destinationRoot, relative(sourceRoot, source)) });
    }
  };
  if (global) {
    for (const skill of skills) addTree(join(REPO_ROOT, "skills", skill), skill);
    addTree(join(REPO_ROOT, "agents"), "agents");
    addTree(join(REPO_ROOT, "references"), "references");
    addTree(join(REPO_ROOT, "scripts"), "scripts");
    files.push({ source: join(REPO_ROOT, "references", "host-rules.md"), path: "host-rules.md" });
  } else {
    for (const skill of skills) addTree(join(REPO_ROOT, "skills", skill), join(".vitruvius", "skills", skill));
    addTree(join(REPO_ROOT, "agents"), join(".vitruvius", "agents"));
    addTree(join(REPO_ROOT, "references"), join(".vitruvius", "references"));
    addTree(join(REPO_ROOT, "scripts"), join(".vitruvius", "scripts"));
    files.push({ source: join(REPO_ROOT, "references", "host-rules.md"), path: join(".vitruvius", "host-rules.md") });
  }
  return files;
}

function adapterFiles(hostIds, repoRoot = REPO_ROOT) {
  return renderAdapterFiles({ repoRoot, hostIds }).map((file) => ({ path: file.path, content: file.content }));
}

function buildPlan(options, hostEntries, skills) {
  const files = new Map();
  const global = options.global;
  for (const host of hostEntries) {
    const root = global ? join(resolveHomeRoot(host), product.name) : resolve(options.target);
    for (const file of runtimeFiles(skills, global)) files.set(join(root, file.path), { ...file, path: join(root, file.path), root });
    if (!global) {
      for (const entry of host.copy ?? []) {
        const source = join(REPO_ROOT, entry.from);
        const sourceFiles = statSync(source).isFile() ? [source] : walkFiles(source);
        for (const sourceFile of sourceFiles) {
          const destination = statSync(source).isFile() ? entry.to : join(entry.to, relative(source, sourceFile));
          const path = join(root, destination);
          files.set(path, { source: sourceFile, path, root });
        }
      }
      for (const file of adapterFiles([host.id])) files.set(join(root, file.path), { ...file, path: join(root, file.path), root });
    }
  }
  return [...files.values()];
}

function fileBytes(file) {
  return file.content !== undefined ? Buffer.from(file.content, "utf8") : readFileSync(file.source);
}

function conflicts(plan, force) {
  const found = [];
  for (const file of plan) {
    const absolute = file.path;
    if (!existsSync(absolute)) continue;
    if (!statSync(absolute).isFile()) {
      found.push(`${display(file.root, absolute)} exists and is not a regular file`);
      continue;
    }
    if (!readFileSync(absolute).equals(fileBytes(file))) {
      found.push(`${display(file.root, absolute)} differs${force ? " (will overwrite)" : ""}`);
    }
  }
  return found;
}

function writePlan(plan, options, skills, hostEntries) {
  const receipts = new Map();
  for (const file of plan) {
    mkdirSync(dirname(file.path), { recursive: true });
    if (file.content !== undefined) writeFileSync(file.path, file.content);
    else copyFileSync(file.source, file.path);
  }
  for (const host of hostEntries) {
    const root = options.global ? join(resolveHomeRoot(host), product.name) : resolve(options.target);
    const owned = plan.filter((file) => file.root === root);
    const receipt = {
      schema: "vitruvius-install.v1",
      product: product.name,
      version: product.version,
      host: host.id,
      mode: options.global ? "global" : "project",
      scope: options.scope,
      skills,
      installed_on: new Date().toISOString(),
      files: owned.map((file) => {
        const bytes = fileBytes(file);
        return { path: display(root, file.path), sha256: sha256(bytes), bytes: bytes.length };
      }),
    };
    const receiptPath = join(root, RECEIPT);
    writeFileSync(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`);
    receipts.set(root, receiptPath);
  }
  return receipts;
}

function readReceipt(root) {
  const path = join(root, RECEIPT);
  if (!existsSync(path)) throw new Error(`No install receipt at ${path}`);
  const receipt = JSON.parse(readFileSync(path, "utf8"));
  if (receipt.schema !== "vitruvius-install.v1" || receipt.product !== product.name) {
    throw new Error(`Unrecognized install receipt at ${path}`);
  }
  return { receipt, path };
}

function verifyReceipt(root) {
  const { receipt } = readReceipt(root);
  const problems = [];
  for (const file of receipt.files) {
    const absolute = join(root, file.path);
    if (!existsSync(absolute)) {
      problems.push(`missing ${file.path}`);
      continue;
    }
    const bytes = readFileSync(absolute);
    if (sha256(bytes) !== file.sha256 || bytes.length !== file.bytes) problems.push(`changed ${file.path}`);
  }
  const required = receipt.mode === "project"
    ? [".vitruvius/skills/vitruvius/SKILL.md", ".vitruvius/agents/researcher.md", ".vitruvius/scripts/scholarly-evidence-contract.mjs"]
    : ["vitruvius/SKILL.md", "agents/researcher.md", "scripts/scholarly-evidence-contract.mjs"];
  for (const path of required) if (!existsSync(join(root, path))) problems.push(`runtime missing ${path}`);
  return { receipt, problems };
}

function removeEmptyParents(root, start) {
  let current = start;
  while (current !== root && current.startsWith(`${root}${sep}`)) {
    try {
      if (readdirSync(current).length > 0) break;
      rmSync(current, { recursive: false });
    } catch { break; }
    current = dirname(current);
  }
}

function uninstall(root) {
  const { receipt, path } = readReceipt(root);
  const problems = [];
  let removed = 0;
  for (const file of receipt.files) {
    const absolute = join(root, file.path);
    if (!existsSync(absolute)) continue;
    const bytes = readFileSync(absolute);
    if (sha256(bytes) !== file.sha256 || bytes.length !== file.bytes) {
      problems.push(`refusing to remove changed file ${file.path}`);
      continue;
    }
    rmSync(absolute);
    removed++;
    removeEmptyParents(root, dirname(absolute));
  }
  if (problems.length === 0) {
    rmSync(path, { force: true });
    removeEmptyParents(root, dirname(path));
  }
  return { receipt, removed, problems };
}

const options = parseArgs(process.argv.slice(2));
if (options.help) {
  console.log(USAGE);
  process.exit(0);
}

try {
  if (!scopes.includes(options.scope)) throw new Error(`Unknown scope "${options.scope}". Expected: ${scopes.join(", ")}`);
  if (options.doctor && options.uninstall) throw new Error("Choose either --doctor or --uninstall");
  if ((options.doctor || options.uninstall) && options.global && options.hosts.length === 0) {
    throw new Error("Global doctor/uninstall requires at least one --host");
  }

  if (options.doctor || options.uninstall) {
    const roots = options.global
      ? options.hosts.map((id) => {
          const host = homeHosts.find((entry) => entry.id === id);
          if (!host) throw new Error(`Unknown global host "${id}"`);
          return join(resolveHomeRoot(host), product.name);
        })
      : [resolve(options.target)];
    let failed = false;
    for (const root of roots) {
      if (options.doctor) {
        const { receipt, problems } = verifyReceipt(root);
        if (problems.length > 0) {
          failed = true;
          console.error(`FAIL: ${root}\n${problems.map((p) => `- ${p}`).join("\n")}`);
        } else {
          console.log(`PASS: ${root} — ${receipt.files.length} owned files, ${receipt.skills.length} skills, version ${receipt.version}`);
        }
      } else {
        const { receipt, removed, problems } = uninstall(root);
        if (problems.length > 0) {
          failed = true;
          console.error(`PARTIAL: ${root}\n${problems.map((p) => `- ${p}`).join("\n")}`);
        } else {
          console.log(`PASS: removed ${removed} unchanged file(s) from ${root}`);
        }
      }
    }
    process.exit(failed ? 1 : 0);
  }

  const manifest = options.global ? homeHosts : hosts;
  const known = new Map(manifest.map((host) => [host.id, host]));
  if (options.hosts.length === 0 && !options.all) {
    throw new Error(`Select at least one --host or pass --all. Known hosts: ${[...known.keys()].join(", ")}`);
  }
  const selectedHostIds = [...new Set(options.all ? manifest.map((host) => host.id) : options.hosts)];
  for (const id of selectedHostIds) {
    if (!known.has(id)) throw new Error(`Unknown ${options.global ? "global " : ""}host "${id}". Known hosts: ${[...known.keys()].join(", ")}`);
  }
  const hostEntries = selectedHostIds.map((id) => known.get(id));
  const skills = selectedSkills(options);
  const plan = buildPlan(options, hostEntries, skills);
  const foundConflicts = conflicts(plan, options.force);
  const report = {
    product: product.name,
    version: product.version,
    mode: options.global ? "global" : "project",
    hosts: selectedHostIds,
    scope: options.scope,
    skills,
    files: plan.length,
    conflicts: foundConflicts,
  };
  if (options.dryRun) {
    console.log(JSON.stringify(report, null, 2));
    process.exit(foundConflicts.length > 0 && !options.force ? 1 : 0);
  }
  if (foundConflicts.length > 0 && !options.force) {
    console.error(`Refusing to overwrite ${foundConflicts.length} conflicting file(s). Use --force only when you own these paths:\n${foundConflicts.map((p) => `- ${p}`).join("\n")}`);
    process.exit(1);
  }
  const receipts = writePlan(plan, options, skills, hostEntries);
  console.log(`Installed ${product.name} ${product.version} for ${selectedHostIds.join(", ")} (${skills.length} skills, ${plan.length} files).`);
  for (const [root, receipt] of receipts) console.log(`  receipt: ${receipt}`);
} catch (error) {
  console.error(`install: ${error.message}`);
  process.exit(1);
}
