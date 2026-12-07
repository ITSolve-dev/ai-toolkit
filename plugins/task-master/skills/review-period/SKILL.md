---
name: review-period
description: >-
  Reviews a past iteration or flow window against what was promised at its start: plan against
  fact, unfinished work, velocity or throughput, cycle time and SLE hits, citing the knowledge
  base and saying which comparisons the history cannot support. Use when asked how the last sprint
  went or why a release finished late. Not for what comes next: schedule.
argument-hint: "<period name, or a window's start and end> [snapshot taken at its start] [goal, communicated date or forecast]"
---

# review-period

Review a past period in figures: what was promised, what came out, and what explains the
difference. Nothing is written to the board.

## Process

Follow [the shared inspection run](../board/inspector-run.md) with `<skill>` = `review-period`.
Resolve [board_metrics.py](../../scripts/board_metrics.py) relative to this installed skill as
`<metrics script>`.

1. **Settings.** No board: continue only on a snapshot the caller passed. Note `[process].setup`,
   `period_days`, `commitment`, `sle`, `doc`.
2. **Name the period.** Iterations: the sprint named; none, the latest closed one from the tool's
   sprints command, or a question if it lists none. Flow: a window with both dates; none, return a
   question, because the window decides every figure.
3. **Decide what can be compared, before reading.** The promise at the start is known only from the
   tool's history or a caller's snapshot taken by the period's first day. Neither: no
   plan-against-fact table, no scope or estimate changes, no delay-or-slip test. Never offer
   today's membership as the plan: work added since would read as planned, and work removed would
   vanish.
4. **Snapshot.** Scope `sprint:<name>`; under flow `board`, since finishing in a window is not a
   board filter.
5. **Metrics.** `<start>` and `<end>` are the period's dates:
   `python "<metrics script>" .task-master/review-period-snapshot.json --settings <settings> --window-start <start> --window-end <end> [--sprint "<name>"] [--age-at <end>] [--compare <earlier snapshot>] --out .task-master/review-period-metrics.json`
   - `--sprint` under iterations.
   - `--age-at` under flow, only when `<end>` is not after the snapshot's `taken_at`.
   - `--compare` with an earlier snapshot of the same scope; another scope refuses.
6. **Question.** What was asked; the period and dates; setup, `period_days`, `commitment`, `sle`,
   `doc`; the earlier snapshot, if any; any goal, communicated date or forecast; what step 3 ruled
   out.
7. **Inspect** using the procedure below.
8. **Relay** the review, conclusion first, with each comparison not made and why.

## Inspection

Use the knowledge index to find and open the pages on commitments, plan versus actual,
unfinished work or flow measures for this setup. Read the question first. State each comparison
made or ruled out, with the reason. The period's goal and communicated date must come from the
period's records or the caller; today's board cannot substitute for either. Check signs against
the process document; a figure alone does not establish a cause.

**Iterations.** Name whether the commitment was a goal or selection from settings, policy or
caller. If unknown, state the assumption and report task results alongside any known goal.
Where the starting selection and history permit, show task, result, planned and earned (whole
estimates only; use count if no estimates). Do not count closed subtasks as progress. If finish
times are absent, distinguish current state from state at period end. Report `velocity.periods`
with its basis or `points_reason`; do not infer healthy progress from velocity alone. For
unfinished tasks name a candidate cause or missing input, and suggest `decompose` for oversize
work rather than default carry-over.

Where comparable snapshots support it, report `comparison.forces`: `completed`, `abandoned`,
`added`, `removed`, `re_estimated.delta` with `without_estimate`, and
`estimate_appeared_or_lost`. `residual` is unfinished now. These are net changes; reconciling
them against original remaining work needs a starting figure. Report whether a scope change
was a recorded decision. With a missed communicated date, look up the tests for chosen delay,
replan and slip before classifying it.

**Flow.** Name the SLE or say there was no per-item promise; use a set forecast only if supplied.
Report `throughput.window` with `arrivals.window` in counts. For cycle time show `n`, percentiles
and their reasons when missing, and each item's `start_source`; small samples do not establish
the tail. Report the `sle` hit share against the stated probability, flag `small_sample`, and
turn misses into questions. Show started work's `work_item_age_days` at `age.reference_time`
against those percentile lines; flag later finishes missing from the open set and null ages
with their reasons. Label any creation-based age explicitly.

Return the conclusion first in `findings`, with opened citations and unsupported comparisons in
`not_covered`. The only proposed ops are comments recording a decision on its task, in
`.task-master/changeset-review-period-<slug>.json`. Forecasts go to `schedule`; individual load is
out of scope.
