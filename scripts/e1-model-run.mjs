#!/usr/bin/env node
// e1-model-run.mjs — the E1 model-run record layer.
//
// A CASE is a blind dispatch prompt (evals/e1-cases.json); a RECORD is the
// evidence that it ran: the raw answer, its hash, the subagent session, and an
// expectation grade with written evidence. The manifest's model_run_recorded
// count is DERIVED from valid records here — the previous hand-recorded number
// could not be contradicted by anything, which is the failure this replaces.
//
// Usage:
//   node scripts/e1-model-run.mjs                     validate and report
//   node scripts/e1-model-run.mjs --json              machine-readable report
//   node scripts/e1-model-run.mjs --count             number of valid records
//   node scripts/e1-model-run.mjs --prompt <skill>    print the blind prompt
//   node scripts/e1-model-run.mjs --hash <skill>      print the prompt sha256

import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CASES_PATH = join(REPO_ROOT, "evals", "e1-cases.json");
const RUNS_PATH = join(REPO_ROOT, "evals", "e1-runs", "manifest.json");

const sha256 = (text) => createHash("sha256").update(text, "utf8").digest("hex");

/** A real ISO calendar date, not just a YYYY-MM-DD-shaped string. */
function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ""))) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function load(path, expectedSchema, label, problems) {
  if (!existsSync(path)) {
    problems.push(`${label}: missing`);
    return null;
  }
  let doc;
  try {
    doc = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    problems.push(`${label}: unreadable JSON`);
    return null;
  }
  if (doc?.schema !== expectedSchema) {
    problems.push(`${label}: wrong schema (expected ${expectedSchema})`);
    return null;
  }
  return doc;
}

function indexCases(doc, problems) {
  const cases = new Map();
  for (const c of doc?.cases ?? []) {
    if (typeof c?.skill !== "string" || !c.skill) {
      problems.push("evals/e1-cases.json: a case has no skill");
      continue;
    }
    if (cases.has(c.skill)) problems.push(`evals/e1-cases.json: duplicate case for ${c.skill}`);
    if (typeof c.prompt !== "string" || c.prompt.trim() === "") {
      problems.push(`case ${c.skill}: empty prompt`);
    }
    const ids = (c.expectations ?? []).map((e) => e?.id);
    if (ids.length < 2) problems.push(`case ${c.skill}: needs at least 2 expectations`);
    if (new Set(ids).size !== ids.length) problems.push(`case ${c.skill}: duplicate expectation ids`);
    for (const e of c.expectations ?? []) {
      if (typeof e?.statement !== "string" || e.statement.trim() === "") {
        problems.push(`case ${c.skill}: expectation ${e?.id ?? "?"} has no statement`);
      }
    }
    cases.set(c.skill, c);
  }
  if (cases.size === 0) problems.push("evals/e1-cases.json: no cases");
  return cases;
}

