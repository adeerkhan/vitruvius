#!/usr/bin/env node
/**
 * baseline-run.mjs — drive the fixed baseline cases through an external host.
 *
 * The external runner contract is deliberately small:
 *   node <runner.mjs> --prompt <file> --output-dir <isolated-dir>
 *            --condition <baseline|with-vitruvius> --case <id> --model <name> --host <name>
 *
 * The runner writes answer.md, sources/, and run.json ({session_id, cost_usd?,
 * notes?}) into --output-dir. This script creates isolated directories outside
 * the repository, emits the exact prompts, preserves source bytes, validates the
 * records, and scores complete pairs. It never calls a model itself.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { compareConditions, validateCaseSet, validateRecord } from "./baseline-scoring.mjs";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const casesPath = join(repoRoot, "evals", "baseline", "cases.json");
const promptScript = join(repoRoot, "scripts", "baseline-prompt.mjs");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function parseArgs(argv) {
  const options = { runner: null, model: null, host: null, out: null, cases: casesPath, condition: "both", caseId: null, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--runner" && argv[i + 1]) options.runner = argv[++i];
    else if (arg === "--model" && argv[i + 1]) options.model = argv[++i];
    else if (arg === "--host" && argv[i + 1]) options.host = argv[++i];
    else if (arg === "--out" && argv[i + 1]) options.out = argv[++i];
    else if (arg === "--cases" && argv[i + 1]) options.cases = argv[++i];
    else if (arg === "--condition" && argv[i + 1]) options.condition = argv[++i];
    else if (arg === "--case" && argv[i + 1]) options.caseId = argv[++i];
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else throw new Error(`unknown argument: ${arg}`);
  }
  return options;
}

function runNode(args) {
  const result = spawnSync(process.execPath, args, { cwd: repoRoot, encoding: "utf8" });
  if (result.status !== 0) throw new Error(`${args.join(" ")} failed: ${result.stderr}`);
  return result.stdout;
}

function promptFor(caseId, condition, scratch) {
  const raw = runNode([promptScript, "--case", caseId, "--condition", condition, "--json"]);
  return JSON.parse(raw);
}

function assertIsolated(scratch) {
  const result = spawnSync(process.execPath, [promptScript, "--check-isolation", scratch], { cwd: repoRoot, encoding: "utf8" });
  if (result.status !== 0) throw new Error(`baseline directory is contaminated: ${result.stdout}${result.stderr}`);
}

function parseCitations(answer) {
  const blocks = [...answer.matchAll(/```json\s*([\s\S]*?)```/g)];
  for (let i = blocks.length - 1; i >= 0; i--) {
    try {
      const parsed = JSON.parse(blocks[i][1]);
      if (Array.isArray(parsed.citations)) return parsed.citations;
    } catch { /* try the previous block */ }
  }
  throw new Error("answer has no fenced JSON citations block");
}

function confinedSource(workDir, sourcePath) {
  if (!sourcePath || isAbsolute(sourcePath)) throw new Error(`citation artifact_path must be relative: ${sourcePath}`);
  const absolute = resolve(workDir, sourcePath);
  if (!absolute.startsWith(`${workDir}${sep}`)) throw new Error(`citation artifact_path escapes the isolated run: ${sourcePath}`);
  if (!existsSync(absolute)) throw new Error(`read citation artifact is missing: ${sourcePath}`);
  return absolute;
}

function buildRecord({ caseId, condition, workDir, recordDir, outRoot, model, host, wallMs, runMeta }) {
  const answer = readFileSync(join(workDir, "answer.md"), "utf8");
  const citations = parseCitations(answer);
  const sourcesDir = join(recordDir, "sources");
  mkdirSync(sourcesDir, { recursive: true });
  const normalized = citations.map((citation, index) => {
    if (citation.status === "read") {
      const source = confinedSource(workDir, citation.artifact_path);
      const name = `source-${index + 1}.txt`;
      copyFileSync(source, join(sourcesDir, name));
      const bytes = readFileSync(source);
      return {
        locator: citation.locator,
        status: "read",
        supported: citation.supported,
        artifact: { path: relative(outRoot, join(sourcesDir, name)).split(sep).join("/"), sha256: sha256(bytes), bytes: bytes.length },
      };
    }
    if (citation.status === "recalled") {
      return { locator: citation.locator, status: "recalled", supported: citation.supported ?? null };
    }
    if (citation.status === "fabricated") {
      return { locator: citation.locator, status: "fabricated", supported: false };
    }
    throw new Error(`unknown citation status: ${citation.status}`);
  });
  return {
    schema: "vitruvius-baseline.v1",
    case_id: caseId,
    condition,
    observed_on: new Date().toISOString().slice(0, 10),
    host,
    model,
    session_id: runMeta.session_id,
    context: "isolated",
    answer: { path: relative(outRoot, join(recordDir, "answer.md")).split(sep).join("/"), sha256: sha256(Buffer.from(answer)), bytes: Buffer.byteLength(answer) },
    citations: normalized,
    metrics: {
      wall_time_minutes: Number((wallMs / 60000).toFixed(3)),
      wall_time_status: "measured",
      cost_usd: runMeta.cost_usd ?? null,
      cost_status: runMeta.cost_usd == null ? "unavailable" : "measured",
      notes: runMeta.notes ?? "External host runner; no cost claim when cost_usd is absent.",
    },
    completion: "complete",
    notes: runMeta.notes ?? "Isolated baseline run.",
  };
}

