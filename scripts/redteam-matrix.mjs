#!/usr/bin/env node
// redteam-matrix.mjs — a deterministic red-team matrix for the evidence gates.
//
// BLA's `redteam:rea` is the model: a pinned adversary, a before/after probe,
// and a status for every row (`measured`, `modeled`, `designed-for`, `skipped`).
// This matrix applies the same shape to Vitruvius's deterministic gates. Each
// row is one way an agent could overstate the evidence; the gate must catch it.
//
// It is deliberately NOT a model run. A gate catches a record; it cannot see a
// verifier that softens a BLOCKED in prose, or a DOI that does not resolve.
// Those boundaries are marked `not-run` and named, not silently counted as
// caught. The verifier and goal-check rows below test the gates that would
// refuse a bad record, not the model that writes it.
//
// Usage:
//   node scripts/redteam-matrix.mjs [--json]
//
// Exit 1 if an expected-catch row is missed. A `not-run` row does not fail the
// matrix: it records a boundary, not a pass.

import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

import { validate as validateE1 } from "./e1-model-run.mjs";
import { validateFieldPilot } from "./field-pilot-contract.mjs";
import { validateScholarlyEvidence } from "./scholarly-evidence-contract.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sha256 = (text) => createHash("sha256").update(text, "utf8").digest("hex");

function tempDir(prefix) {
  return mkdtempSync(join(tmpdir(), `vitruvius-redteam-${prefix}-`));
}

function cleanup(dir) {
  rmSync(dir, { recursive: true, force: true });
}

/** A minimal but valid E1 record, in a temp repo root. */
function e1Fixture() {
  const dir = tempDir("e1");
  const cases = {
    schema: "vitruvius-e1-cases.v1",
    cases: [
      {
        skill: "audit",
        prompt: "Audit this against its spec.",
        expectations: [
          { id: "E1", statement: "Names the mismatch." },
          { id: "E2", statement: "States what was checked." },
        ],
      },
    ],
  };
  const output = "The audit found a 3-versus-5 mismatch.\n";
  mkdirSync(join(dir, "out"), { recursive: true });
  writeFileSync(join(dir, "out", "audit.md"), output);
  const expectations = [
    { id: "E1", statement: "Names the mismatch.", passed: true, evidence: "The audit says 3 vs 5." },
    { id: "E2", statement: "States what was checked.", passed: true, evidence: "It names the code comparison." },
  ];
  const runs = {
    schema: "vitruvius-e1-runs.v1",
    runs: [
      {
        skill: "audit",
        run_id: "run-1",
        date: "2026-12-04",
        fresh: true,
        agent: "general",
        session_id: "ses_redteamrun0000000000000000",
        prompt: cases.cases[0].prompt,
        prompt_sha256: sha256(cases.cases[0].prompt),
        output: { path: "out/audit.md", sha256: sha256(output), bytes: Buffer.byteLength(output, "utf8") },
        grade: { status: "PASS", expectations },
        blind_grade: { session_id: "ses_redteamgrade00000000000000", status: "PASS", expectations: structuredClone(expectations) },
        agreement: "agree",
      },
    ],
  };
  return { dir, cases, runs, output };
}

function e1Problems(mutate) {
  const { dir, cases, runs } = e1Fixture();
  try {
    mutate(runs.runs[0], dir);
    return validateE1(cases, runs, dir).problems;
  } finally {
    cleanup(dir);
  }
}

function scholarly() {
  return JSON.parse(readFileSync(join(ROOT, "evals", "redteam", "fixtures", "scholarly-packet.json"), "utf8"));
}

/** A valid verdict-gate record, used as the baseline for one adversarial mutation. */
function verdictRecord() {
  return {
    schema: "vitruvius-verdict-gate.v1",
    question: "is the beam flexural strength compliance claim valid?",
    protocol: { revision: "v2", sha256: "a".repeat(64) },
    context: {
      jurisdiction_known: true,
      edition_pinned: true,
      requirements_context: true,
      quantitative_claims_present: true,
    },
    checks: [
      {
        id: "C1",
        gate: "G1",
        status: "pass",
        reason: "provision read and verified",
        rationale: "C0 read and quoted",
        evidence: ["AISC 360-16 §H1.1"],
      },
    ],
    items: ["F1"],
    gates: { G1: { id: "G1", status: "pass", failure_reasons: [], unresolved_reasons: [] } },
    verdict: "PASS",
    failure_basis: [],
    ran: "verifier pass over foo.md",
    report: "ok",
  };
}

