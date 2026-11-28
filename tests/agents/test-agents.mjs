/**
 * test-agents.mjs — Behavioral-contract tests for agents/*.md and the
 * engineering-research loop wiring (N11 + GOAL-CHECK + repair loop).
 *
 * These are structure-plus-contract tests: they verify the dispatchable
 * contracts exist and say what the design requires. Headless behavioral
 * runs are the benchmark's job (tasks/benchmark/).
 *
 * Usage: node tests/agents/test-agents.mjs
 * Exit 1 on any failure.
 */

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { renderAdapters } from "../../installer/render.mjs";
import { makeTempDir, removeTempDir } from "../_support/temp-dir.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, "..", "..");
const AGENTS_DIR = join(REPO_ROOT, "agents");
// OpenCode role adapters are generated at install time; render them into a temp
// target so the checks below run against the real renderer, not a stale copy.
const ADAPTER_TEMP = makeTempDir("vitruvius-agents-");
process.on("exit", () => removeTempDir(ADAPTER_TEMP));
renderAdapters({ targetRoot: ADAPTER_TEMP, hostIds: ["opencode"] });
const ADAPTERS_DIR = join(ADAPTER_TEMP, ".opencode", "agent");

let failed = 0;
const results = [];
function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}: ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failed++;
}
function read(p) {
  return existsSync(p) ? readFileSync(p, "utf-8") : null;
}

const ROLES = ["researcher", "writer", "verifier", "reviewer", "arbiter", "goal-checker", "habit"];

// --- 1. Canonical agent files exist with N11 contracts ---
for (const role of ROLES) {
  const text = read(join(AGENTS_DIR, `${role}.md`));
  check(`agents/${role}.md exists`, text !== null);
  if (!text) continue;
  check(`${role}: INVALID-DISPATCH contract`, text.includes("INVALID-DISPATCH"));
  check(`${role}: terminal-only (no spawning)`, /terminal/i.test(text) && /do not spawn|never re-dispatch/i.test(text));
  if (["verifier", "reviewer", "arbiter", "goal-checker"].includes(role)) {
    check(`${role}: mission pointer (SHA-256)`, /SHA-256/.test(text));
    check(`${role}: INVALID-BRIEF on mismatch`, text.includes("INVALID-BRIEF"));
  }
  // Escaped line breaks leak into the prompt as literal backslash-n text; the
  // shared independence-guard block has carried this defect (reviewer,
  // verifier, and goal-checker before its rewrite), and it appeared at more
  // than one line break in the same file. No role file may contain the escape.
  check(`${role}: no literal backslash-n escapes leak into prompt text`, !/\\n/.test(text));
  if (role === "researcher") {
    check(
      "researcher: read depth recorded and the reading contract named",
      /read_depth/.test(text) && /retrieval-and-reading\.md/.test(text),
    );
    check(
      "researcher: bounded worker return preserves partial evidence",
      /complete\|partial\|blocked/.test(text) &&
        /maximum 8–12 searches\/tool steps/.test(text) &&
        /stop and return `partial`/.test(text) &&
        /## Budget/.test(text),
    );
  }
}

// --- 2. Tool bounds: judges read-only, producers bounded ---
const judgeToolBounds = {
  verifier: /NO Write, NO Edit/i,
  reviewer: /NO Write, NO Edit/i,
  arbiter: /NO Write, NO Edit/i,
  "goal-checker": /NO Write, NO Edit/i,
  habit: /NO Write, NO Edit/i,
};
for (const [role, pattern] of Object.entries(judgeToolBounds)) {
  const text = read(join(AGENTS_DIR, `${role}.md`)) ?? "";
  check(`${role}: read-only tool restriction declared`, pattern.test(text));
}

