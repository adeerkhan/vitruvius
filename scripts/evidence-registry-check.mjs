#!/usr/bin/env node
/**
 * evidence-registry-check.mjs — public metrics must resolve to inspectable
 * artifacts, a protocol, a pinned context, and explicit limitations.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REGISTRY = join(repoRoot, "evals", "evidence-registry.json");
const PUBLIC_SURFACES = ["README.md", "docs/EVIDENCE.md", "site/index.html", "site/about.html"];
const METRIC_KEYS = [
  "id", "claim", "value", "comparator", "sample_size", "model", "host", "protocol",
  "observed_on", "artifacts", "reproduction", "limitations", "status",
];
const STATUSES = new Set(["verified", "partial", "blocked"]);
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function text(value) {
  return typeof value === "string" && value.trim() !== "";
}

export function validateEvidenceRegistry(registry, root = repoRoot) {
  const errors = [];
  if (!isObject(registry)) return { valid: false, errors: ["registry must be an object"], metrics: 0 };
  const allowedRoot = new Set(["schema", "updated_on", "commit", "metrics"]);
  for (const key of Object.keys(registry)) if (!allowedRoot.has(key)) errors.push(`unknown root field: ${key}`);
  if (registry.schema !== "vitruvius-evidence-registry.v1") errors.push("schema must be vitruvius-evidence-registry.v1");
  if (!DATE.test(registry.updated_on ?? "")) errors.push("updated_on must be an ISO date");
  if (!/^[0-9a-f]{7,40}$/.test(registry.commit ?? "")) errors.push("commit must be a lowercase hex pin");
  if (!Array.isArray(registry.metrics) || registry.metrics.length === 0) errors.push("metrics must be a non-empty array");

  const publicText = PUBLIC_SURFACES.map((file) => readFileSync(join(root, file), "utf8")).join("\n");
  const seen = new Set();
  for (const [index, metric] of (registry.metrics ?? []).entries()) {
    const label = `metrics[${index}]`;
    if (!isObject(metric)) {
      errors.push(`${label} must be an object`);
      continue;
    }
    for (const key of Object.keys(metric)) if (!METRIC_KEYS.includes(key)) errors.push(`${label} has unknown field: ${key}`);
    for (const key of METRIC_KEYS) if (!(key in metric)) errors.push(`${label} is missing field: ${key}`);
    if (!text(metric.id)) errors.push(`${label}.id must be non-empty`);
    else if (seen.has(metric.id)) errors.push(`${label}.id is duplicated: ${metric.id}`);
    else seen.add(metric.id);
    if (!text(metric.claim)) errors.push(`${label}.claim must be non-empty`);
    else if (!publicText.includes(metric.claim)) errors.push(`${label}.claim is not present on a public surface`);
    if (!isObject(metric.value)) errors.push(`${label}.value must be an object`);
    if (!text(metric.comparator)) errors.push(`${label}.comparator must be non-empty`);
    if (!Number.isInteger(metric.sample_size) || metric.sample_size < 0) errors.push(`${label}.sample_size must be a non-negative integer`);
    if (!text(metric.model) || !text(metric.host)) errors.push(`${label} must name model and host`);
    if (!text(metric.protocol)) errors.push(`${label}.protocol must be non-empty`);
    if (!DATE.test(metric.observed_on ?? "")) errors.push(`${label}.observed_on must be an ISO date`);
    if (!Array.isArray(metric.artifacts) || metric.artifacts.length === 0) errors.push(`${label}.artifacts must be a non-empty array`);
    else for (const artifact of metric.artifacts) {
      if (!text(artifact)) errors.push(`${label}.artifacts contains an empty path`);
      else if (!existsSync(join(root, artifact))) errors.push(`${label} artifact does not exist: ${artifact}`);
    }
    if (!text(metric.reproduction)) errors.push(`${label}.reproduction must be non-empty`);
    if (!Array.isArray(metric.limitations) || metric.limitations.length === 0 || !metric.limitations.every(text)) {
      errors.push(`${label}.limitations must be a non-empty string array`);
    }
    if (!STATUSES.has(metric.status)) errors.push(`${label}.status must be verified, partial, or blocked`);
    if (metric.status === "verified" && metric.sample_size === 0) errors.push(`${label} cannot be verified with an empty sample`);
    if (metric.status === "blocked" && (!/required from user/i.test(metric.model ?? "") || !/required from user/i.test(metric.host ?? ""))) {
      errors.push(`${label} blocked metric must say which user input is required`);
    }
  }
  return { valid: errors.length === 0, errors, metrics: seen.size };
}

function isMainModule() {
  if (!process.argv[1]) return false;
  try { return pathToFileURL(resolve(process.argv[1])).href === import.meta.url; } catch { return false; }
}

if (isMainModule()) {
  let registry;
  try { registry = JSON.parse(readFileSync(REGISTRY, "utf8")); }
  catch (error) { console.error(`cannot read registry: ${error.message}`); process.exit(2); }
  const result = validateEvidenceRegistry(registry);
  if (!result.valid) {
    console.error(result.errors.map((error) => `- ${error}`).join("\n"));
    process.exit(1);
  }
  console.log(`PASS: ${result.metrics} public metrics resolve to artifacts, protocols, context, and limitations`);
}
