---
name: triage
description: >-
  Triages unread items against the plugin's knowledge base: an outcome, kind, priority and size
  class each, duplicates and stale items proposed for closing, questions to reporters, each citing
  a page. Use when the board's untriaged items need reading, or new requests or bug reports arrive
  to sort. Not for an audit of the existing board: tend-board.
argument-hint: "[items as text or a file path; default: the board's untriaged items]"
---

# triage

Turn unread items into triaged ones. Nothing is cut here: an item too big for one unit gets the
size that says so, and `decompose` takes it from there. Nothing is written to the board.

## Process

Follow [the shared inspection run](../board/inspector-run.md) with `<skill>` = `triage`. Resolve
[board_metrics.py](../../scripts/board_metrics.py) relative to this installed skill as
`<metrics script>`.

1. **Settings.** No board but items passed as text: triage them on what needs no board. Write them
   to `.task-master/triage-items.md`, pass that file for the snapshot and `none` for the metrics,
   and say duplicates on the board, staleness and writes were not checked. No board and no items:
   stop.
2. **Snapshot.** Scope `board`, open and closed items: duplicates are searched among closed too.
3. **Metrics.**
   `python "<metrics script>" .task-master/triage-snapshot.json --settings <settings> --out .task-master/triage-metrics.json`
4. **Question.** Which items (the text items, or "the board's untriaged items"); which plugin ops,
   link relations and close reasons the adapter documents (`assign` only if supported); who
   the requests come from, if known (the person steering, or others).
5. **Inspect** with the procedure below.
6. **Relay** findings per item, then the changeset. Each close, priority and type is the person's
   decision at the apply. Items sized as needing cutting go to `decompose`.

## Inspection

Use the knowledge index to find and open the triage procedure, checks for report content and
duplication, and rules for ratings, sizing and closing. Use its outcome set and cite the
opened pages behind each decision.

1. Read the process document, settings and snapshot marker specs. Pick items with the untriaged
   marker; if undeclared, use `before_start` without priority, say why and propose declaring the
   marker. Report unmapped tasks and leave their kind unresolved. Work oldest first, using
   `since_created` age or the recorded creation date. If all requests are from the person steering
   and nothing else waits, classification, clarification and rating suffice.
2. Resolve cheap cases first; never close a failure as a question. Check open and closed items
   for duplicates, carrying over unique information before proposing a close. Route a defect in
   open work to that task. Classify by content as defect, new behaviour or placeholder; use
   only board types seen in use, or report `needs_caller`.
3. Check defects for reproducible evidence and new behaviour for purpose and testable acceptance.
   Ask for facts the repository cannot supply, in one comment per item. While waiting, keep the
   untriaged marker and add the waiting marker if declared. If reproduction needs action outside
   the snapshot, give the steps in `needs_caller` and leave acceptance pending reproduction.
   Missing comments mean decisions left in comments are `not_covered`.
4. Propose separate value and urgency bands for accepted items, each with a reason; a date alone
   does not establish urgency. Leave unrated items outside the order and ask. Use `[board.size]`
   with a reason where declared. If no ceiling, ask and assume the step below the largest
   where available. Over-ceiling or unlistable work gets `needs cutting → decompose`, with no pieces.
5. Check staleness only against the process document's interval and available evidence;
   ask for an interval if absent, and never infer time since activity from the metrics.
   Assign only by a written project rule and only if supported. When an outcome is decided,
   remove the untriaged marker.

Return one finding per item with its id (or `new-N`), outcome, kind, bands and reasons, size class
and proposed op refs. In `.task-master/changeset-triage-<slug>.json`, attach `updated_at` to
proposals on existing tasks and use the shared `why`, `page`, body-file and `decide` rules.

| Proposal | Op |
|---|---|
| Type or priority | `set_type` or `set_priority`, with `decide` |
| Size | `add_label` using the `[board.size]` key, if configured |
| Label marker | `add_label` or `remove_label`, without the `label:` prefix |
| Status marker | `move` with `expected`, to the status the policy names; else ask |
| Text update, reporter question or accepted text item | `edit` (whole text), `comment` or `create` |
| Relation | `link` with `blocks`, `duplicates` or `relates` |
| Close | `close` with `decide` and `done`, `duplicate` or `abandoned` |

Put unsupported proposals in `needs_caller`. Without a board, list uncheckable steps in
`not_covered` and keep proposals in findings without writing a changeset.