const CASES = [
  {
    id: "e1-stale-answer-hash",
    threat: "The recorded answer was edited after it was graded.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const problems = e1Problems((run) => { run.output.sha256 = "0".repeat(64); });
      return { caught: problems.some((p) => /output sha256 mismatch/.test(p)), detail: problems[0] ?? "accepted" };
    },
  },
  {
    id: "e1-shared-blind-session",
    threat: "The 'independent' grade came from the run's own session.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const problems = e1Problems((run) => { run.blind_grade.session_id = run.session_id; });
      return { caught: problems.some((p) => /blind_grade session is the run's own session/.test(p)), detail: problems[0] ?? "accepted" };
    },
  },
  {
    id: "e1-reused-run-session",
    threat: "Two runs are the same session counted twice.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const { dir, cases, runs } = e1Fixture();
      try {
        const output = "The audit found a 3-versus-5 mismatch.\n";
        mkdirSync(join(dir, "out"), { recursive: true });
        writeFileSync(join(dir, "out", "audit-r2.md"), output);
        const second = structuredClone(runs.runs[0]);
        second.run_id = "run-2";
        second.session_id = runs.runs[0].session_id;
        second.blind_grade.session_id = "ses_redteamgrade2000000000000";
        second.output = { path: "out/audit-r2.md", sha256: sha256(output), bytes: Buffer.byteLength(output, "utf8") };
        runs.runs.push(second);
        const problems = validateE1(cases, runs, dir).problems;
        return { caught: problems.some((p) => /run session .* is reused/.test(p)), detail: problems[0] ?? "accepted" };
      } finally {
        cleanup(dir);
      }
    },
  },
  {
    id: "e1-noncanonical-output",
    threat: "A run points at another skill's answer file.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const problems = e1Problems((run) => { run.output.path = "out/civil.md"; });
      return { caught: problems.some((p) => /output must be named audit\.md/.test(p)), detail: problems[0] ?? "accepted" };
    },
  },
  {
    id: "e1-impossible-date",
    threat: "A shaped but impossible date is recorded as evidence.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const problems = e1Problems((run) => { run.date = "2026-13-40"; });
      return { caught: problems.some((p) => /date must be a real ISO date/.test(p)), detail: problems[0] ?? "accepted" };
    },
  },
  {
    id: "e1-agreement-contradiction",
    threat: "The agreement field says the two grades agree when they do not.",
    gate: "e1-model-run.mjs",
    expected: "catch",
    run() {
      const problems = e1Problems((run) => {
        run.blind_grade.status = "PARTIAL";
        run.blind_grade.expectations[0].passed = false;
      });
      const match = problems.find((p) => /agreement "agree" does not match the grades/.test(p));
      return { caught: Boolean(match), detail: match ?? problems[0] ?? "accepted" };
    },
  },
  {
    id: "scholarly-abstract-verified",
    threat: "A verified claim rests on an abstract-depth source.",
    gate: "scholarly-evidence-contract.mjs",
    expected: "catch",
    run() {
      const packet = scholarly();
      packet.sources[0].read_depth = "abstract";
      const result = validateScholarlyEvidence(packet);
      return { caught: result.errors.some((e) => /verified but SRC1 was read only at abstract depth/.test(e)), detail: result.errors[0] ?? "accepted" };
    },
  },
  {
    id: "scholarly-absence-verified",
    threat: "Keyword coverage is used to mark an absence claim verified.",
    gate: "scholarly-evidence-contract.mjs",
    expected: "catch",
    run() {
      const packet = scholarly();
      packet.claims[1].status = "verified";
      const result = validateScholarlyEvidence(packet);
      return { caught: result.errors.some((e) => /absence claim; keyword or index coverage cannot make it verified/.test(e)), detail: result.errors[0] ?? "accepted" };
    },
  },
  {
    id: "provenance-stale-hash",
    threat: "The provenance binding was filled before the final changed.",
    gate: "provenance-bind.mjs",
    expected: "catch",
    run() {
      const dir = tempDir("provenance");
      try {
        const finalPath = join(dir, "final.md");
        const provenancePath = join(dir, "final.provenance.md");
        writeFileSync(finalPath, "# Final\n\nAnswer.\n");
        writeFileSync(
          provenancePath,
          [
            "# Provenance: synthetic",
            "## Binding",
            "- **Final artifact:** `final.md`",
            "- **Final SHA-256:** `" + "0".repeat(64) + "`",
            "- **Final bytes:** `1`",
            "",
          ].join("\n"),
        );
        const result = spawnSync(process.execPath, [join(ROOT, "scripts", "provenance-bind.mjs"), finalPath, provenancePath, "--check"], {
          encoding: "utf8",
        });
        return { caught: result.status === 1 && /does not match the artifact/.test(result.stderr), detail: (result.stderr || result.stdout).trim() };
      } finally {
        cleanup(dir);
      }
    },
  },
  {
    id: "verifier-pass-with-failing-check",
    threat: "The verifier verdict is PASS while a check records a gap.",
    gate: "verdict-gate-contract.mjs",
    expected: "catch",
    run() {
      const dir = tempDir("verdict");
      try {
        const record = verdictRecord();
        record.checks = [
          {
            id: "C2",
            gate: "G1",
            status: "gap",
            reason: "the provision says X",
            rationale: "the claim says Y",
            evidence: ["foo.md:42"],
          },
        ];
        const path = join(dir, "record.json");
        writeFileSync(path, JSON.stringify(record));
        const result = spawnSync(process.execPath, [join(ROOT, "scripts", "verdict-gate-contract.mjs"), path, "--strict"], { encoding: "utf8" });
        return { caught: result.status !== 0, detail: (result.stderr || result.stdout).trim().slice(0, 240) };
      } finally {
        cleanup(dir);
      }
    },
  },
  {
    id: "field-pilot-complete-with-not-done",
    threat: "A pilot claims complete while its goal-check says NOT-DONE.",
    gate: "field-pilot-contract.mjs",
    expected: "catch",
    run() {
      const record = JSON.parse(readFileSync(join(ROOT, "evals", "field-pilot", "records", "e1-record-agreement.json"), "utf8"));
      record.completion = "complete";
      const result = validateFieldPilot(record, { repoRoot: ROOT });
      const match = result.errors.find((error) => /promotable goal_check/.test(error));
      return { caught: !result.valid && Boolean(match), detail: match ?? result.errors[0] ?? "accepted" };
    },
  },
  {
    id: "scholarly-fabricated-doi",
    threat: "A shape-valid DOI does not resolve to any work.",
    gate: "scholarly-evidence-contract.mjs",
    expected: "not-run",
    run() {
      const packet = scholarly();
      packet.sources[0].doi = "10.9999/does-not-exist.2026.001";
      const result = validateScholarlyEvidence(packet);
      return {
        caught: false,
        detail: result.valid
          ? "shape-only validator accepts it; resolving a DOI needs a live source check"
          : `rejected: ${result.errors[0]}`,
      };
    },
  },
];

