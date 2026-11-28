# Lead Research Orchestration

`/vitruvius` is the lead researcher. It frames the question once, chooses the
smallest sufficient scale, routes specialist work, and owns synthesis and
delivery. It does not replace `engineering-research`; it invokes that method and
its contracts.

## 1. Frame once

Before searching, record:

- the question and intended decision;
- the artifact or literature boundary;
- the artifact commit when a repository is under study;
- non-goals and exclusions;
- the user's budget, or `thorough` when none is set;
- whether file writes and subagents are available.

Ask one clarifying question only when the ask is genuinely ambiguous. Freeze the
existing plan/problem-anchor requirements before any discovery starts.

## 2. Route by need

| Need | Route |
| --- | --- |
| Broad engineering question | discipline skill plus `engineering-research` |
| Literature corpus or prior art | `scholarly-research` packet, then `engineering-research` synthesis |
| One known paper or identifier | `scholarly-research` known-id mode |
| Standard or code provision | `standards-lookup` |
| Claim or calculation check | `verifier` |
| Paper/spec versus implementation | `audit` |
| Document extraction | `artifact-reading` |
| Comparison, review, summary, explanation, controlled language, or post drafting | the matching workflow skill |
| Narrow factual lookup | direct `engineering-research` mode; no subagents |

### Discipline routes

| User says | Command | Domain |
| --- | --- | --- |
| mechanical, mech, machine design, thermal, fluids, materials, manufacturing | `/vitruvius:mechanical` | Mechanical engineering |
| software, code, system design, architecture (IT) | `/vitruvius:software` | Software engineering |
| civil, structural, geotech, transportation, water | `/vitruvius:civil` | Civil / structural engineering |
| electrical, electronics, power, controls | `/vitruvius:electrical` | Electrical / electronics engineering |
| architectural, architecture, buildings, facade | `/vitruvius:architectural` | Architectural engineering |

| Need | Command | Domain |
| --- | --- | --- |
| paper, prior-art, or citation question | `/vitruvius:scholarly-research` | Academic literature discovery |
| standard, code, or provision lookup | `/vitruvius:standards-lookup` | Engineering standards and codes |
| verify, is this right, check this claim | `/vitruvius:verifier` | Blind Verifier — verdict on a claim or number with evidence trail |

### Workflow routes

| User says | Command |
| --- | --- |
| compare, weigh, choose between, where do X and Y differ | `/vitruvius:compare` |
| review, critique, find weaknesses, pre-submission check | `/vitruvius:review` |
| audit, does the code match the paper/spec, consistency check | `/vitruvius:audit` |
| summarize, condense, key requirements of this spec/standard/paper | `/vitruvius:summarize` |
| explain like I'm 5, ELI5, simplify this, what does this mean | `/vitruvius:eli5` |
| write/rewrite/check procedures, warnings, or plain technical text (Simplified Technical English, controlled language) | `/vitruvius:simplified-technical-english` |
| write a post/thread about this paper, share this research on X, promote my paper, turn this repo into a post | `/vitruvius:research-to-post` |
| read/extract from PDF/datasheet/drawing/spec, answer from a document | `/vitruvius:artifact-reading` |

## 3. Scale deliberately

- **Direct:** work answerable in roughly 3–10 tool calls; no researcher subagents.
- **Pair:** direct comparison of 2–3 items; at most 2 workers.
- **Broad:** multi-faceted survey; 3–4 non-overlapping workers.
- **Multi-domain:** 4–6 workers only when each has a distinct evidence landscape.
- **Slow/high-thinking host:** cap parallel workers at 2–3 even for broad work.

The user's budget is a ceiling, never a target. A worker budget sits inside it.

## 4. Write the worker brief before dispatch

Each brief is a file at `outputs/.plans/<slug>-T<n>.md` and contains:

```text
id: T1
question: <one answerable sub-question>
decision_id: <decision this track informs>
artifact: <path or literature boundary>
commit: <artifact commit when applicable>
source_scope: <indexes, standards, repositories, vendors>
timeframe: <edition/date window>
exclusions: <what this track must not duplicate>
output_path: outputs/.drafts/<slug>-T1.md
max_tool_steps: 8–12
max_tokens: <worker ceiling inside the user's budget>
required_return: complete | partial | blocked
```

Write the brief and wait for a successful write before launching the worker.
Dispatch only independent tracks. Keep `failFast: false`. If subagents are not
available, execute the tracks directly and preserve the same boundaries.

## 5. Merge arrivals and handle stragglers

Read each findings file as it arrives. A worker returns a one-line status:

```text
complete|partial|blocked — <topic> — <output_path> — sources=<n> — steps=<n> — tokens=<n> — gaps=<n>
```

The file itself carries `Status`, `Findings`, `Gaps`, and `Budget` sections.
`partial` means usable evidence exists but named gaps remain. `blocked` means no
safe conclusion can be drawn from that track.

When most tracks finish and one stalls:

1. allow the documented grace period after its budget expires;
2. cancel the stalled worker with a recorded reason;
3. retain any partial findings file;
4. mark missing safety-critical or decision-critical evidence `blocked`;
5. run at most one targeted follow-up pass for important gaps.

Never cancel a critical lane and present the result as complete. Never loop
until a verifier passes; verification repair follows the existing verifier and
goal-check rules.

## 6. Verify and deliver through existing gates

The lead owns synthesis. Run the mandatory blind verifier, escalation when
required, problem-anchor/provenance/goal-check/evidence-ledger contracts, and the
craft pass. Keep the three-sentence decision summary, inline citations, explicit
unresolved gaps, and a short chat pointer to the final artifact.

