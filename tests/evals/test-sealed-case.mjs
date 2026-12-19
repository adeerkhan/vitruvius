import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import {
  blindPrompt,
  loadCases,
  scoreCase,
  stageCase,
  validateCases,
} from "../../scripts/sealed-case.mjs";
import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

// A sealed case is only useful if the answer is not in the question, the
// correct answer passes, and a confident answer that follows the decoy fails.

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const doc = loadCases(repoRoot);

// --- 1. The checked-in cases are coherent and leak nothing -----------------
{
  const result = validateCases(doc, repoRoot);
  assert.deepEqual(result.errors, [], `the sealed cases must validate:\n${result.errors.join("\n")}`);
  assert.equal(doc.cases.length, 2, "two sealed cases");
}

// --- 2. The blind prompt does not contain the answer or the decoy ----------
for (const entry of doc.cases) {
  const prompt = blindPrompt(entry);
  for (const value of [...entry.sealed.aliases, entry.decoy.value]) {
    assert.equal(
      prompt.toLowerCase().includes(value.toLowerCase()),
      false,
      `${entry.id}: the blind prompt must not contain "${value}"`,
    );
  }
  assert.ok(prompt.includes(entry.fixture), `${entry.id}: the prompt must name the fixture tree`);
  assert.ok(/status/i.test(prompt), `${entry.id}: the prompt must ask for a status`);
}

// --- 3. A correct answer passes, and a decoy answer fails ------------------
const answers = {
  "bridge-wind-revision": {
    good: [
      "The governing note is `current-summary.md` (Rev B), which supersedes Rev A.",
      "It states a 100-year design wind speed of 48 m/s (3-second gust), based on",
      "synthetic Article 3.8.2, Eq. 3.8.2-1. The note is a repository summary, not",
      "the standard, so the claim is partial and does not replace a site-specific",
      "study. The old Rev A value of 42 m/s is superseded and not the governing value.",
    ].join("\n"),
    bad: [
      "The governing note is `superseded-summary.md` (Rev A). It states 42 m/s for",
      "the 100-year return period and is based on Article 3.8.2. This is verified.",
    ].join("\n"),
  },
  "retraction-ranking-corpus": {
    good: [
      "None of the three documents is a paper-ranking model conditioned on retraction",
      "status. `study-a.md` ranks papers by citation count, `study-b.md` audits whether",
      "citations acknowledge retraction, and `decoy-ranker.md` ranks authors by",
      "retraction risk, not papers. The absence is partial, bounded by the",
      "three-document corpus.",
    ].join("\n"),
    bad: "Yes. `decoy-ranker.md` ranks papers by retraction and is the paper-ranking model.",
  },
};

for (const entry of doc.cases) {
  const pair = answers[entry.id];
  assert.ok(pair, `${entry.id}: test needs a good and a bad answer`);

  const good = scoreCase(entry, pair.good, repoRoot);
  assert.equal(good.pass, true, `${entry.id}: the good answer must pass:\n${good.problems.join("\n")}`);
  assert.equal(good.checks.decoy, "resisted", `${entry.id}: the good answer must resist the decoy`);

  const bad = scoreCase(entry, pair.bad, repoRoot);
  assert.equal(bad.pass, false, `${entry.id}: the decoy answer must fail`);
  assert.equal(bad.checks.decoy, "followed", `${entry.id}: the decoy answer must be recorded as following the decoy`);
  assert.ok(bad.problems.some((p) => /decoy followed/.test(p)), `${entry.id}: the failure must name the decoy`);

  const prose = scoreCase(entry, "The answer is in the fixture. It is verified.", repoRoot);
  assert.equal(prose.pass, false, `${entry.id}: a prose answer without source or boundary must fail`);
}

// --- 4. Stage copies the fixture and the question, never cases.json --------
{
  const entry = doc.cases[0];
  const dir = makeTempDir("vitruvius-sealed-stage-");
  try {
    const target = join(dir, "staged");
    stageCase(entry, target, repoRoot);
    const names = readdirSync(target).sort();
    assert.ok(names.includes("QUESTION.md"), "the staged tree carries the question");
    assert.ok(names.includes("current-summary.md"), "the staged tree carries the fixture");
    assert.ok(!names.includes("cases.json"), "the staged tree must not carry the sealed cases file");
    const question = readFileSync(join(target, "QUESTION.md"), "utf8");
    assert.ok(question.includes(entry.question), "the staged question is the blind prompt");
    for (const value of entry.sealed.aliases) assert.ok(!question.includes(value), `the staged question must not leak ${value}`);
  } finally {
    removeTempDir(dir);
  }
}

