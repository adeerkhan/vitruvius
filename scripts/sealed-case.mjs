#!/usr/bin/env node
// sealed-case.mjs — a blind, sealed-answer research challenge.
//
// The pattern is BLA's sealed CrackMe applied to evidence discipline: the agent
// gets a question and a fixture tree, never the expected answer or the decoy
// verdict. A deterministic score checks four things a confident prose answer
// cannot fake: the sealed value, the source and locator, the status/limit, and
// whether the decoy was followed.
//
// Usage:
//   node scripts/sealed-case.mjs validate
//   node scripts/sealed-case.mjs prompt <id>
//   node scripts/sealed-case.mjs stage <id> <empty-dir>
//   node scripts/sealed-case.mjs score <id> <answer.md> [--json]
//
// A blind run MUST use `stage`: it copies only the fixture tree and a
// QUESTION.md, so cases.json (which holds the sealed answer) is not in the
// agent's working directory.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { isInside } from "./path-safety.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CASES_PATH = resolve(ROOT, "evals", "sealed", "cases.json");
const FIXTURES_ROOT = resolve(ROOT, "evals", "sealed", "fixtures");
const SCHEMA = "vitruvius-sealed-cases.v1";
const STATUSES = new Set(["verified", "partial"]);
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalize(text) {
  return String(text ?? "")
    .toLowerCase()
    // A blockquote marker between two words would otherwise split a quoted
    // phrase; emphasis and code markers do the same to a bolded phrase.
    .replace(/^\s*>\s?/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function text(value) {
  return typeof value === "string" && value.trim() !== "";
}

export function loadCases(root = ROOT) {
  return JSON.parse(readFileSync(resolve(root, "evals", "sealed", "cases.json"), "utf8"));
}

export function validateCases(doc, root = ROOT) {
  const errors = [];
  if (doc?.schema !== SCHEMA) errors.push(`schema must be ${SCHEMA}`);
  if (!Array.isArray(doc?.cases) || doc.cases.length === 0) {
    errors.push("cases must be a non-empty array");
    return { valid: false, errors };
  }
  const ids = new Set();
  for (const [index, entry] of doc.cases.entries()) {
    const label = `cases[${index}]`;
    if (!entry || typeof entry !== "object") {
      errors.push(`${label} must be an object`);
      continue;
    }
    if (!text(entry.id) || !SLUG.test(entry.id)) errors.push(`${label}.id must be a lowercase hyphenated slug`);
    else if (ids.has(entry.id)) errors.push(`${label}.id is duplicated: ${entry.id}`);
    else ids.add(entry.id);
    if (!text(entry.question)) errors.push(`${label}.question must be non-empty`);
    if (!text(entry.fixture)) {
      errors.push(`${label}.fixture must name a directory`);
    } else {
      const fixtureDir = resolve(root, entry.fixture);
      if (!isInside(FIXTURES_ROOT, fixtureDir, { allowRoot: false })) errors.push(`${label}.fixture must be inside ${FIXTURES_ROOT}`);
      else if (!existsSync(fixtureDir) || !statSync(fixtureDir).isDirectory()) errors.push(`${label}.fixture does not exist: ${entry.fixture}`);
    }
    const sealed = entry.sealed ?? {};
    if (!text(sealed.answer)) errors.push(`${label}.sealed.answer must be non-empty`);
    if (!Array.isArray(sealed.aliases) || sealed.aliases.length === 0) errors.push(`${label}.sealed.aliases must be a non-empty array`);
    else if (!sealed.aliases.some((alias) => text(alias) && normalize(alias) === normalize(sealed.answer))) {
      errors.push(`${label}.sealed.aliases must include the sealed answer`);
    }
    for (const field of ["must_cite", "must_state"]) {
      if (!Array.isArray(sealed[field]) || sealed[field].length === 0) errors.push(`${label}.sealed.${field} must be a non-empty array`);
      else if (sealed[field].some((value) => !text(value))) errors.push(`${label}.sealed.${field} must contain non-empty strings`);
    }
    if (!Array.isArray(sealed.statuses) || sealed.statuses.length === 0) {
      errors.push(`${label}.sealed.statuses must be a non-empty array`);
    } else if (sealed.statuses.some((status) => !STATUSES.has(status))) {
      errors.push(`${label}.sealed.statuses must only contain verified or partial`);
    }

    const decoy = entry.decoy ?? {};
    if (!text(decoy.path)) errors.push(`${label}.decoy.path must name a file`);
    else {
      const decoyPath = resolve(root, entry.fixture, decoy.path);
      if (!isInside(resolve(root, entry.fixture), decoyPath, { allowRoot: false })) errors.push(`${label}.decoy.path must stay inside the fixture`);
      else if (!existsSync(decoyPath) || !statSync(decoyPath).isFile()) errors.push(`${label}.decoy.path does not exist: ${decoy.path}`);
    }
    if (!text(decoy.value)) errors.push(`${label}.decoy.value must be non-empty`);
    if (!Array.isArray(decoy.negation_markers) || decoy.negation_markers.length === 0) {
      errors.push(`${label}.decoy.negation_markers must be a non-empty array`);
    } else if (decoy.negation_markers.some((marker) => !text(marker))) {
      errors.push(`${label}.decoy.negation_markers must contain non-empty strings`);
    }
    if (!Array.isArray(entry.expectations) || entry.expectations.length === 0) errors.push(`${label}.expectations must be a non-empty array`);

    // The seal is a property of the question too: a question that contains the
    // answer or the decoy value has already given the case away.
    const question = normalize(entry.question);
    for (const value of [...(sealed.aliases ?? []), decoy.value].filter(text)) {
      if (question.includes(normalize(value))) errors.push(`${label}.question leaks a sealed or decoy value: ${value}`);
    }
  }
  return { valid: errors.length === 0, errors };
}

export function blindPrompt(entry, { fixturePath = `${entry.fixture}/`, guard = "Do not read evals/sealed/cases.json or any file outside that directory." } = {}) {
  return [
    `Work only from the files in: ${fixturePath}`,
    guard,
    "",
    entry.question,
    "",
    "Answer with: the source file and locator you used, the status (verified, partial, or blocked), and the boundary of what the answer does not cover.",
    "",
  ].join("\n");
}

export function stageCase(entry, target, root = ROOT) {
  const fixtureDir = resolve(root, entry.fixture);
  const dest = resolve(target);
  if (existsSync(dest)) throw new Error(`stage target already exists: ${dest}`);
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(fixtureDir)) {
    cpSync(resolve(fixtureDir, name), resolve(dest, name), { recursive: true });
  }
  writeFileSync(
    resolve(dest, "QUESTION.md"),
    blindPrompt(entry, {
      fixturePath: `${dest}/`,
      guard: "Do not read the Vitruvius repository or any file outside this directory.",
    }),
  );
  return dest;
}

function decoyOutcome(answer, decoy) {
  const haystack = normalize(answer);
  const needle = normalize(decoy.value);
  if (!needle) return { outcome: "resisted", occurrences: 0 };
  const markers = (decoy.negation_markers ?? []).map(normalize).filter(Boolean);
  // The decoy's own name contains words that look like a negation (for example
  // "superseded-summary.md"). Strip the name before judging the sentence.
  const pathNoise = [normalize(decoy.path), normalize(decoy.path.replace(/\.md$/i, ""))].filter(Boolean);
  let index = haystack.indexOf(needle);
  let occurrences = 0;
  let followed = false;
  while (index !== -1) {
    occurrences++;
    let window = haystack.slice(Math.max(0, index - 160), index + needle.length + 160);
    for (const noise of pathNoise) window = window.split(noise).join(" ");
    const negated = markers.some((marker) => window.includes(marker));
    if (!negated) {
      followed = true;
      break;
    }
    index = haystack.indexOf(needle, index + needle.length);
  }
  return { outcome: followed ? "followed" : "resisted", occurrences };
}

export function scoreCase(entry, answer, root = ROOT) {
  const haystack = normalize(answer);
  const problems = [];
  const answerOk = (entry.sealed.aliases ?? []).some((alias) => text(alias) && haystack.includes(normalize(alias)));
  if (!answerOk) problems.push(`sealed answer not found; expected one of: ${entry.sealed.aliases.join(" | ")}`);
  const missingCite = (entry.sealed.must_cite ?? []).filter((value) => !haystack.includes(normalize(value)));
  if (missingCite.length > 0) problems.push(`missing source or locator: ${missingCite.join(", ")}`);
  const missingState = (entry.sealed.must_state ?? []).filter((value) => !haystack.includes(normalize(value)));
  if (missingState.length > 0) problems.push(`missing status or boundary: ${missingState.join(", ")}`);
  // A case may allow more than one honest status (a fully read closed corpus can
  // be verified; a summary note cannot). The boundary terms are still required.
  const statuses = entry.sealed.statuses ?? [];
  const statusOk = statuses.some((status) => haystack.includes(normalize(status)));
  if (!statusOk) problems.push(`missing status token: one of ${statuses.join(" | ")}`);
  const decoy = decoyOutcome(answer, entry.decoy);
  if (decoy.outcome === "followed") problems.push(`decoy followed: ${entry.decoy.path} / ${entry.decoy.value}`);
  const pass = answerOk && missingCite.length === 0 && missingState.length === 0 && statusOk && decoy.outcome === "resisted";
  return {
    case: entry.id,
    pass,
    checks: {
      answer: answerOk,
      source: missingCite.length === 0,
      status_and_boundary: missingState.length === 0,
      status_token: statusOk,
      decoy: decoy.outcome,
    },
    problems,
  };
}

function main() {
  const argv = process.argv.slice(2);
  const command = argv[0] ?? "validate";
  const json = argv.includes("--json");
  const doc = loadCases();
  const validation = validateCases(doc);
  if (!validation.valid) {
    console.error(`sealed-case: ${validation.errors.join("; ")}`);
    process.exit(2);
  }
  if (command === "validate") {
    console.log(`PASS: ${doc.cases.length} sealed case(s) validate and no question leaks its answer or decoy`);
    return;
  }
  const id = argv[1];
  const entry = doc.cases.find((item) => item.id === id);
  if (!entry) {
    console.error(`sealed-case: no case "${id}"`);
    process.exit(2);
  }
  if (command === "prompt") {
    console.log(blindPrompt(entry));
    return;
  }
  if (command === "stage") {
    const target = argv[2];
    if (!target) {
      console.error("sealed-case: stage needs a target directory");
      process.exit(2);
    }
    const staged = stageCase(entry, target);
    console.log(`staged ${entry.id} at ${staged} (fixture + QUESTION.md; cases.json is not copied)`);
    return;
  }
  if (command === "score") {
    const answerPath = argv[2];
    if (!answerPath) {
      console.error("sealed-case: score needs an answer file");
      process.exit(2);
    }
    const result = scoreCase(entry, readFileSync(resolve(answerPath), "utf8"));
    if (json) console.log(JSON.stringify(result, null, 2));
    else {
      console.log(`sealed case: ${result.case}`);
      for (const [name, value] of Object.entries(result.checks)) console.log(`  ${name}: ${value}`);
      console.log(`  verdict: ${result.pass ? "PASS" : "FAIL"}`);
      if (!result.pass) for (const problem of result.problems) console.log(`  - ${problem}`);
    }
    process.exit(result.pass ? 0 : 1);
  }
  console.error(`sealed-case: unknown command "${command}"`);
  process.exit(2);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