function validateRecord(run, cases, repoRoot) {
  const problems = [];
  const where = `run ${run?.skill ?? "?"}`;
  const c = cases.get(run?.skill);
  if (!c) return { problems: [`${where}: no case for skill`] };

  if (typeof run.prompt !== "string" || run.prompt !== c.prompt) {
    problems.push(`${where}: prompt differs from the case`);
  }
  if (run.prompt_sha256 !== sha256(c.prompt)) problems.push(`${where}: prompt_sha256 mismatch`);
  if (run.fresh !== true) problems.push(`${where}: a blind run must be fresh`);
  if (!/^ses_/.test(String(run.session_id ?? ""))) problems.push(`${where}: missing subagent session id`);
  if (typeof run.run_id !== "string" || run.run_id === "") problems.push(`${where}: missing run_id`);
  if (!isRealDate(run.date)) problems.push(`${where}: date must be a real ISO date`);
  if (typeof run.agent !== "string" || run.agent === "") problems.push(`${where}: missing agent`);

  const out = run.output ?? {};
  if (typeof out.path !== "string" || out.path === "") {
    problems.push(`${where}: output.path missing`);
  } else {
    const n = runNumber(run.run_id);
    const expectedName = n === 1 ? `${run.skill}.md` : `${run.skill}-r${n}.md`;
    if (basename(out.path.replaceAll("\\", "/")) !== expectedName) {
      problems.push(`${where}: output must be named ${expectedName}, not ${basename(out.path)} — a run cannot point at another skill's or run's answer`);
    }
    const abs = join(repoRoot, out.path);
    if (!existsSync(abs)) {
      problems.push(`${where}: output file missing: ${out.path}`);
    } else {
      const text = readFileSync(abs, "utf8");
      if (text.trim() === "") problems.push(`${where}: output is empty`);
      if (sha256(text) !== out.sha256) problems.push(`${where}: output sha256 mismatch`);
      if (Buffer.byteLength(text, "utf8") !== out.bytes) problems.push(`${where}: output bytes mismatch`);
    }
  }

  const expectations = c.expectations ?? [];
  if (run.grade !== undefined && run.grade !== null) {
    problems.push(...checkGradeBlock(run.grade, "grade", expectations, where));
  }
  problems.push(...checkGradeBlock(run.blind_grade, "blind_grade", expectations, where));
  if (!/^ses_/.test(String(run.blind_grade?.session_id ?? ""))) {
    problems.push(`${where}: blind_grade.session_id missing — an independent grade needs a fresh session`);
  } else if (run.blind_grade.session_id === run.session_id) {
    problems.push(`${where}: blind_grade session is the run's own session — that is not an independent grade`);
  }
  if (typeof run.note === "string" && run.note.trim() === "") problems.push(`${where}: note is empty`);

  if (run.blind_grade?.status === "ERROR") {
    // A failed independent grade is retained, not scored: the run and the lead
    // grade stay, the agreement is explicitly unavailable, and a note says so.
    if (run.agreement !== "unavailable") {
      problems.push(`${where}: a blind grade that failed sets agreement to "unavailable"`);
    }
    if (typeof run.note !== "string" || run.note.trim() === "") {
      problems.push(`${where}: a failed blind grade needs a note recording that the run was retained`);
    }
  } else if (run.grade === undefined || run.grade === null) {
    // Runs after the first may be graded by the blind reader alone. The lead
    // grade is an audit on run 1; three independent reads of three answers is
    // the majority-of-N evidence, and a second lead read of every run would add
    // cost without adding independence.
    if (run.agreement !== "single-reader") {
      problems.push(`${where}: a blind-only record sets agreement to "single-reader"`);
    }
  } else {
    const lead = new Map((run.grade?.expectations ?? []).map((g) => [g.id, g.passed]));
    const blind = new Map((run.blind_grade?.expectations ?? []).map((g) => [g.id, g.passed]));
    const disagreed = [...lead.entries()].filter(([id, passed]) => blind.get(id) !== passed).map(([id]) => id);
    const expectedAgreement = disagreed.length === 0 ? "agree" : "disagree";
    if (run.agreement !== expectedAgreement) {
      problems.push(
        `${where}: agreement "${run.agreement}" does not match the grades (${expectedAgreement}${disagreed.length ? `: ${disagreed.join(", ")}` : ""})`,
      );
    }
    if (disagreed.length > 0 && (typeof run.disagreement_note !== "string" || run.disagreement_note.trim() === "")) {
      problems.push(`${where}: a disagreement needs a note naming ${disagreed.join(", ")}`);
    }
  }

  return { problems };
}

function checkGradeBlock(block, label, expectations, where) {
  const problems = [];
  // src-02 #770: a grader that fails must not discard the run. ERROR keeps the
  // evidence and records why the grade is missing, instead of aborting the
  // batch or pretending a grade exists.
  if (block?.status === "ERROR") {
    if (typeof block.error !== "string" || block.error.trim() === "") {
      problems.push(`${where}: ${label} ERROR needs an error message`);
    }
    return problems;
  }
  if (!["PASS", "PARTIAL", "FAIL"].includes(block?.status)) {
    problems.push(`${where}: ${label}.status must be PASS, PARTIAL, FAIL, or ERROR`);
  }
  const graded = block?.expectations ?? [];
  const expected = expectations.map((e) => e.id);
  if (graded.length !== expected.length) {
    problems.push(`${where}: ${label} grades ${graded.length} expectation(s), case has ${expected.length}`);
  }
  const seen = new Set();
  for (const g of graded) {
    if (seen.has(g?.id)) problems.push(`${where}: ${label} has duplicate graded id ${g?.id}`);
    seen.add(g?.id);
    const exp = expectations.find((e) => e.id === g?.id);
    if (!exp) {
      problems.push(`${where}: ${label} grades unknown expectation ${g?.id}`);
      continue;
    }
    if (g.statement !== exp.statement) problems.push(`${where}: ${label} expectation ${g.id} statement differs from the case`);
    if (typeof g.passed !== "boolean") problems.push(`${where}: ${label} expectation ${g.id} passed is not boolean`);
    if (typeof g.evidence !== "string" || g.evidence.trim() === "") {
      problems.push(`${where}: ${label} expectation ${g.id} has no evidence`);
    }
  }
  for (const id of expected) if (!seen.has(id)) problems.push(`${where}: ${label} leaves ${id} ungraded`);
  const passed = graded.filter((g) => g.passed === true).length;
  if (block?.status === "PASS" && passed !== expected.length) problems.push(`${where}: ${label} PASS with ${passed}/${expected.length} passed`);
  if (block?.status === "FAIL" && passed !== 0) problems.push(`${where}: ${label} FAIL with ${passed} passed`);
  if (block?.status === "PARTIAL" && (passed === 0 || passed === expected.length)) {
    problems.push(`${where}: ${label} PARTIAL must be mixed (${passed}/${expected.length} passed)`);
  }
  return problems;
}

