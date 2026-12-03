# Software landscape: Vitruvius architecture options

**Scope.** No system was named, so the artifact is the repository: `adeerkhan/vitruvius` at `35a3301` (3 Dec 2026), v0.5.1. Findings generalize only to comparable Markdown-skill agent toolkits.

**Codebase claims** — read on disk, `verified`:

| # | Claim | Anchor |
|---|---|---|
| C1 | 28 Markdown skill contracts carry the behavior; no runtime engine loads or enforces them. | `skills/*/SKILL.md` |
| C2 | Host adapters are rendered from `agents/*.md` plus `installer/contract.mjs`; derived output is uncommitted. | `installer/render.mjs:1-14` |
| C3 | The OpenCode plugin exports metadata only (no hooks), so gates are advisory in the model loop. | `installer/hosts/opencode/plugins/vitruvius.mjs:1-9` |
| C4 | 60 Node ESM scripts (Node ≥20) run the validators through one chained `npm test`. | `package.json:73`, `scripts/*.mjs` |
| C5 | Six hosts are targeted: claude, codex, cursor, opencode, qoder, windsurf. | `installer/contract.mjs:197-242` |
| C6 | E1 evidence is 27 blind runs over 27 skills: 25 PASS, 2 PARTIAL; no live gate-skip measurement. | `evals/e1-runs/manifest.json` |

**Prior art** — external docs read, `verified`:

- **P1:** Agent Skills is an open standard; a `SKILL.md` body loads only when used and works across tools (`code.claude.com/docs/en/skills`, `agentskills.io`).
- **P2:** MCP exposes tools, resources, and prompts over JSON-RPC; server primitives are executable, not advisory (`modelcontextprotocol.io/docs/learn/architecture`).

**Options and trade-offs.**

- **A. Portable skill bundle (C1/C2).** Widest reach, lowest token cost; weakest enforcement — nothing fails closed.
- **B. Single-source rendering (C2).** Adapters cannot drift; cost is a `--check` gate plus duplicated installed trees.
- **C. MCP-enforced gates (P2).** Deterministic and fail-closed for problem-anchor, goal-check, provenance; costs Node-process portability, latency, and per-host integration.
- **D. Hosted verification service.** Central policy and telemetry; worse offline use and a harder trust story.

**Recommendation (`inferred`, not measured).** Ship A+B for reach, add C as an opt-in enforcement layer.

**What would change it (`inferred`).** Measured live gate-skip rates; whether target hosts register MCP servers reliably; a latency budget C exceeds.

**Not checked.** No benchmark or competing-toolkit code was read. P1/P2 are verified; mapping them to A–D is `inferred`.

*Research only — not for final engineering sign-off.*
