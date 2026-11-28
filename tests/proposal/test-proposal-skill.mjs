import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const skillDir = join(root, "skills", "proposal");
const skill = readFileSync(join(skillDir, "SKILL.md"), "utf8");
const reference = readFileSync(join(skillDir, "references", "workflow-contracts.md"), "utf8");

// Progressive disclosure must leave headroom without hiding execution gates.
assert.ok(skill.split("\n").length <= 240, "proposal SKILL.md must stay under the 240-line maintenance cap");
assert.match(skill, /references\/workflow-contracts\.md/, "the skill must point at the detailed contract");

for (const [name, pattern] of [
  ["deterministic intake gate", /Execution gate:[\s\S]*BLOCKED/],
  ["vision extraction branch", /returns `method: vision`, stop\s+intake/],
  ["raw intake is not structured", /structured: false[\s\S]*verification\.status: unverified/],
  ["artifact-reading isolation", /fresh context with ONLY[\s\S]*no prior reasoning/],
  ["registration before target research", /register-structured\.mjs[\s\S]*research-professor\.mjs/],
  ["current lineage binding", /RUN_INPUT_SHA256: <run-manifest\.lineage_id>/],
  ["gap pre-dispatch verification", /structured: true[\s\S]*supported by provenance/],
  ["gap handoff isolation", /fresh context with ONLY[\s\S]*Do not pass file paths, the CV/],
  ["blind verification", /Never pass the author's\s+reasoning/],
  ["PASS threshold", /confidence at least 0\.7[\s\S]*line-pinned evidence trail/],
  ["mandatory humanization", /This step is mandatory/],
  ["plain-language tone pass", /Rewrite the final proposal in plain language/],
  ["incomplete field-level draft", /incomplete field-level draft[\s\S]*Do not call it a complete\s+proposal/],
  ["fail-closed binder", /Assembly is fail-closed[\s\S]*no blocked retry sidecar/],
  ["paired binder publication", /publish `binder\.md` and\s+`binder\.provenance\.md` as a pair/],
  ["student review boundary", /not for final submission without student review/i],
]) {
  assert.match(skill, pattern, `proposal skill lost an inline gate: ${name}`);
}

for (const [name, pattern] of [
  ["optional PDF dependency", /PDF extraction\s+uses optional `pdf-parse`/],
  ["voice precedence", /`--sample` takes precedence over `--statement`/],
  ["blocked retry sidecars", /failed retry preserves any prior valid\s+artifact[\s\S]*blocked attempt is recorded in the primary artifact or a\s+`\.blocked` sidecar/],
  ["structured digest fields", /structured_sha256/],
  ["idempotent registration", /Registration is idempotent/],
  ["publication corpus review", /Map 3–5 research trajectories[\s\S]*Name the 3–5 papers/],
  ["prestige boundary", /never by\s+author prestige alone/],
  ["professor provenance binding", /search-plan digest, provenance pointer, verification status, and lineage/],
  ["isolated handoff table", /\| Phase \| Inputs \| Outputs \|/],
  ["canonical verifier checks", /applicability[\s\S]*units[\s\S]*completeness[\s\S]*missing factors[\s\S]*calculation[\s\S]*source-to-claim[\s\S]*conflict[\s\S]*entailment/],
  ["proposal template", /## Proposed Research/],
  ["binder appendices", /appendices for gap analysis, evidence ranking, verdict/],
  ["output layout", /projects\/<student-slug>\/[\s\S]*binder\.provenance\.md/],
  ["method-only attribution", /No reference-system prose or code is\s+reproduced here/],
]) {
  assert.match(reference, pattern, `proposal reference lost required detail: ${name}`);
}

for (const script of [
  "init-project.mjs",
  "parse-posting.mjs",
  "parse-cv.mjs",
  "extract-document.mjs",
  "find-voice-sample.mjs",
  "register-structured.mjs",
  "research-professor.mjs",
  "assemble-binder.mjs",
]) {
  assert.ok(existsSync(join(skillDir, "scripts", script)), `proposal runtime is missing ${script}`);
}

console.log(`PASS: proposal skill is ${skill.split("\n").length} lines; intake, isolation, lineage, verification, humanization, binder, and attribution contracts remain enforced`);
