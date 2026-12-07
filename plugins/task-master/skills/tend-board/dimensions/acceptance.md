# Dimension: acceptance

## What it looks for

A task near or in work whose text states no check of done, or a check nobody could test.

**Scope:** tasks of kind `queued`, `active`, `handed_off`: title and description. The metrics'
`missing_acceptance_criteria` lists tasks with no matching heading (`reason`, `headings`): a prompt
to read the task, never the sign itself.

Look up testability, when checks are due and what a graded term in a title signals.

## Not a finding

- A `before_start` task without criteria, or a spike whose criteria are questions.
- Many criteria; criteria that could each ship alone are `unit-of-work`'s.
- Criteria edited during the period, unless they are now stale.
- A check stated outside the expected heading but plainly in the text.
- A missing project-wide definition of done: not a task's criteria.

## Finding shape

The common shape (README), with the stage: `queued`, or `active`/`handed_off` as the stronger case.
Propose by the diagnosis (clarify, question whether it should exist, or
draft a check): a `comment` asking, or a drafted check marked as a draft for the requester to
confirm, never written into the task as settled. For an `active` task add a question to the person
steering: does the run continue before the check is agreed?