// --- 3. Verifier protocol specifics ---
const verifier = read(join(AGENTS_DIR, "verifier.md")) ?? "";
check("verifier: severity→verdict gate", /Severity→verdict gate|severity→verdict/i.test(verifier));
check("verifier: PARTIAL-vs-BLOCKED decision rule", /PARTIAL vs BLOCKED|Conservatism is not correctness/i.test(verifier));
check("verifier: FAIL is not a verdict value", /never a verdict value|never the bare word FAIL/i.test(verifier));
check("verifier: quality gate has 7 items incl. required-value check", /Required-value check/.test(verifier));
check("verifier: 8 adversarial checks", /8\.\s+\*\*Citation entailment/.test(verifier));
check("verifier: no-op loop stop", /No-op loop stop/i.test(verifier) && /unrepairable/i.test(verifier));
check(
  "verifier: machine findings need source confirmation before verification",
  /Machine findings are candidates, not verdicts/.test(verifier) &&
    /Promote no automated finding to `verified`/.test(verifier) &&
    /unconfirmed finding\s+stays `partial` or `blocked`/.test(verifier),
);
check(
  "verifier: name the clean, pinned ref that was verified",
  /Ref identity/.test(verifier) &&
    /git status --short/.test(verifier) &&
    /git rev-parse HEAD/.test(verifier) &&
    /name that commit in the verdict/.test(verifier),
);
check(
  "verifier: a failed or unparseable tool is BLOCKED, never a clean result",
  /Tool failures are BLOCKED, never clean/.test(verifier) &&
    /invalid-report/.test(verifier) &&
    /name@version=status/.test(verifier),
);
check(
  "researcher: availability is not consultation",
  /Availability is not consultation/.test(read(join(AGENTS_DIR, "researcher.md")) ?? ""),
);
check(
  "verifier: three gates G1/G2/G3 classify every finding",
  /## Three gates/.test(verifier) &&
    /G1\s*[—–-]\s*Integrity/.test(verifier) &&
    /G2\s*[—–-]\s*Completeness/.test(verifier) &&
    /G3\s*[—–-]\s*Scientist's bar/.test(verifier),
);
check(
  "verifier: devils-advocate pass on borderline findings",
  /Devil.s-advocate pass/.test(verifier) && /arXiv:2605\.20668/.test(verifier),
);
check(
  "verifier: no empty evidence; resolved vs unresolved counted separately",
  /Non-empty inspectable evidence/.test(verifier) && /resolved/.test(verifier) && /unresolved/.test(verifier),
);
check(
  "verifier: evidence-closure scan before support/absence verdicts",
  /Evidence-closure scan/.test(verifier) && /partial-evidence trap/.test(verifier),
);
const reviewerText = read(join(AGENTS_DIR, "reviewer.md")) ?? "";
check("reviewer: no-op loop stop", /no-op/i.test(reviewerText));
check(
  "reviewer: steel-man before condemning",
  /Steel-man before condemning/.test(reviewerText) && /arXiv:2605\.20668/.test(reviewerText),
);
check(
  "reviewer: severity grounded in the draft's stated limitations",
  /Ground each grade in the draft's own claims and stated limitations/.test(reviewerText),
);
check(
  "reviewer: FATAL carries its refuted defense",
  /carry the refuted defense\s+in the finding itself/.test(reviewerText),
);
check(
  "reviewer: strength-side checks are explicit",
  /Strength-side checks/.test(reviewerText) &&
    /\(S1\)/.test(reviewerText) &&
    /\(S4\)/.test(reviewerText) &&
    /\(S5\)/.test(reviewerText) &&
    /Reproducibility and dependencies/.test(reviewerText),
);
check(
  "verifier skill: no-op loop gate",
  /No-op loop/i.test(read(join(REPO_ROOT, "skills", "verifier", "SKILL.md")) ?? ""),
);
check(
  "verifier skill: evidence-closure scan in the source-fidelity check",
  /Evidence closure:/.test(read(join(REPO_ROOT, "skills", "verifier", "SKILL.md")) ?? ""),
);

