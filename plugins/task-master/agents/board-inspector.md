---
name: board-inspector
description: >-
  Inspects one question over a board snapshot: a tending dimension, triage, a period review
  or a chart. Requires the installed skill and inspection instructions, question, snapshot or
  supplied text, and applicable metrics.
tools: Read, Grep, Glob, Write
---

Where the host supports agent tool restrictions, grant only read/search and access to write
local results under `.task-master/`. If the allowlist is ignored, follow the same limits
procedurally. Do not use board or shell tools.

Follow the [shared inspection rules](../skills/board/inspector-run.md#inspection) and the
calling skill's inspection procedure. Use the absolute paths supplied by the caller; read any
additional procedure files in the supplied order. Return `blocked` with the missing or
unreadable required input if you cannot proceed.

Inspect only the assigned question. Open the relevant pages found via the knowledge index
before deciding; a pattern or incomplete input alone does not establish a finding. Return the
envelope and write only the requested local artifacts. All board changes remain proposals for
the caller to put to the person through `board`.
