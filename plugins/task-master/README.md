# task-master

Board management and planning as an expert the working agent calls. The agent hands over a problem
and its context: a design doc to cut into tasks, a backlog to size, a sprint to review. The plugin
returns a result with the page each judgement rests on. The caller decides what to do with it.

Status: 0.1.0, first release. Design:
[`docs/specs/2026-08-24-task-master-design.md`](../../docs/specs/2026-08-24-task-master-design.md).

## Use it

Install via the [toolkit's installation instructions](../../README.md). In OpenCode, use
`@task-master-<name>` for any skill in the table below:

```text
@task-master-ask How do I tell whether a task is too big?
@task-master-decompose docs/specs/notifications.md
@task-master-init
@task-master-tend-board sprint:24
@task-master-board apply .task-master/changeset-tend-board-sprint-24.json
```

In Claude Code, use `/task-master:<name>`, for example `/task-master:ask`. Run `init` once per
project before using a skill that reads from the board.

The skills carry their procedures and locate bundled resources relative to their installed files.
They use isolated agents where the host supports delegation and can follow the same procedures in
the calling session otherwise. Board writes require your approval.

## How it works

Whether delegated or run in the calling session, a skill cites the pages it opened for its
judgements and identifies gaps in the base.

1. **Set up, once: `init`.** Checks the selected board adapter, writes `[process]` into the
   workflow config, proposes permission rules, and adds
   `.task-master/` to `.gitignore`.
2. **Ask: `ask`.** A question about organizing work, answered from the base with citations.
3. **Plan: `decompose`, `estimate`, `schedule`.** A document becomes a tree of tasks
   (parents, subtasks, the order between them); tasks get relative sizes; sized tasks are laid over
   iterations from the team's velocity, the date given as a range, or as a forecast under flow.
   Works on text, needs no board, writes nothing to it.
4. **Look at the board: `triage`, `tend-board`, `review-period`, `visualize`.**
   The calling skill takes a snapshot and runs the metrics script. Each inspection uses only its
   named files and one question. It returns findings and, where something should change, a changeset.
   The shared steps are in [inspector-run.md](skills/board/inspector-run.md).
5. **Apply proposals: `board`.** Shows the adapter's batch preview and obtains your approval before
   writing. Before sending a task tree it checks whether the tree is already on the board, what to
   do when the tree is deeper than the board nests, and how to record order where the board has no
   `blocks` link.

`ask` returns a cited answer. Planning and inspection results report relevant caveats, open
questions, proposed changeset paths, and actions for the caller (`needs_caller`).

## Skills

| Skill           | For                                                                     | Board                        |
| --------------- | ----------------------------------------------------------------------- | ---------------------------- |
| `ask`           | Any question about organizing work on a board, answered with citations  | No                           |
| `decompose`     | A document or description into a tree of tasks an agent can each finish | No                           |
| `estimate`      | Relative sizes, what each rests on, which tasks to cut again            | No                           |
| `schedule`      | Order estimated tasks over periods; the date as a range                 | No                           |
| `init`          | Find the board tool, bring the workflow config and the board in line    | Finds it                     |
| `board`         | Read, snapshot, apply a changeset, show how a single move looks         | Yes                          |
| `tend-board`    | Check an area of the board, one dimension at a time                     | Yes                          |
| `triage`        | Read and sort incoming items, draft questions to reporters              | Yes, or items as text        |
| `review-period` | A past sprint or flow window against what was promised at its start    | Yes, or a snapshot passed in |
| `visualize`     | One question about the board, answered with one Mermaid chart           | Yes, or figures passed in    |

`ask`, `decompose`, `estimate`, and `schedule` can work from supplied inputs. A board skill
running on text or a passed-in snapshot says which checks that left out: on items given as text,
`triage` cannot look for duplicates already on the board.

## Agents

`guide` answers questions from the wiki, `planner` returns tasks and estimates, and `board-inspector`
answers one question over a snapshot. Where the host supports scoped permissions, delegated agents
can be given file access without access to the board adapter. In the calling session, keeping
judgement separate from board operations is a rule of the skill; it does not change the session's
permissions. `planner` and `board-inspector` write artifacts under `.task-master/`; the host
enforces that location only if the write permissions are scoped to it.

## The board

Task-master accesses the board through the adapter the project selects. The working agent can
make a single-task move itself under the project's rules; `board` can show the guarded command.
The plugin uses one workflow config: the file named in the project's agent instructions, or
`workflow.toml` at the project root if none is named. `[board]` uses the adapter's format;
`[board.labels]` and `[board.size]` define the project's labels and estimate scale; `[process]`
describes how the team works. `init` confirms the adapter, the board, and missing settings before
making changes. On each run, board skills use the capabilities documented in the adapter CLI's
help or the selected MCP tools' schemas. An unmapped status is reported on the first read; rerun
`init` to resolve it. See [settings](skills/init/settings.md) for details.

### Where the tool falls short

Where the tool lacks a capability, the skill takes a named fallback and says in its reply what was
done differently and what it costs. No fallback fills a gap with something plausible: what neither
the tool nor a fallback can do, the skill does not do, and says so.

| Capability                          | Without it                                                                                    | Cost                                                                         |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Snapshot of a scope                 | Composed from separate reads by the plugin's script                                           | Not atomic: an edit between reads lands in it partly                         |
| History and time in state           | Analysis that needs it is declared unavailable; age counts from creation and is labelled so   | A task stuck in a state looks the same as one long open                      |
| Move that checks the expected state | Read the task, refuse on mismatch, then move; never allowed in advance                         | Another step can land between the read and the move                          |
| Batch with preview                  | One write per operation, in order, each approved separately; ids written back after each, so a rerun skips what is done | As many approvals as operations; some writes can land before a later one is declined |
| Link to a task not yet created      | Create first, then link by the ids in the changeset file                                       | A failure between the two leaves tasks unlinked until the rerun              |
| List of iterations                  | The caller or the person names them                                                            | —                                                                            |
| Contract version                    | Use capabilities documented by the adapter on each run                                        | Undocumented behaviour changes can go unnoticed                              |

### Permissions

`init` proposes permission rules for you to add in your host:

- allow reads in advance only when the rule matches the documented read command and excludes
  arguments that can change its effect;
- every write is left to a prompt;
- a single-task move is allowed in advance only where the tool itself checks the expected state,
  because a move nobody is asked about must refuse when the task has already moved on.

A raw API pass-through is not an allowed read. If options can precede the subcommand and defeat
prefix matching, rely on the approval prompt rather than granting that prefix.

### Writes

What the plugin works out itself (tasks from `decompose`, closings from `triage`, fixes from
`tend-board`) comes back as a changeset file in `.task-master/`, with a short summary and the file's
path. `board` shows the adapter's preview verbatim, or the exact operation and its documented
effects if the adapter cannot preview. It obtains your approval through the host's permission
prompt or asks you explicitly if the host offers no prompt. Sequential writes are approved
individually. A subagent's reply is a proposal; only the person authorizes the write.

`.task-master/` lives for one run and is not a store: the board stays the only record. `init` adds it
to `.gitignore`.

## The base

180 pages in ten groups, distilled from sixteen sources: Cohn's *Agile Estimating and Planning*,
Vacanti's *Actionable Agile Metrics for Predictability*, Vacanti and Seele's *Flow Metrics for Scrum
Teams*, the 2020 Scrum Guide, the Kanban Guide, two Kanban Playbook articles, Wester on board design,
Radzikowska on waiting and blocked work, the Humanizing Work guide to splitting stories, Wake on
INVEST, Black Swan Farming on qualitative cost of delay, the Kubernetes issue triage guidelines,
Zimmermann et al. on bug reports, Montgomery et al. on tracker smells, and Ambig-SWE on
underspecified tasks.

Grouped by the question someone organizing work arrives with: how to cut this, what a task must
carry, what it costs, what comes first, what to do with what came in, what state this is, what may
move, what fits in a period, what actually happened, how to show it. Every rule page carries the sign
by which its violation shows in a task's text, the board's state or its history, so the same page
advises and audits.

**Its known weakness: about half the base rests on one book.** 94 of the 180 pages cite Cohn, 66 of
them cite nothing else, so estimation and planning carry one author's view more than any other topic
does. Reinertsen's *Principles of Product Development Flow* was considered and rejected, because the
file offered was a third-party summary, not the book; ordering by cost of delay rests on the
qualitative source instead.

Pages are not compressed. A pilot showed compression drops the words that say who claims something,
how sure, and where it applies, and on this base those words are the claim. `knowledge/SCHEMA.md`
holds the charter and the record of these decisions.

## What has been checked live

Release checks used four sandbox boards (GitLab Free, GitHub Projects, Linear, Jira Cloud):
`init` and `decompose` → `board` on all four, and `tend-board` on GitLab, GitHub and Jira.
The GitLab rerun used the board adapter at 0.2.1. An exploratory `review-period` run edited raw
board data by hand; the current skill stops on a rejected read, so an end-to-end run on unmodified
data remains unconfirmed. Live coverage for `triage`, `visualize`, and `estimate`/`schedule` with
board history also remains unconfirmed.

## Requires

- **Python 3.11 or later** for the bundled scripts. `snapshot.py` validates and normalizes adapter
  reads; `board_metrics.py` computes figures from that snapshot and records gaps in the data.
- The Claude Code marketplace installs [llm-wiki](../llm-wiki) as a dependency. Skills can read
  the bundled knowledge files directly at runtime. Maintainers can use llm-wiki to ingest, lint,
  and preview the base.

## Extending tend-board

Add a dimension when a rule in the base has an observable sign in the snapshot or metrics. Define
when the sign counts and record the check in the [dimension index](skills/tend-board/dimensions/README.md).

## Layout

```
task-master/
├── agents/
├── skills/
├── scripts/         # snapshot and metrics
└── knowledge/       # a wiki root — holds SCHEMA.md
```

`knowledge/raw/` is gitignored (copyright); `knowledge/wiki/` is committed.