// --- 4. Goal-checker specifics ---
const goalChecker = read(join(AGENTS_DIR, "goal-checker.md")) ?? "";
check("goal-checker: default NOT-DONE", /default is NOT-DONE|Default NOT-DONE|starts NOT-DONE/i.test(goalChecker));
check("goal-checker: re-derives from original question, not plan", /original research question|ORIGINAL/i.test(goalChecker) && /cross-reference/i.test(goalChecker));
check("goal-checker: E2E machine line", /E2E:\s*scope=/.test(goalChecker));
check("goal-checker: prompt=gap catches too-small plans", /prompt=gap/.test(goalChecker));
check(
  "goal-checker: bounded completion loop capped at 5",
  /Bounded completion loop/.test(goalChecker) && /up to \*\*5\*\* times/.test(goalChecker),
);
check(
  "goal-checker: three gates G1/G2/G3, non-averaged",
  /Three gates \(independent, no averaging\)/.test(goalChecker) &&
    /G1/.test(goalChecker) &&
    /G2/.test(goalChecker) &&
    /G3/.test(goalChecker),
);
check(
  "goal-checker: three-gate E2E machine line",
  /gates=G1:<pass\|gap>/.test(goalChecker),
);
check("goal-checker: record schema v2", /vitruvius-goal-check\.v2/.test(goalChecker));
check(
  "goal-checker: bounded attempts recorded",
  /`attempts` \(1-5\)/.test(goalChecker),
);
check(
  "goal-checker: evidence arrays required for pass and gap",
  /non-empty `evidence` array/.test(goalChecker),
);
check(
  "goal-checker: canonical rubric copied verbatim",
  /copied verbatim from `references\/goal-check-contract\.md`/.test(goalChecker),
);
check(
  "goal-checker: craft pass record is required",
  /Craft pass:/.test(goalChecker) && /swap-test/.test(goalChecker),
);
check(
  "goal-checker: meaningful output requires a primary excerpt and a deliverable",
  /primary-source excerpt/.test(goalChecker) && /concrete deliverable/.test(goalChecker),
);

// --- 5. engineering-research loop wiring ---
const method = read(join(REPO_ROOT, "skills", "engineering-research", "SKILL.md")) ?? "";
check("engineering-research: Step 7 GOAL-CHECK gate", /GOAL-CHECK gate/.test(method));
check("engineering-research: dispatches goal-checker role", /agents\/goal-checker\.md/.test(method));
check("engineering-research: repair loop (named items only, retain evidence)", /repair the named items only|repair only named/i.test(method) && /retain/i.test(method));
check("engineering-research: records E2E line in provenance", /GOAL-CHECK: E2E:/.test(method));
check(
  "engineering-research: Step 6.6 craft pass runs before delivery",
  /Step 6\.6: Craft Pass/.test(method) && /Step 6\.6[\s\S]*Step 7/.test(method),
);
check(
  "engineering-research: points at the craft reference",
  /references\/research-craft\.md/.test(method),
);
check(
  "engineering-research: provenance records the three-gate E2E line",
  /gates=G1:/.test(method),
);
check(
  "engineering-research: provenance records agent configuration",
  /\*\*Agent configuration:\*\*/.test(method),
);
check(
  "engineering-research: configuration records model settings and context management",
  /model settings/.test(method) && /condenser/.test(method) && /preserved\s+across compactions/.test(method),
);
check("engineering-research: escalation 1→2→3", /2 parallel verifiers|two verifiers|escalat/i.test(method));

// --- 6. Host adapters mirror canonical roles (exact role set, no strays) ---
const adapters = existsSync(ADAPTERS_DIR) ? readdirSync(ADAPTERS_DIR).filter((f) => f.endsWith(".md")) : [];
const expectedAdapters = ROLES.map((r) => `${r}.md`).sort();
const foundAdapters = adapters.sort();
check(
  "opencode: adapters match canonical roles exactly",
  JSON.stringify(foundAdapters) === JSON.stringify(expectedAdapters),
  `found: ${foundAdapters.join(", ") || "none"}`,
);
for (const role of ROLES) {
  const adapter = read(join(ADAPTERS_DIR, `${role}.md`));
  const operative = new RegExp(
    `^\\s*\\d+\\.\\s+Read the file \`?\\.vitruvius/agents/${role}\\.md\`? from the installed project root and follow it exactly\\.$`,
  );
  check(
    `opencode adapter for ${role} has an exact operative path`,
    adapter !== null &&
      adapter.split(/\r?\n/).some((line) => operative.test(line)) &&
      !/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(adapter),
  );
}

// --- Report ---
for (const line of results) console.log(`  ${line}`);
console.log(`\n${results.filter((r) => r.startsWith("PASS")).length}/${results.length} agent-contract checks passed`);
if (failed > 0) {
  console.error(`FAIL: ${failed} agent-contract check(s) failed`);
  process.exit(1);
}
