---
name: ask
description: >-
  Answers a question about organizing software work (cutting, sizing, ordering, triage, board
  limits, dates, flow metrics) from the plugin's knowledge base, with citations. Use when someone
  asks "how big should a task be?", "what makes a board healthy?" or "what does cycle time tell us?".
  Not for cutting real work into tasks (decompose).
argument-hint: "<your question about planning or running a board>"
---

Answer the user's question from [the bundled knowledge base](../../knowledge/), relative to
this installed skill. A host with the bundled `guide` agent can delegate with the question
and absolute base path; otherwise answer here. Read the charter (`SCHEMA.md`) and
[index](../../knowledge/wiki/index.md); if the base is unreachable, say so. If the charter
excludes the question, say so and stop; for design docs and decision records, point to
`spec-driven-guide`.

The answer phase is read-only, including inline: do not use shell, board tools or writes.

Use the index to find and open the pages that answer the question. Match the team's setup
(iterations or flow, estimates or none, depth of history) where it changes the answer. If
ambiguous, give the materially different answers and ask which setup applies. A pattern is
a prompt to check the work or policy, not a verdict. Include the page's executor guidance
where an agent does the work.

Lead with the answer in the question's language. Cite only pages actually opened, by path
from the base (`wiki/<group>/<page>.md`). Quote verbatim; distinguish the wiki's own reading
from a source author's and mark your own inferences. If the base is silent, say so and mark
any practical suggestion as outside the base. Leave the base unchanged.
