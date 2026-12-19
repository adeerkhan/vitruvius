#!/usr/bin/env node
// e1-preflight.mjs — confirm the host install matches the working tree before
// dispatching an E1 run.
//
// Hosts load skills from their install root, not from skills/ in the checkout.
// A run dispatched against a stale install measures the old skill and looks
// like a regression (or a pass) that the change did not cause. This happened:
// a post-fix batch was dispatched against an install from 2026-11-23 and had to
// be discarded. This script makes the check one command.
//
// Usage:
//   node scripts/e1-preflight.mjs [--root <install-root>] [--json] [--quiet]
//
// The default root is the OpenCode global install
// ($XDG_CONFIG_HOME/opencode/skills/vitruvius, or ~/.config/...). Pass --root
// for another host. Exit 0 only when every skill's installed SKILL.md is
// byte-identical to the working tree's.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = join(ROOT, "skills");

const argv = process.argv.slice(2);
let installRoot = null;
let json = false;
let quiet = false;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--root") installRoot = argv[++i] ?? null;
  else if (argv[i] === "--json") json = true;
  else if (argv[i] === "--quiet") quiet = true;
  else {
    console.error(`e1-preflight: unknown option ${argv[i]}`);
    process.exit(2);
  }
}

const configHome = process.env.XDG_CONFIG_HOME || join(homedir(), ".config");
const root = resolve(installRoot ?? join(configHome, "opencode", "skills", "vitruvius"));

const sha256 = (text) => createHash("sha256").update(text).digest("hex");
const versionOf = (text) => (text.match(/^\s*version:\s*"?([^"\n]+?)"?\s*$/m) ?? [])[1] ?? null;

function skillNames() {
  return readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(SKILLS_DIR, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

const report = [];
for (const skill of skillNames()) {
  const treeText = readFileSync(join(SKILLS_DIR, skill, "SKILL.md"), "utf8");
  const installedPath = join(root, skill, "SKILL.md");
  const tree = { version: versionOf(treeText), sha256: sha256(treeText) };
  if (!existsSync(installedPath)) {
    report.push({ skill, state: "missing", tree, installed: null });
    continue;
  }
  const installedText = readFileSync(installedPath, "utf8");
  const installed = { version: versionOf(installedText), sha256: sha256(installedText) };
  report.push({ skill, state: installed.sha256 === tree.sha256 ? "fresh" : "stale", tree, installed });
}

const stale = report.filter((entry) => entry.state !== "fresh");

if (json) {
  console.log(JSON.stringify({ root, skills: report.length, fresh: report.length - stale.length, stale: stale.map((entry) => entry.skill), rows: report }, null, 2));
} else if (!quiet || stale.length > 0) {
  console.log(`E1 preflight against ${root}`);
  for (const entry of report) {
    if (entry.state === "fresh") {
      if (!quiet) console.log(`  OK      ${entry.skill} (${entry.tree.version ?? "no version"})`);
    } else if (entry.state === "missing") {
      console.log(`  MISSING ${entry.skill} (tree ${entry.tree.version ?? "no version"})`);
    } else {
      const sameVersion = entry.tree.version === entry.installed.version;
      console.log(
        `  STALE   ${entry.skill}: tree ${entry.tree.version ?? "?"}, installed ${entry.installed.version ?? "?"}` +
          (sameVersion ? " (same version, different content)" : ""),
      );
    }
  }
  if (stale.length > 0) {
    console.log("\nRefresh the install before dispatching a run:");
    console.log("  node installer/install.mjs --global --host opencode --scope full --force");
  } else {
    console.log(`\nPASS: ${report.length}/${report.length} skills match the working tree`);
  }
}

if (stale.length > 0) process.exit(1);
