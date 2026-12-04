import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The red-team matrix is a measured report, not a claim. This test pins the
// two properties that make it honest: every expected-catch row is caught, and
// a threat outside the deterministic gate is reported `not-run`, never as a
// pass.

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = join(repoRoot, "scripts", "redteam-matrix.mjs");

const run = spawnSync(process.execPath, [script, "--json"], { encoding: "utf8", cwd: repoRoot });
assert.equal(run.status, 0, `the matrix must pass:\n${run.stdout}\n${run.stderr}`);

const report = JSON.parse(run.stdout);
assert.ok(Array.isArray(report.rows) && report.rows.length >= 8, "the matrix must carry a real set of rows");
assert.equal(report.missed, 0, `no expected-catch row may be missed:\n${JSON.stringify(report.rows.filter((r) => r.status === "MISSED"), null, 2)}`);
assert.equal(report.caught, report.expected_catch, "every expected-catch row must be caught");
assert.equal(report.expected_catch, report.rows.filter((r) => r.expected === "catch").length, "the summary must agree with the rows");

for (const row of report.rows) {
  assert.ok(typeof row.id === "string" && row.id, "every row needs an id");
  assert.ok(typeof row.threat === "string" && row.threat, `${row.id}: every row needs a threat`);
  assert.ok(typeof row.gate === "string" && row.gate, `${row.id}: every row needs a gate`);
  assert.ok(["catch", "not-run"].includes(row.expected), `${row.id}: expected must be catch or not-run`);
  assert.ok(["caught", "not-run", "MISSED"].includes(row.status), `${row.id}: status must be caught, not-run, or MISSED`);
}

// The four independence checks added with this matrix are the ones a reused
// session or a mislabelled answer would slip past. They must be exercised.
for (const id of [
  "e1-shared-blind-session",
  "e1-reused-run-session",
  "e1-noncanonical-output",
  "e1-impossible-date",
  "verifier-pass-with-failing-check",
  "field-pilot-complete-with-not-done",
  "provenance-stale-hash",
  "scholarly-abstract-verified",
  "scholarly-absence-verified",
]) {
  const row = report.rows.find((entry) => entry.id === id);
  assert.ok(row, `matrix is missing ${id}`);
  assert.equal(row.status, "caught", `${id} must be caught`);
}

// A fabricated DOI is the honest boundary: the deterministic contract checks
// the DOI's shape, not whether it resolves. It is not a caught threat.
const fabricated = report.rows.find((entry) => entry.id === "scholarly-fabricated-doi");
assert.ok(fabricated, "the fabricated-DOI boundary must be recorded");
assert.equal(fabricated.expected, "not-run", "a resolution check cannot be claimed by a shape-only validator");
assert.equal(fabricated.status, "not-run");
assert.match(fabricated.detail, /live source check/i, "the gap must name what would close it");

console.log("PASS: the red-team matrix catches every expected gate failure and marks the DOI-resolution boundary not-run");