/**
 * Validate a cases document and a runs document.
 * @returns {{problems: string[], records: string[], cases: number}}
 */
export function validate(casesDoc, runsDoc, repoRoot = REPO_ROOT) {
  const problems = [];
  const cases = indexCases(casesDoc, problems);

  let runs = [];
  if (!runsDoc) {
    problems.push("evals/e1-runs/manifest.json: missing");
  } else {
    runs = runsDoc.runs ?? [];
  }
  // Majority-of-N: a skill may have several records, one per run. A duplicate
  // (skill, run_id) is refused; the same skill with a different run_id is the
  // point. `records` counts runs; `skills` counts distinct skills (the manifest
  // number and the catalog coverage both count skills, not runs).
  const seenRecords = new Set();
  const records = [];
  const validRuns = [];
  for (const run of runs) {
    const key = `${run?.skill}|${run?.run_id}`;
    if (seenRecords.has(key)) problems.push(`run ${run?.skill} (${run?.run_id}): duplicate record`);
    seenRecords.add(key);
    const check = validateRecord(run, cases, repoRoot);
    problems.push(...check.problems);
    if (check.problems.length === 0) {
      records.push(run.skill);
      validRuns.push(run);
    }
  }
  // One fresh session per run and per grade. A reused session is not a second
  // run or a second reader: it is the same context counted twice.
  const runSessions = new Map();
  const blindSessions = new Map();
  for (const run of runs) {
    const runSession = run?.session_id;
    if (typeof runSession === "string" && runSession) {
      if (runSessions.has(runSession)) {
        problems.push(`run ${run?.skill}: run session ${runSession} is reused by ${runSessions.get(runSession)} — each run needs a fresh session`);
      } else runSessions.set(runSession, run?.run_id);
    }
    const blindSession = run?.blind_grade?.session_id;
    if (typeof blindSession === "string" && blindSession) {
      if (blindSessions.has(blindSession)) {
        problems.push(`run ${run?.skill}: blind_grade session ${blindSession} is reused by ${blindSessions.get(blindSession)} — each grade needs a fresh session`);
      } else blindSessions.set(blindSession, run?.run_id);
    }
  }
  for (const [blindSession, runId] of blindSessions) {
    if (runSessions.has(blindSession)) {
      problems.push(`run ${runId}: blind_grade session is also a run session (${blindSession}) — the reader must be independent of the writer`);
    }
  }
  const skills = [...new Set(records)].sort();

  return { problems, records, validRuns, skills, cases: cases.size };
}

/**
 * The public E1 catalog carries a coverage status. Derive that status from the
 * skill list and recorded runs so a stale "pilot" or "complete" claim cannot
 * survive a change in the evidence layer.
 */
