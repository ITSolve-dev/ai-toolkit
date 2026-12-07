# Dimension: state-mapping

## What it looks for

Where the board's statuses and the kinds derived from them disagree, and how far it reaches: the
tool reports a mismatch on the first task it reads; this shows the extent. Findings per status.

- **Unmapped statuses** (`unmapped_statuses`): no category and no `[process.kinds]` entry. Give how
  many tasks sit in it (`counts.by_status`), left out of every other dimension.
- **Declared statuses the board lacks** (`mapping_unknown_statuses`): named in `review_statuses` or
  `[process.kinds]`, renamed or removed. List each task in `issues_without_status`.
- **A stop drawn as a state:** a status named Blocked, On Hold, Waiting or alike, holding a kind.
- **Markers the board cannot show** (`markers_undeclared`): a label `[board.labels]` does not
  declare, so `stuck` reads it as absent. One board-level question.
- **An entry against the category** (`mapping_sources`): an unfinished kind given to a `done` or
  `canceled` status, or `finished` to a `todo` one. The base has no page on tool categories; the
  snapshot cannot say whether the entry or the board is wrong.

**Scope:** the snapshot's mapping fields above and `marker_specs`; each task's `status`, `category`
and `kind`; `counts`. See [how kinds are derived](../../init/settings.md#how-a-tasks-kind-is-decided).

Look up distinguishable work states, the effect of ambiguous columns on counts, and the
distinction between a stage and a marker.

## Not a finding

- A mapped status with no tasks; two statuses mapped to one kind; column names that differ from
  the kind names.
- A kind that differs from the category where the two are not opposite (an `in_progress` status
  declared `queued` or `handed_off`): categories are coarser than kinds.

## Finding shape

The README's shape, per status. Name no kind for an unmapped status: ask which kind it is, or
whether it is an attribute drawn as a column. For a stop drawn as a state, say counting may be
affected. Nothing goes on the board: each finding goes to `needs_caller` (a board category, or
`[process.kinds]`, `review_statuses`, `[board.labels]` through `init`) or to `questions`.
