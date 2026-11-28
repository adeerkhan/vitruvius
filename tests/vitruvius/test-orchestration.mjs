import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const skill = readFileSync(join(root, "skills", "vitruvius", "SKILL.md"), "utf8");
const orchestration = readFileSync(
  join(root, "skills", "vitruvius", "references", "lead-research-orchestration.md"),
  "utf8",
);
const researcher = readFileSync(join(root, "agents", "researcher.md"), "utf8");
const gathering = readFileSync(
  join(root, "skills", "engineering-research", "references", "evidence-gathering.md"),
  "utf8",
);

assert.match(skill, /No second research engine|does not replace `engineering-research`/i, "the front door must not create a second engine");
assert.match(orchestration, /Direct:.*3–10 tool calls/i, "direct mode has a bounded scale");
assert.match(orchestration, /Slow\/high-thinking host.*2–3/i, "slow hosts cap worker count");
assert.match(orchestration, /failFast: false/, "parallel tracks do not fail fast");
assert.match(orchestration, /wait for a successful write before launching/i, "write precedes dispatch");

for (const field of [
  "id",
  "question",
  "decision_id",
  "artifact",
  "commit",
  "source_scope",
  "timeframe",
  "exclusions",
  "output_path",
  "max_tool_steps",
  "max_tokens",
  "required_return",
]) {
  assert.match(orchestration, new RegExp(`${field}:`), `worker brief carries ${field}`);
}
assert.match(orchestration, /8–12/, "worker tool-step budget is bounded");
assert.match(orchestration, /max_tokens:/, "worker token budget is explicit");

assert.match(researcher, /complete\|partial\|blocked/, "researcher has three terminal states");
for (const section of ["## Status", "## Findings", "## Gaps", "## Budget"]) {
  assert.ok(researcher.includes(section), `findings file carries ${section}`);
}
assert.match(researcher, /stop and return `partial`/, "budget exhaustion preserves partial evidence");
assert.match(researcher, /host cancels the track/, "cancellation has a researcher contract");

assert.match(orchestration, /documented grace period/, "straggler cancellation waits for a grace period");
assert.match(orchestration, /retain any partial findings file/, "cancelled work is retained");
assert.match(orchestration, /at most one targeted follow-up pass/, "follow-up work is capped");
assert.match(orchestration, /missing safety-critical or decision-critical evidence `blocked`/, "critical gaps cannot be cancelled away");
assert.match(orchestration, /mandatory blind verifier/, "verification remains mandatory");
assert.match(gathering, /Wait for the brief write to succeed before dispatch/, "the shared method preserves write ordering");
assert.match(gathering, /at most one targeted follow-up pass/, "the shared method preserves the follow-up cap");

console.log("PASS: lead orchestration bounds worker briefs, preserves partial evidence, cancels stragglers safely, and caps follow-up");
