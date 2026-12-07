# ITSolve-dev AI Toolkit

Shared, **tool-agnostic** AI toolkit for the **ITSolve-dev** organization — reusable skills,
agents and plugins meant to be installed and reused across projects.

Each plugin under `plugins/` follows the [Agent Plugins](https://agent-plugins.org/) standard
for its manifest and directory layout. Support for hooks, subagents and dependency installation
varies by client.

## Plugins

| Plugin | Version | What it does |
|--------|---------|--------------|
| [`llm-wiki`](plugins/llm-wiki) | 0.1.3 | LLM-maintained knowledge wiki (Karpathy pattern): ingest → compile → query → lint, local serve, multi-source adapters (book/html/docx). Ships the `wiki-keeper` expert agent. |
| [`domain-driven-guide`](plugins/domain-driven-guide) | 0.1.3 | Ask DDD questions against a bundled, curated knowledge base — answers with citations via the read-only `guide` agent, plus design skills. Built on `llm-wiki`. |
| [`spec-driven-guide`](plugins/spec-driven-guide) | 0.1.4 | Write design docs, decision records and agent instructions that keep their obligations and shed the mechanism. Bundled base with citations, section-by-section authoring, fan-out review. Built on `llm-wiki`. |
| [`anti-sycophancy`](plugins/anti-sycophancy) | 0.1.2 | Assessments that don't bend toward the asker. `honest-assessment` shapes answers in the current context and attaches to other plugins' agents; `second-opinion` forks a reviewer into a context that never helped build the idea. |
| [`spartan`](plugins/spartan) | 0.1.1 | Short answers in any language: the conclusion first, then only what the reader needs to act. Cuts content, not grammar, so it works in Russian as well as English. Levels `lite`, `full`, `ultra`. |
| [`task-master`](plugins/task-master) | 0.1.0 | Board management and planning as an expert the working agent calls. Built on `llm-wiki`; reaches the board through whatever tool the project already uses for it. |

## Install

**Claude Code** — run these commands in a session:

```text
/plugin marketplace add ITSolve-dev/ai-toolkit
/plugin install spartan@ai-toolkit
```

**Codex** — run these commands in a terminal:

```sh
codex plugin marketplace add ITSolve-dev/ai-toolkit
codex plugin add spartan@ai-toolkit
```

Replace `spartan` with any plugin name from the table. In other compatible clients, use the
client's standard plugin installation flow.

**OpenCode v2** — install one plugin or the whole toolkit:

```sh
opencode plugin add 'github:ITSolve-dev/ai-toolkit#main::path:plugins/spartan'
opencode plugin add 'github:ITSolve-dev/ai-toolkit#main'
```

Replace `spartan` with any plugin name. Use `@spartan` to load the skill. Hooks, slash
commands, subagents, and marketplace dependencies are not installed.

## Layout

```text
ai-toolkit/
├── .agents/plugins/marketplace.json  # Codex catalog
├── .claude-plugin/marketplace.json   # Claude Code catalog
└── plugins/<plugin>/
    ├── plugin.json                  # portable manifest
    └── skills/<skill>/SKILL.md      # skill instructions
```

## Releases

Each plugin is versioned independently. Update its version in the portable manifest and the
Claude Code marketplace entry and the plugin's OpenCode `package.json`. After the change
lands, tag the merged commit and push the tag
to publish the GitHub release. For example, for Spartan version 0.1.0:

```sh
git tag -a spartan--v0.1.0 <merge-commit> -m "spartan v0.1.0"
git push origin refs/tags/spartan--v0.1.0
```
