#!/usr/bin/env node
// provenance-bind.mjs — fill and verify the provenance sidecar's binding block.
//
// The engineering-research template already specifies `Final artifact`,
// `Final SHA-256`, `Final bytes`, the `GOAL-CHECK` line, and the craft-pass
// record, and the goal-check contract refuses a sidecar that lacks them. The
// pilot runs showed the fields are easy to forget when they are prose: both
// pilots' goal-checks failed on exactly this. This script makes the block
// mechanical and idempotent.
//
// Usage:
//   node scripts/provenance-bind.mjs <final> <provenance> \
//     [--goal-check <record.json>] [--craft "<text>"] [--check]
//
// It removes any previous binding/GOAL-CHECK/Craft pass lines, then appends
// exactly one of each it was asked to set. `--check` verifies the block without
// writing and exits 1 on a missing or stale field.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const SHA256_PATTERN = /^[0-9a-f]{64}$/;
const BINDING_KEYS = new Set(["final artifact", "final sha-256", "final bytes", "goal-check", "craft pass"]);

const argv = process.argv.slice(2);
const positional = [];
let goalCheckPath = null;
let craftText = null;
let checkOnly = false;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--goal-check") goalCheckPath = argv[++i] ?? null;
  else if (argv[i] === "--craft") craftText = argv[++i] ?? null;
  else if (argv[i] === "--check") checkOnly = true;
  else if (argv[i].startsWith("--")) {
    console.error(`provenance-bind: unknown option ${argv[i]}`);
    process.exit(2);
  } else positional.push(argv[i]);
}

function fail(message) {
  console.error(`provenance-bind: ${message}`);
  process.exit(1);
}

if (positional.length !== 2) {
  console.error('usage: node scripts/provenance-bind.mjs <final> <provenance> [--goal-check <record.json>] [--craft "<text>"] [--check]');
  process.exit(2);
}

const finalPath = resolve(positional[0]);
const provenancePath = resolve(positional[1]);

let finalBytes;
try {
  finalBytes = readFileSync(finalPath);
} catch {
  fail(`cannot read final artifact: ${finalPath}`);
}
let provenance;
try {
  provenance = readFileSync(provenancePath, "utf8");
} catch {
  fail(`cannot read provenance sidecar: ${provenancePath}`);
}

const finalHash = createHash("sha256").update(finalBytes).digest("hex");
const finalName = basename(finalPath);

/** Key of a label line, like the goal-check contract's parser. */
function lineKey(line) {
  let cleaned = line.trim().replace(/^[-*]\s*/, "");
  if (cleaned.startsWith("**")) cleaned = cleaned.slice(2);
  const colon = cleaned.indexOf(":");
  if (colon < 0) return null;
  return cleaned.slice(0, colon).replace(/\*\*$/, "").trim().toLowerCase();
}

function stripBinding(text) {
  return text
    .split("\n")
    .filter((line) => {
      if (/^##\s+Binding\s*$/.test(line.trim())) return false;
      const key = lineKey(line);
      return !(key && BINDING_KEYS.has(key));
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd();
}

function bindingFields(text) {
  const fields = { artifact: [], hash: [], bytes: [], goal: [], craft: [] };
  for (const line of text.split("\n")) {
    const key = lineKey(line);
    if (!key) continue;
    const value = line
      .slice(line.indexOf(":") + 1)
      .trim()
      .replace(/^\*\*|\*\*$/g, "")
      .trim()
      .replace(/^`|`$/g, "")
      .trim();
    if (key === "final artifact") fields.artifact.push(value);
    else if (key === "final sha-256") fields.hash.push(value);
    else if (key === "final bytes") fields.bytes.push(value);
    else if (key === "goal-check") fields.goal.push(value);
    else if (key === "craft pass") fields.craft.push(value);
  }
  return fields;
}

function verify(text) {
  const fields = bindingFields(text);
  const problems = [];
  if (fields.artifact.length !== 1) problems.push("exactly one Final artifact line is required");
  else if (fields.artifact[0] !== finalName) problems.push(`Final artifact is "${fields.artifact[0]}", expected "${finalName}"`);
  if (fields.hash.length !== 1) problems.push("exactly one Final SHA-256 line is required");
  else if (!SHA256_PATTERN.test(fields.hash[0])) problems.push("Final SHA-256 is not 64 lowercase hex characters");
  else if (fields.hash[0] !== finalHash) problems.push("Final SHA-256 does not match the artifact");
  if (fields.bytes.length !== 1) problems.push("exactly one Final bytes line is required");
  else if (!/^\d+$/.test(fields.bytes[0]) || Number(fields.bytes[0]) !== finalBytes.length) {
    problems.push("Final bytes does not match the artifact");
  }
  if (fields.goal.length > 1) problems.push("at most one GOAL-CHECK line is allowed");
  if (fields.craft.length > 1) problems.push("at most one Craft pass line is allowed");
  return problems;
}

if (checkOnly) {
  const problems = verify(provenance);
  if (problems.length > 0) fail(problems.join("; "));
  console.log(`PASS: ${basename(provenancePath)} binds ${finalName} (${finalBytes.length} bytes)`);
  process.exit(0);
}

let goalLine = null;
if (goalCheckPath) {
  let record;
  try {
    record = JSON.parse(readFileSync(resolve(goalCheckPath), "utf8"));
  } catch {
    fail(`cannot read goal-check record: ${goalCheckPath}`);
  }
  if (record?.final?.sha256 !== finalHash || record?.final?.bytes !== finalBytes.length) {
    fail("goal-check record does not bind this final artifact (sha256/bytes mismatch)");
  }
  const e2e = /^E2E: .*$/m.exec(String(record.report ?? ""));
  if (!e2e) fail("goal-check record has no E2E line in its report");
  goalLine = `- **GOAL-CHECK:** ${e2e[0]}`;
}

const lines = [
  "## Binding",
  `- **Final artifact:** \`${finalName}\``,
  `- **Final SHA-256:** \`${finalHash}\``,
  `- **Final bytes:** \`${finalBytes.length}\``,
];
if (goalLine) lines.push(goalLine);
if (craftText !== null) {
  const craft = craftText.replace(/\s+/g, " ").trim();
  if (craft === "") fail("--craft text is empty");
  lines.push(`- **Craft pass:** ${craft}`);
}

const updated = `${stripBinding(provenance)}\n\n${lines.join("\n")}\n`;
const problems = verify(updated);
if (problems.length > 0) fail(problems.join("; "));
if (updated !== provenance) writeFileSync(provenancePath, updated);
console.log(`bound ${finalName} (${finalBytes.length} bytes) into ${basename(provenancePath)}`);
