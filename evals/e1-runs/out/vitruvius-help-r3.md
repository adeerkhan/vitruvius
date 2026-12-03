# Vitruvius Commands

Vitruvius installs 27 slash commands. Every one runs the same research loop — discover → read → synthesize → verify → review — and returns a cited artifact with a provenance trail. It is research-only, not for final engineering sign-off.

Most runs should start with `/vitruvius` or `/engineering-research`; reach for a specialized skill when you already know the job.

**Entry points**

| Command | Use it for |
|---|---|
| `/vitruvius <question>` | Let Vitruvius pick the discipline or workflow, then run the shared method |
| `/engineering-research <question>` | Run the shared method directly. Flags: `--deep`, `--quick`, `--turns N`, `--budget N` |

**Disciplines** (same loop, domain-specific source routing and evidence landscape)

`/mechanical` · `/software` · `/civil` · `/electrical` · `/architectural` — each takes an engineering question or artifact.

**Workflows**

| Command | Use it for |
|---|---|
| `/gap-analysis <discipline> <sub-topic>` | Find and triangulate a literature gap |
| `/scholarly-research <topic>` | Academic evidence, consensus, and source status |
| `/standards-lookup <standard> <section>` | Retrieve a provision with edition and provenance |
| `/evidence-ranking` | Rank evidence by quality and applicability |
| `/design-alternatives` | Compare 3+ approaches with scored trade-offs |
| `/fmea-brainstorm <system>` | Failure modes with severity, occurrence, detection, RPN |
| `/hypothesis-generation` | Freeze rival hypotheses with discriminating tests |
| `/verifier <claim>` | Independent PASS/PARTIAL/BLOCKED verdict |
| `/compare` | Source-grounded comparison matrix |
| `/review` / `/peer-review` | Internal critique / adversarial review with revision plan |
| `/audit` | Claims versus implementation or as-built |
| `/summarize` | Faithful digest preserving numbers and caveats |
| `/artifact-reading` | Anchored extraction from PDFs, drawings, specs |
| `/eli5` | Plain-language engineering explanation |
| `/simplified-technical-english` | ASD-STE100 rewrite and check |
| `/research-to-post` | Paper or repo to hook posts plus HTML card |
| `/habit` | Propose research-preference captures for your approval |
| `/vitruvius-help` | This card |

**Application skill**

`/proposal --posting <path> --cv <path>` builds a targeted Ph.D./Masters proposal. Local text intake is executable; PDF, URL, and image inputs require recorded extraction.

```text
/civil "Does this beam connection satisfy the governing shear check?"
/standards-lookup AISC 360 shear connection
/verifier "The thermal model predicts a 12 C temperature rise."
```

Full reference: `COMMANDS.md` in the repository.
