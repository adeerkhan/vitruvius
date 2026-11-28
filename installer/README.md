# Installer

The installer renders host-native adapters and copies a self-contained Vitruvius
runtime. Generated output is not committed. The authoritative sources are
`installer/contract.mjs` (commands and host paths), `installer/catalog.mjs`
(product identity and skill tiers), `references/host-rules.md`, and `agents/*.md`.

## Layout

| Path | What it is |
| --- | --- |
| `installer/catalog.mjs` | Product metadata and core/discipline/advanced/application skill tiers. |
| `installer/contract.mjs` | Every slash command and each host's install target. |
| `installer/render.mjs` | `renderAdapterFiles()` and `renderAdapters()` for commands, roles, rulesets, mods, and plugin manifests. |
| `installer/install.mjs` | Transactional CLI with scopes, dry-run, conflict checks, receipt, doctor, and uninstall. |
| `installer/hosts/<host>/` | Authored host files that are not generated. |

## Usage

```bash
# One host, core runtime
node installer/install.mjs --target . --host opencode

# Several hosts, every skill
node installer/install.mjs --target . --host claude --host cursor --scope full

# Individual skills
node installer/install.mjs --target . --host opencode --skill verifier --skill scholarly-research

# Inspect without writing
node installer/install.mjs --target . --host opencode --dry-run

# Verify or remove an owned install
node installer/install.mjs --target . --doctor
node installer/install.mjs --target . --uninstall
```

Exposed as `vitruvius` and `vitruvius-install`; from npm run
`npx @adeerkhan/vitruvius <args>`.

## Project output

- `.vitruvius/skills/<name>/` — selected skills;
- `.vitruvius/agents/` — canonical role contracts;
- `.vitruvius/references/` and `.vitruvius/scripts/` — shared runtime;
- native host adapters under the selected host's dot-directory;
- `.vitruvius-install.json` — version, scope, hosts, and SHA-256 ownership receipt.

Treat `.vitruvius/` as the runtime root for relative script paths. Conflicting
files are refused unless `--force` is passed. Re-running an identical install is
idempotent.

## Global install

```bash
node installer/install.mjs --global --host claude --host opencode --scope full
```

Global mode copies selected skill directories plus roles, references, and scripts
under `<root>/vitruvius/`. Roots and env overrides:

| Host | Root | Env override |
| --- | --- | --- |
| Claude Code | `~/.claude/skills` | `CLAUDE_CONFIG_DIR` |
| Codex | `~/.codex/skills` | `CODEX_HOME` |
| OpenCode | `~/.config/opencode/skills` | `XDG_CONFIG_HOME` |
| Kilo | `~/.kilo/skills` | — |
| VS Code / Copilot | `~/.copilot/skills` | — |
| Prime Agent | `~/.prime/agent/skills` | `PRIME_AGENT_CODING_AGENT_DIR` |
| Oh My Pi | `~/.omp/agent/skills` | `PI_CODING_AGENT_DIR` |
| DeepSeek Harness | `~/.dsh/skills` | `DSH_HOME` |
| Hermes Agent | `~/.hermes/skills` | `HERMES_HOME` |
| Grok Build | `~/.grok/skills` | `GROK_HOME` |
| Reasonix | `~/.reasonix/skills` | `REASONIX_HOME` |

## Project hosts

| Host | Installs |
| --- | --- |
| OpenCode | `.opencode/` commands, role adapters, generated plugin |
| Claude Code | `.claude/commands/` and generated `.claude-plugin/plugin.json` |
| Codex | `.codex/commands/` |
| Cursor | `.cursor/commands/` and authored ruleset |
| Command Code | `.commandcode/mods/vitruvius.ts` |
| Cline | `.clinerules/vitruvius.md` |
| Qoder | `.qoder/rules/` and generated plugin manifest |
| Windsurf | `.windsurf/rules/vitruvius.md` |

Adding a host requires one `hosts[]` entry in `installer/contract.mjs`, any
authored files under `installer/hosts/<host>/`, and one install row here.