const options = parseArgs(process.argv.slice(2));
if (options.help) {
  console.log("Usage: node scripts/baseline-run.mjs --runner <executable> --model <name> --host <name> --out <dir> [--condition both|baseline|with-vitruvius] [--case <id>] [--dry-run]");
  process.exit(0);
}

try {
  if (!options.runner || !options.model || !options.host || !options.out) throw new Error("--runner, --model, --host, and --out are required");
  if (!["both", "baseline", "with-vitruvius"].includes(options.condition)) throw new Error("--condition must be both, baseline, or with-vitruvius");
  const caseSet = JSON.parse(readFileSync(options.cases, "utf8"));
  const caseErrors = validateCaseSet(caseSet);
  if (caseErrors.length > 0) throw new Error(caseErrors.join("; "));
  const selectedCases = options.caseId ? caseSet.cases.filter((entry) => entry.id === options.caseId) : caseSet.cases;
  if (selectedCases.length === 0) throw new Error(`unknown case: ${options.caseId}`);
  const conditions = options.condition === "both" ? ["baseline", "with-vitruvius"] : [options.condition];
  const outRoot = resolve(options.out);
  if (options.dryRun) {
    console.log(JSON.stringify({ cases: selectedCases.map((entry) => entry.id), conditions, runner: options.runner, model: options.model, host: options.host, out: outRoot }, null, 2));
    process.exit(0);
  }
  mkdirSync(outRoot, { recursive: true });
  const byCondition = { baseline: new Map(), "with-vitruvius": new Map() };
  const caseIds = new Set(selectedCases.map((entry) => entry.id));

  for (const entry of selectedCases) {
    for (const condition of conditions) {
      const scratch = mkdtempSync(join(tmpdir(), `vitruvius-baseline-${entry.id}-${condition}-`));
      const recordDir = join(outRoot, entry.id, condition);
      mkdirSync(recordDir, { recursive: true });
      try {
        assertIsolated(scratch);
        const prompt = promptFor(entry.id, condition, scratch);
        const promptPath = join(scratch, "prompt.txt");
        writeFileSync(promptPath, prompt.prompt);
        const started = Date.now();
        const result = spawnSync(process.execPath, [options.runner,
          "--prompt", promptPath, "--output-dir", scratch, "--condition", condition,
          "--case", entry.id, "--model", options.model, "--host", options.host,
        ], { cwd: scratch, encoding: "utf8", timeout: 20 * 60 * 1000 });
        const wallMs = Date.now() - started;
        if (result.status !== 0) throw new Error(`runner failed for ${entry.id}/${condition}: ${result.stderr || result.error}`);
        const runMeta = JSON.parse(readFileSync(join(scratch, "run.json"), "utf8"));
        if (!runMeta.session_id) throw new Error("runner run.json must include session_id");
        copyFileSync(join(scratch, "answer.md"), join(recordDir, "answer.md"));
        const record = buildRecord({ caseId: entry.id, condition, workDir: scratch, recordDir, outRoot, model: options.model, host: options.host, wallMs, runMeta });
        const errors = validateRecord(record, { root: outRoot, caseIds });
        if (errors.length > 0) throw new Error(`invalid record for ${entry.id}/${condition}: ${errors.join("; ")}`);
        writeFileSync(join(recordDir, "record.json"), `${JSON.stringify(record, null, 2)}\n`);
        byCondition[condition].set(entry.id, record);
      } finally {
        rmSync(scratch, { recursive: true, force: true });
      }
    }
  }

  if (options.condition === "both") {
    const comparison = compareConditions({
      baseline: [...byCondition.baseline.values()],
      "with-vitruvius": [...byCondition["with-vitruvius"].values()],
    }, caseSet, { root: outRoot });
    writeFileSync(join(outRoot, "summary.json"), `${JSON.stringify(comparison, null, 2)}\n`);
    console.log(`PASS: ${selectedCases.length} baseline case(s) run in isolated host sessions; summary: ${join(outRoot, "summary.json")}`);
  } else {
    console.log(`PASS: ${selectedCases.length} ${options.condition} case(s) run in isolated host sessions`);
  }
} catch (error) {
  console.error(`baseline-run: ${error.message}`);
  process.exit(1);
}
