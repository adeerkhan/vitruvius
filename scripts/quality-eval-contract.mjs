#!/usr/bin/env node
/** quality-eval-contract.mjs — validate blind pairwise research-quality records. */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RUBRIC = join(repoRoot, "evals", "quality", "rubric.json");
const rubric = JSON.parse(readFileSync(RUBRIC, "utf8"));
const AXES = rubric.axes.map((axis) => axis.id);
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function object(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }
function text(value) { return typeof value === "string" && value.trim() !== ""; }
function keys(value, allowed, label, errors) {
  if (!object(value)) { errors.push(`${label} must be an object`); return false; }
  for (const key of Object.keys(value)) if (!allowed.includes(key)) errors.push(`${label} has unknown field: ${key}`);
  for (const key of allowed) if (!(key in value)) errors.push(`${label} is missing field: ${key}`);
  return true;
}
function scoreBlock(value, label, errors) {
  if (!object(value)) { errors.push(`${label} must be an object`); return null; }
  for (const axis of AXES) {
    if (!Number.isInteger(value[axis]) || value[axis] < 1 || value[axis] > 5) errors.push(`${label}.${axis} must be an integer from 1 to 5`);
  }
  for (const axis of Object.keys(value)) if (!AXES.includes(axis)) errors.push(`${label} has unknown axis ${axis}`);
  return AXES.reduce((sum, axis) => sum + (Number.isInteger(value[axis]) ? value[axis] : 0), 0);
}

export function validateQualityRecord(record, root = repoRoot) {
  const errors = [];
  if (!keys(record, ["schema", "case_id", "prompt", "outputs", "judge", "context", "limitations"], "quality-eval", errors)) {
    return { valid: false, errors, totals: null };
  }
  if (record.schema !== "vitruvius-quality-eval.v1") errors.push("schema must be vitruvius-quality-eval.v1");
  if (!text(record.case_id)) errors.push("case_id must be non-empty");
  if (!text(record.prompt)) errors.push("prompt must be non-empty");
  if (!keys(record.outputs, ["A", "B"], "outputs", errors)) return { valid: false, errors, totals: null };
  const hashes = {};
  for (const side of ["A", "B"]) {
    const output = record.outputs[side];
    if (!keys(output, ["path", "sha256", "bytes"], `outputs.${side}`, errors)) continue;
    if (!text(output.path)) errors.push(`outputs.${side}.path must be non-empty`);
    else {
      const bytes = readFileSync(join(root, output.path));
      if (bytes.length !== output.bytes) errors.push(`outputs.${side}.bytes does not match ${output.path}`);
      if (createHash("sha256").update(bytes).digest("hex") !== output.sha256) errors.push(`outputs.${side}.sha256 does not match ${output.path}`);
      hashes[side] = output.sha256;
    }
  }
  if (hashes.A && hashes.A === hashes.B) errors.push("outputs A and B must be different artifacts");
  if (!keys(record.judge, ["session_id", "model", "host", "scores", "preferred", "rationale"], "judge", errors)) return { valid: false, errors, totals: null };
  if (!/^ses_/.test(record.judge.session_id ?? "")) errors.push("judge.session_id must identify a fresh session");
  if (!text(record.judge.model) || !text(record.judge.host)) errors.push("judge must pin model and host");
  if (!keys(record.judge.scores, ["A", "B"], "judge.scores", errors)) return { valid: false, errors, totals: null };
  const totalA = scoreBlock(record.judge.scores.A, "judge.scores.A", errors);
  const totalB = scoreBlock(record.judge.scores.B, "judge.scores.B", errors);
  if (!["A", "B", "tie"].includes(record.judge.preferred)) errors.push("judge.preferred must be A, B, or tie");
  else if (record.judge.preferred !== (totalA === totalB ? "tie" : totalA > totalB ? "A" : "B")) {
    errors.push("judge.preferred does not match the score totals");
  }
  if (!text(record.judge.rationale)) errors.push("judge.rationale must name the decisive difference");
  if (!keys(record.context, ["observed_on", "commit", "blinded", "order"], "context", errors)) return { valid: false, errors, totals: null };
  if (!DATE.test(record.context.observed_on ?? "")) errors.push("context.observed_on must be an ISO date");
  if (!/^[0-9a-f]{7,40}$/.test(record.context.commit ?? "")) errors.push("context.commit must be a lowercase hex pin");
  if (record.context.blinded !== true) errors.push("context.blinded must be true");
  if (!["A-first", "B-first"].includes(record.context.order)) errors.push("context.order must be A-first or B-first");
  if (!Array.isArray(record.limitations) || record.limitations.length === 0 || !record.limitations.every(text)) errors.push("limitations must be a non-empty string array");
  return { valid: errors.length === 0, errors, totals: { A: totalA, B: totalB } };
}

function isMainModule() {
  if (!process.argv[1]) return false;
  try { return pathToFileURL(resolve(process.argv[1])).href === import.meta.url; } catch { return false; }
}
if (isMainModule()) {
  const file = process.argv[2];
  if (!file) { console.error("Usage: node scripts/quality-eval-contract.mjs <record.json>"); process.exit(2); }
  let record;
  try { record = JSON.parse(readFileSync(resolve(file), "utf8")); }
  catch (error) { console.error(`cannot read record: ${error.message}`); process.exit(2); }
  const result = validateQualityRecord(record, dirname(resolve(file)));
  if (!result.valid) { console.error(result.errors.map((error) => `- ${error}`).join("\n")); process.exit(1); }
  console.log(`PASS: pairwise quality record valid — A=${result.totals.A}, B=${result.totals.B}`);
}