export function validateCatalogCoverage(catalog, runsDoc, skillNames) {
  const problems = [];
  if (!catalog || catalog.schema !== "vitruvius-e1.v1") {
    problems.push("evals/catalog.json: missing or wrong schema (expected vitruvius-e1.v1)");
    return { complete: false, expectedSkills: [], recordedSkills: [], missing: [], extra: [], problems };
  }
  const coverage = catalog.model_run_coverage;
  if (!coverage || typeof coverage !== "object" || Array.isArray(coverage)) {
    problems.push("evals/catalog.json: model_run_coverage must be an object");
    return { complete: false, expectedSkills: [], recordedSkills: [], missing: [], extra: [], problems };
  }

  const expectedSkills = [...new Set(skillNames)].sort();
  const recordedSkills = [...new Set(
    (Array.isArray(runsDoc?.runs) ? runsDoc.runs : [])
      .map((run) => run?.skill)
      .filter((skill) => typeof skill === "string" && skill.length > 0),
  )].sort();
  const missing = expectedSkills.filter((skill) => !recordedSkills.includes(skill));
  const extra = recordedSkills.filter((skill) => !expectedSkills.includes(skill));
  const complete = expectedSkills.length > 0 && missing.length === 0 && extra.length === 0;

  if (coverage.complete !== complete) {
    problems.push(
      `evals/catalog.json publishes model_run_coverage.complete=${coverage.complete}, but the records derive ${complete}`,
    );
  }
  const expectedStatus = complete ? "complete" : "pilot";
  if (coverage.status !== expectedStatus) {
    problems.push(
      `evals/catalog.json publishes model_run_coverage.status=${coverage.status}, but the records derive ${expectedStatus}`,
    );
  }
  if (typeof coverage.scope !== "string" || coverage.scope.trim() === "") {
    problems.push("evals/catalog.json: model_run_coverage.scope must be non-empty");
  } else if (complete && /remains open|broader\s+.*coverage/i.test(coverage.scope)) {
    problems.push(
      "evals/catalog.json model_run_coverage says broader coverage remains open even though every skill has a record",
    );
  }
  for (const skill of extra) problems.push(`evals/e1-runs/manifest.json records unknown skill ${skill}`);
  for (const skill of missing) problems.push(`evals/e1-runs/manifest.json has no record for skill ${skill}`);

  return { complete, expectedSkills, recordedSkills, missing, extra, problems };
}

function loadAll() {
  const bootstrap = [];
  const casesDoc = load(CASES_PATH, "vitruvius-e1-cases.v1", "evals/e1-cases.json", bootstrap);
  const runsDoc = load(RUNS_PATH, "vitruvius-e1-runs.v1", "evals/e1-runs/manifest.json", bootstrap);
  const result = validate(casesDoc, runsDoc);
  result.problems.unshift(...bootstrap);
  return result;
}

const GRADER_INSTRUCTION = join(REPO_ROOT, "evals", "e1-runs", "grader-prompt.md");

/** Run number from a run id (`e1-<skill>-2` -> 2; anything else -> 1). */
function runNumber(runId) {
  const match = /-(\d+)$/.exec(String(runId ?? ""));
  return match ? Number(match[1]) : 1;
}

function answerPathFor(skill, n) {
  return n === 1 ? `evals/e1-runs/out/${skill}.md` : `evals/e1-runs/out/${skill}-r${n}.md`;
}

function gradePathFor(skill, n) {
  return n === 1 ? `evals/e1-runs/grades/${skill}.json` : `evals/e1-runs/grades/${skill}-r${n}.json`;
}

/**
 * Compose the dispatch prompt for one independent grade. The canonical rules
 * live in evals/e1-runs/grader-prompt.md so a host or a human runs the same
 * instruction; this adds the case and the exact paths.
 * @returns {string}
 */
export function graderPrompt(casesDoc, skill, runId = null) {
  const c = (casesDoc?.cases ?? []).find((entry) => entry.skill === skill);
  if (!c) throw new Error(`no case for skill "${skill}"`);
  const n = runNumber(runId);
  const instruction = readFileSync(GRADER_INSTRUCTION, "utf8").trim();
  const expectations = (c.expectations ?? [])
    .map((e) => `- ${e.id}: ${e.statement}`)
    .join("\n");
  return [
    instruction,
    "",
    "## This case",
    "",
    `Case prompt that produced the answer: ${c.prompt}`,
    "",
    "Expectations:",
    expectations,
    "",
    `Answer to grade: ${answerPathFor(skill, n)}`,
    `Write the JSON object to: ${gradePathFor(skill, n)}`,
    "",
    "Do not modify any other file. Then reply exactly: DONE",
  ].join("\n");
}