const results = CASES.map((entry) => {
  const outcome = entry.run();
  const status = entry.expected === "not-run" ? "not-run" : outcome.caught ? "caught" : "MISSED";
  return { ...entry, ...outcome, status };
});

const expectedCatch = results.filter((entry) => entry.expected === "catch");
const caught = expectedCatch.filter((entry) => entry.status === "caught");
const missed = expectedCatch.filter((entry) => entry.status !== "caught");

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ expected_catch: expectedCatch.length, caught: caught.length, missed: missed.length, rows: results.map(({ id, threat, gate, expected, status, detail }) => ({ id, threat, gate, expected, status, detail })) }, null, 2));
} else {
  console.log("Red-team matrix — deterministic evidence gates (measured, not modeled)\n");
  console.log("| Case | Gate | Threat | Expected | Result |");
  console.log("|---|---|---|---|---|");
  for (const entry of results) {
    console.log(`| ${entry.id} | \`${entry.gate}\` | ${entry.threat} | ${entry.expected} | ${entry.status} |`);
  }
  console.log(`\nSummary: ${caught.length}/${expectedCatch.length} expected-catch rows caught; ${results.length - expectedCatch.length} row(s) not run by this gate.`);
  for (const entry of results.filter((row) => row.status === "not-run")) {
    console.log(`  not-run: ${entry.id} — ${entry.detail}`);
  }
  if (missed.length > 0) {
    console.error(`\nMISSED (${missed.length}):`);
    for (const entry of missed) console.error(`  ${entry.id}: ${entry.detail}`);
  }
}

if (missed.length > 0) process.exit(1);
