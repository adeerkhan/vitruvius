# Software landscape: Vitruvius architecture options

**Scope substitution.** The request named no system or decision, so the input gate failed. I treated this repository as the artifact: `adeerkhan/vitruvius` at `35a3301` (3 Dec 2026), v0.5.1. Another system must be named before this generalizes.

**Codebase claims (read on disk):**

| # | Claim | Anchor | Status |
|---|---|---|---|
| 1 | Behavior lives in 28 Markdown skill contracts; no runtime engine loads or enforces them. Six hosts are targeted (claude, codex, cursor, opencode, qoder, windsurf). | `skills/*/SKILL.md`; `installer/contract.mjs:195-242` | verified |
| 2 | Adapters render from canonical `agents/*.md` and `installer/contract.mjs`; derived output is deliberately uncommitted. | `installer/render.mjs:1-14` | verified |
| 3 | The OpenCode plugin is metadata only (9 lines, no hooks), so gates are advisory in the model loop. | `installer/hosts/opencode/plugins/vitruvius.mjs:1-9` | verified |
| 4 | ~60 Node ESM scripts (Node ≥20, one optional dep) carry the validators; `npm test` chains them in one long command. | `package.json:23-24,69-70` | verified |
| 5 | Outcome evidence exists but is thin: 27 E1 blind runs, 25 PASS, 2 PARTIAL, with no measurement of gates skipped in live use. | `evals/e1-runs/manifest.json:10` | verified |

**Options and trade-offs:**

- **A. Portable skill bundle (status quo).** Widest reach, lowest token cost, no install machinery. Weakest enforcement: a model can skip gates and nothing fails closed.
- **B. Single-source rendering (current direction).** Adapters cannot drift; cost is a `--check` gate plus duplicated installed trees.
- **C. Runtime-enforced layer** (tool or MCP server) for problem-anchor, goal-check, provenance. Deterministic and fail-closed; costs portability, latency, per-host integration.
- **D. Hosted verification service.** Central policy and telemetry; worse offline use and a harder trust story for an air-gapped tool.

**Recommendation (inferred, not measured).** Keep A+B for distribution and add C as an opt-in enforcement layer. Evidence that would change it: measured rates of skipped gates in live runs, and whether target hosts expose tool registration.

**Not checked.** No external host docs, benchmarks, or prior systems were read; the prior-art comparison is `inferred`.

*Research only — not for final engineering sign-off.*
