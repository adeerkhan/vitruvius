import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateQualityRecord } from "../../scripts/quality-eval-contract.mjs";
import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const temp = makeTempDir("vitruvius-quality-eval-");
const axes = ["correctness", "coverage", "read_depth", "synthesis", "decision_usefulness", "provenance", "overclaiming"];
const scores = (value) => Object.fromEntries(axes.map((axis) => [axis, value]));
const output = (path, text) => ({ path, sha256: createHash("sha256").update(text).digest("hex"), bytes: Buffer.byteLength(text) });

try {
  writeFileSync(join(temp, "A.md"), "# A\n\nA decision-ready brief.\n");
  writeFileSync(join(temp, "B.md"), "# B\n\nA paper list.\n");
  const record = {
    schema: "vitruvius-quality-eval.v1",
    case_id: "fixture",
    prompt: "Compare the approaches.",
    outputs: { A: output("A.md", readFileSync(join(temp, "A.md"), "utf8")), B: output("B.md", readFileSync(join(temp, "B.md"), "utf8")) },
    judge: {
      session_id: "ses_qualityfixture00000000000",
      model: "fixture",
      host: "node",
      scores: { A: scores(5), B: scores(3) },
      preferred: "A",
      rationale: "A names the decision and evidence; B only lists papers.",
    },
    context: { observed_on: "2026-11-28", commit: "ec6f934", blinded: true, order: "A-first" },
    limitations: ["Fixture only; no model-quality claim."],
  };
  assert.deepEqual(validateQualityRecord(record, temp).errors, []);

  const wrongPreference = structuredClone(record);
  wrongPreference.judge.preferred = "B";
  assert.ok(validateQualityRecord(wrongPreference, temp).errors.some((error) => /does not match the score totals/.test(error)));

  const sameOutput = structuredClone(record);
  sameOutput.outputs.B = { ...sameOutput.outputs.A };
  assert.ok(validateQualityRecord(sameOutput, temp).errors.some((error) => /different artifacts/.test(error)));

  const missingAxis = structuredClone(record);
  delete missingAxis.judge.scores.A.read_depth;
  assert.ok(validateQualityRecord(missingAxis, temp).errors.some((error) => /read_depth must be an integer/.test(error)));

  const unblinded = structuredClone(record);
  unblinded.context.blinded = false;
  assert.ok(validateQualityRecord(unblinded, temp).errors.some((error) => /blinded must be true/.test(error)));
} finally {
  removeTempDir(temp);
}

console.log("PASS: pairwise quality records require distinct hashed outputs, complete axis scores, blinding, and consistent preference");
