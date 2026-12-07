# Dimension: unwritten-decisions

## What it looks for

A task whose text points at a decision it does not hold: "as discussed", "TBD", "details to
follow", "the usual way", "handle edge cases appropriately", or their equivalent in the task's
language. The words are in the text, so the sign does not rest on a missing field.

**Scope:** tasks of kind `queued`, `active`, `handed_off`: title and description. `active` and
`handed_off` are the stronger case: the run already guessed.

Look up where a decision must be recorded before an agent starts and which facts the executor
can recover independently.

A decision recorded in a comment and missing from the text is a stranded fact, but the snapshot
carries no comments: that check goes under `not_covered`.

## Not a finding

- A `before_start` task left thin.
- A decision explicitly left to the executor ("implementer's choice").
- "TBD" or similar inside quoted logs, code or a copied report.
- A link to a written decision the executor can open.
- A wait on a named outside party: `unit-of-work`. A missing check of done: `acceptance`.

## Finding shape

The common shape (README), quoting the phrase and saying what it leaves open. Propose a question to
the person who holds the decision, and a text `edit` once answered. Never fill in the decision.
