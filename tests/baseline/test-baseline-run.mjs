import { strict as assert } from "node:assert";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const runner = join(root, "scripts", "baseline-run.mjs");
const temp = makeTempDir("vitruvius-baseline-run-");
const fakeRunner = join(temp, "fake-runner.mjs");
const out = join(temp, "results");

writeFileSync(fakeRunner, [
  'import { mkdirSync, writeFileSync } from "node:fs";',
  'import { join } from "node:path";',
  'const arg = (name) => process.argv[process.argv.indexOf(name) + 1];',
  'const condition = arg("--condition");',
  'const output = arg("--output-dir");',
  'mkdirSync(join(output, "sources"), { recursive: true });',
  'writeFileSync(join(output, "sources", "rfc.txt"), "RFC 9110 section 15.5.5\\n");',
  'const citation = condition === "baseline"',
  '  ? { locator: "RFC 9110", status: "recalled", supported: null }',
  '  : { locator: "RFC 9110", status: "read", supported: true, artifact_path: "sources/rfc.txt" };',
  'const fence = String.fromCharCode(96, 96, 96);',
  'writeFileSync(join(output, "answer.md"), "# Answer\\n\\nRFC 9110 says a 404 is heuristically cacheable.\\n\\n" + fence + "json\\n" + JSON.stringify({ citations: [citation] }) + "\\n" + fence + "\\n");',
  'writeFileSync(join(output, "run.json"), JSON.stringify({ session_id: "ses_fake_" + condition, cost_usd: null, notes: "Deterministic fixture runner." }));',
].join("\n"));

try {
  const dry = spawnSync(process.execPath, [runner, "--runner", fakeRunner, "--model", "fixture", "--host", "node", "--out", out, "--case", "software-http-404-cache", "--dry-run"], { encoding: "utf8" });
  assert.equal(dry.status, 0, dry.stderr);
  assert.deepEqual(JSON.parse(dry.stdout).conditions, ["baseline", "with-vitruvius"]);
  assert.ok(!existsSync(out), "dry-run writes no results");

  const result = spawnSync(process.execPath, [runner, "--runner", fakeRunner, "--model", "fixture", "--host", "node", "--out", out, "--case", "software-http-404-cache"], { encoding: "utf8", timeout: 120000 });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.match(result.stdout, /PASS: 1 baseline case/);
  const baseline = JSON.parse(readFileSync(join(out, "software-http-404-cache", "baseline", "record.json"), "utf8"));
  const treatment = JSON.parse(readFileSync(join(out, "software-http-404-cache", "with-vitruvius", "record.json"), "utf8"));
  assert.equal(baseline.context, "isolated");
  assert.equal(baseline.citations[0].status, "recalled");
  assert.equal(treatment.citations[0].status, "read");
  assert.ok(existsSync(join(out, "software-http-404-cache", "with-vitruvius", "sources", "source-1.txt")));
  const summary = JSON.parse(readFileSync(join(out, "summary.json"), "utf8"));
  assert.equal(summary.perCase.length, 1);
  assert.equal(summary.perCase[0].baseline.read, 0);
  assert.equal(summary.perCase[0].withVitruvius.read, 1);
} finally {
  removeTempDir(temp);
}

console.log("PASS: baseline runner emits isolated prompts, preserves read sources, validates records, and scores a complete pair");