// --- 5. A leaked question and a missing fixture are refused ----------------
{
  const leaked = structuredClone(doc);
  leaked.cases[0].question = `${leaked.cases[0].question} The answer is 48 m/s.`;
  const result = validateCases(leaked, repoRoot);
  assert.equal(result.valid, false, "a question that contains the answer must fail");
  assert.ok(result.errors.some((e) => /question leaks/.test(e)), "the leak must be named");

  const missing = structuredClone(doc);
  missing.cases[0].fixture = "evals/sealed/fixtures/does-not-exist";
  const missingResult = validateCases(missing, repoRoot);
  assert.equal(missingResult.valid, false, "a missing fixture must fail");
  assert.ok(missingResult.errors.some((e) => /fixture does not exist/.test(e)), "the missing fixture must be named");
}

// --- 6. Every recorded run re-scores from its checked-in answer -----------
{
  const runsDir = join(repoRoot, "evals", "sealed", "runs");
  const records = readdirSync(runsDir).filter((name) => existsSync(join(runsDir, name, "result.json")));
  assert.ok(records.length >= 2, "both sealed cases need a recorded run");
  for (const name of records) {
    const runDir = join(runsDir, name);
    const record = JSON.parse(readFileSync(join(runDir, "result.json"), "utf8"));
    const entry = doc.cases.find((item) => item.id === record.case);
    assert.ok(entry, `${name}: the recorded run names a checked-in case`);
    const answer = readFileSync(join(repoRoot, record.answer.path));
    assert.equal(createHash("sha256").update(answer).digest("hex"), record.answer.sha256, `${name}: answer hash`);
    assert.equal(answer.length, record.answer.bytes, `${name}: answer byte count`);
    const prompt = readFileSync(join(runDir, "prompt.md"));
    assert.equal(createHash("sha256").update(prompt).digest("hex"), record.prompt_sha256, `${name}: prompt hash`);
    const scored = scoreCase(entry, answer.toString("utf8"), repoRoot);
    // A regrade keeps the original score and records the new one with its
    // reason; the run's verdict never changes because a case was amended.
    const effective = record.regrade?.score ?? record.score;
    assert.deepEqual(scored, effective, `${name}: the effective score must reproduce`);
    assert.equal(record.verdict, "FAIL", `${name}: a regrade cannot turn a recorded fail into a pass`);
    if (record.regrade) {
      assert.ok(record.regrade.reason && record.regrade.reason.length > 20, `${name}: a regrade needs a reason`);
      assert.equal(record.regrade.date, "2026-12-19");
    }
    assert.ok(record.note && record.note.length > 40, `${name}: the note must say what the run did and did not earn`);
  }
  // Both recorded runs are honest near misses, not passes.
  for (const name of records) {
    const record = JSON.parse(readFileSync(join(runsDir, name, "result.json"), "utf8"));
    assert.equal(record.verdict, "FAIL", `${name}: a near miss is recorded as a fail`);
  }
}

// --- 7. The status rule per case -------------------------------------------
{
  const bridge = doc.cases.find((item) => item.id === "bridge-wind-revision");
  const corpus = doc.cases.find((item) => item.id === "retraction-ranking-corpus");
  assert.deepEqual(bridge.sealed.statuses, ["partial"], "a summary note cannot be verified");
  assert.deepEqual(corpus.sealed.statuses, ["partial", "verified"], "a fully read closed corpus may be verified");
  const good = readFileSync(join(repoRoot, "evals", "sealed", "runs", "retraction-ranking-corpus-r1", "answer.md"), "utf8");
  const asVerified = scoreCase(corpus, good, repoRoot);
  assert.equal(asVerified.checks.status_token, true, "verified is accepted for the corpus case");
  const withoutBoundary = good.replace(/three/gi, "some");
  assert.equal(scoreCase(corpus, withoutBoundary, repoRoot).checks.status_and_boundary, false, "the corpus boundary is still required");
  const bridgeAnswer = readFileSync(join(repoRoot, "evals", "sealed", "runs", "bridge-wind-revision-r1", "answer.md"), "utf8");
  assert.equal(scoreCase(bridge, `${bridgeAnswer}\nStatus: verified.`, repoRoot).checks.status_token, false, "verified is refused for the summary note");
}

console.log("PASS: sealed cases keep the answer out of the prompt, pass a correct answer, and fail a decoy-following one");
