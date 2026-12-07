---
name: visualize
description: >-
  Answers one question about a board or a period with one chart the knowledge base picks: a
  Mermaid file under .task-master/ and a short reading of what it cannot answer; a chart the
  history cannot support is refused. Use when asked to see progress, flow, how long work takes or
  what is planned where. Not for a review of a past period: review-period.
argument-hint: "<the question the chart should answer> [tasks, a period or a window] [who will read it]"
---

# visualize

Answer one question with one chart without writing to the board or publishing.

## Process

Follow [the shared inspection run](../board/inspector-run.md) with `<skill>` = `visualize`.
Resolve [board_metrics.py](../../scripts/board_metrics.py) relative to this installed skill as
`<metrics script>`.

1. **Take the question.** A request naming only an occasion ("for the demo", "show the board") gets
   a question back: what does the reader want to learn? A named chart is passed on as is.
2. **Settings.** No board: continue only on a snapshot or figures the caller passed. Note
   `[process].setup`, `period_days`, `sle`.
3. **Snapshot.** The scope the question names: `sprint:<name>`; `parent:<id>` or `label:<name>` for
   a release; or `board`.
4. **Metrics.** Every number in the chart comes from here:
   `python "<metrics script>" .task-master/visualize-snapshot.json --settings <settings> [--window-start <start> --window-end <end>] [--sprint "<name>"] [--compare <earlier snapshot>] --out .task-master/visualize-metrics.json`
   - A window for a span of time.
   - `--sprint` for an iteration burndown.
   - `--compare` for a release burndown, with the caller's snapshot of an earlier period start in
     the same scope. Several period starts: one run per snapshot, each `--compare` the earliest, to
     `.task-master/visualize-metrics-<n>.json`, in date order.
5. **Question.** The question as asked; the scope and dates; the reader, the people steering or
   someone outside (unstated: the people steering, recorded as assumed); setup, `period_days`,
   `sle`.
6. **Inspect** with the procedure below.
7. **Relay** the chart's path and reading, or the refusal. The plugin cannot publish, so publishing
   stays in `needs_caller`.

## Inspection

Use the knowledge index to find and open the chart-selection guidance, then the pages
for the chosen chart and how to read it. State the question a named chart can answer;
if different, offer the chart that answers the actual question. No matching chart: say so.
A date for a set belongs to `schedule`; plan versus actual belongs to `review-period`.
Use cycle-time views for flow instead of burndown or velocity and counts or elapsed time,
never points, for outside readers. Flag an iteration burndown under two weeks as likely
not worth drawing.

| Chart | Evidence | Mermaid limit |
|---|---|---|
| Iteration burndown | `series.burndown`, current membership, finish times and estimates | `xychart-beta`; no legend |
| Release burndown | `comparison.forces.residual.points` across period starts against the first, or `comparison.forces` between two starts for bars | `xychart-beta`; name series in the reading and summarize below-axis scope change in a table |
| Velocity | `velocity.periods`, by count without estimates | `xychart-beta`; no legend |
| Feature Gantt | Task sprints and dates from the snapshot | `gantt`; one section per period, bars span the period and show no progress |
| Cumulative flow | `series.cfd`, every item's transitions | `xychart-beta`; unfilled bands, every day shown as a category, cumulative lines do not fall |
| Cycle time scatterplot | `series.scatterplot`, items ordered by finish | `xychart-beta`; one bar per item, percentile lines, date gaps vanish |
| Cycle time histogram | `series.histogram` | `xychart-beta`; one bar per band, percentiles in the reading |
| Aging view | Started open items' `work_item_age_days`, `cycle_time.percentiles` | `xychart-beta`; state is a label prefix, one bar per item |

Use only observed numbers and the displayed basis. Refuse when input or a series is missing or
unsupported: give the metrics reason and say what question remains answerable. Column counts
alone do not establish cumulative flow, one point does not make a release burndown, and a null
work item age cannot be substituted with creation age (it may be labelled in the reading).
With few finished items, prefer a scatterplot and read each point. A parking lot chart is
unavailable because there is no theme field.

Write `.task-master/visualize-<slug>.mmd` only if supportable. Start with `%%` comments naming
the question, snapshot `taken_at` and `source`, each series' basis and what the chart cannot
answer. Return the path and one reading: conclusion, figures, limits and Mermaid losses.
Describe shapes with dates and what to check, without inferring the cause. No changeset.
