# Install

Vitruvius installs as a skill library, a self-contained project runtime, or a
global Agent Skills bundle. Choose the host explicitly; the installer never
silently installs every host.

## Fast install

Any Agent Skills host:

```bash
npx skills add adeerkhan/vitruvius
```

Individual skills:

```bash
npx skills add adeerkhan/vitruvius --skill vitruvius
npx skills add adeerkhan/vitruvius --skill scholarly-research
npx skills add adeerkhan/vitruvius --skill verifier
```

## Project install

```bash
npx @adeerkhan/vitruvius --target . --host opencode
npx @adeerkhan/vitruvius --target . --host claude --host cursor --scope full
```

A project install writes:

- `.vitruvius/` — selected skills, canonical roles, references, and validators;
- native host adapters under `.opencode/`, `.claude/`, `.codex/`, `.cursor/`, or
  the selected host's directory;
- `.vitruvius-install.json` — an ownership receipt with file hashes.

Treat `.vitruvius/` as the runtime root when a skill uses a relative `scripts/`
path.

## Install scopes

| Scope | Includes |
| --- | --- |
| `core` | Lead researcher, engineering-research, verifier, artifact reading, standards, scholarly research, audit |
| `disciplines` | Mechanical, software, civil, electrical, architectural |
| `advanced` | Gap analysis, evidence ranking, alternatives, FMEA, hypotheses, peer review, compare, review, summarize, ELI5, STE, research-to-post, habit, help |
| `applications` | Proposal |
| `full` | Every skill |

Select one skill directly with repeatable `--skill <name>` flags.

## Global install

```bash
npx @adeerkhan/vitruvius --global --host claude --host opencode --scope full
```

Global installs copy the selected skill directories and their runtime into each
harness's global config root. Environment overrides such as `CLAUDE_CONFIG_DIR`,
`CODEX_HOME`, and `XDG_CONFIG_HOME` are honored.

## Dry-run, doctor, and uninstall

```bash
npx @adeerkhan/vitruvius --target . --host opencode --dry-run
npx @adeerkhan/vitruvius --target . --doctor
npx @adeerkhan/vitruvius --target . --uninstall
```

Dry-run prints the plan and conflicts without writing. Conflicting files are
refused unless `--force` is passed. Doctor verifies every receipt hash and the
required runtime. Uninstall removes only unchanged files named by the receipt;
modified files are left in place and reported.

For a global install, pass `--global --host <id>` to doctor or uninstall.

## Other hosts

| Host | Command |
| --- | --- |
| Cursor | `npx @adeerkhan/vitruvius --host cursor` |
| Codex | `npx skills add adeerkhan/vitruvius --agent codex` |
| Command Code | `npx @adeerkhan/vitruvius --host commandcode` |
| Pi | `pi install git:github.com/adeerkhan/vitruvius` |

See [installer/README.md](../installer/README.md) for the host matrix and
environment overrides.

## Permissions and verification

Research skills write artifacts. Allow file writes inside the active project,
normally under `outputs/`, `.runs/`, and the source tree when code changes are
explicitly requested. Network access is optional but needed for external
sources. See [notes/permissions.md](../notes/permissions.md).

## Deep research host requirements

Parallel research uses host-native subagents when available. If the host does
not expose them, the lead executes the same bounded tracks directly.

Full-page reads of live or authenticated sources require a browser-capable tool.
If no such tool is available, use accessible primary sources or mark the
dependent claim blocked; do not infer content from search snippets.

Verify subagent, browser, file-write, and network capabilities in the active
host before starting a broad run.

Restart the host after installation, run `/vitruvius-help`, then open a small
research output and confirm its source anchors resolve.