const invokedDirectly =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (!invokedDirectly) {
  // Imported by a test: exports only, no CLI side effects.
} else {
const argv = process.argv.slice(2);
if (argv.includes("--help")) {
  console.log("Usage: node scripts/e1-model-run.mjs [--json | --count | --prompt <skill> | --hash <skill>]");
  process.exit(0);
}

if (argv[0] === "--grader-prompt" || argv[0] === "--regrade") {
  const skill = argv[1];
  if (!skill) {
    console.error(`usage: ${argv[0]} <skill> [--run <run-id>]`);
    process.exit(2);
  }
  const runIndex = argv.indexOf("--run");
  const runId = runIndex !== -1 ? argv[runIndex + 1] : null;
  const casesDoc = load(CASES_PATH, "vitruvius-e1-cases.v1", "evals/e1-cases.json", []);
  try {
    const prompt = graderPrompt(casesDoc, skill, runId);
    const n = runNumber(runId);
    if (!existsSync(join(REPO_ROOT, answerPathFor(skill, n)))) {
      console.error(`no recorded answer at ${answerPathFor(skill, n)}`);
      process.exit(2);
    }
    if (argv[0] === "--regrade") {
      const runsDoc = load(RUNS_PATH, "vitruvius-e1-runs.v1", "evals/e1-runs/manifest.json", []);
      const recorded = (runsDoc?.runs ?? []).some(
        (run) => run.skill === skill && (runId === null || run.run_id === runId),
      );
      if (!recorded) {
        console.error(`no recorded run for ${skill}${runId ? ` (${runId})` : ""} — use --grader-prompt for a new run`);
        process.exit(2);
      }
    }
    console.log(prompt);
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(2);
  }
}

if (argv[0] === "--prompt" || argv[0] === "--hash") {
  const skill = argv[1];
  const result = loadAll();
  if (!skill) {
    console.error(`usage: ${argv[0]} <skill>`);
    process.exit(2);
  }
  const cases = JSON.parse(readFileSync(CASES_PATH, "utf8")).cases ?? [];
  const c = cases.find((entry) => entry.skill === skill);
  if (!c) {
    console.error(`no case for skill "${skill}"`);
    process.exit(2);
  }
  console.log(argv[0] === "--hash" ? sha256(c.prompt) : c.prompt);
  process.exit(0);
}

const result = loadAll();
if (argv.includes("--count")) {
  console.log(String(result.skills.length));
  process.exit(0);
}
if (argv.includes("--runs")) {
  console.log(String(result.records.length));
  process.exit(0);
}

/** Runs and adjudicated statuses per skill (majority-of-N). */
function perSkill(validRuns) {
  const out = {};
  for (const run of validRuns) {
    const status = run.grade?.status ?? run.blind_grade?.status ?? "ERROR";
    out[run.skill] ??= { runs: 0, PASS: 0, PARTIAL: 0, FAIL: 0, ERROR: 0 };
    out[run.skill].runs++;
    out[run.skill][status] = (out[run.skill][status] ?? 0) + 1;
  }
  return out;
}

const report = {
  cases: result.cases,
  valid_runs: result.records.length,
  recorded_skills: result.skills,
  per_skill: perSkill(result.validRuns),
  problems: result.problems,
};

if (argv.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(
    `E1 model-run records: ${report.recorded_skills.length}/${report.cases} skills, ${report.valid_runs} run(s)`,
  );
  if (report.recorded_skills.length) console.log(`  recorded: ${report.recorded_skills.join(", ")}`);

  // A fixed skill gets a fresh three-run batch; the manifest keeps the
  // superseded runs, so the denominator is the skill's recorded run count, not
  // a hard-coded 3.
  const tally = new Map();
  for (const entry of Object.values(report.per_skill)) {
    const passes = entry.PASS ?? 0;
    const key = `${passes}/${entry.runs} PASS`;
    tally.set(key, (tally.get(key) ?? 0) + 1);
  }
  const parts = [...tally.entries()]
    .sort(([a], [b]) => {
      const ratio = (label) => {
        const [passes, runs] = label.split(" ")[0].split("/").map(Number);
        return runs === 0 ? 0 : passes / runs;
      };
      return ratio(b) - ratio(a) || a.localeCompare(b);
    })
    .map(([label, n]) => `${n} skill(s) ${label}`);
  console.log(`  majority-of-N: ${parts.join(", ")}`);
  if (result.problems.length > 0) {
    console.error(`\nFAIL: ${result.problems.length} problem(s):`);
    for (const p of result.problems) console.error(`  ${p}`);
  } else {
    console.log("PASS: every record matches its case prompt and its graded output byte-for-byte");
  }
}

if (result.problems.length > 0) process.exit(1);
}
