# Prompt History — Transaction Dispute Triage Tool

## Approach used

Rather than typing a short prompt describing the tool from scratch, the
full project specification (`SPEC.md`) was written first — covering
context, goals, MVP feature scope, and a suggested tech approach — and
then handed directly to Antigravity to execute.

## Instruction given to Antigravity

```
run antigravity-project-spec 11.00.00.md
```

(This file is included in this repo as `SPEC.md`.)

Antigravity read the spec document and implemented the described
features — the dispute logging form, filterable table, and dashboard —
directly from it, without needing the instruction to be rewritten as a
single natural-language prompt.

## Outcome

Antigravity generated a working single-page app (React + Vite) on the
first attempt from this spec — form, filterable table, dispute
lifecycle management, and a dashboard with category/status breakdowns
all functioned as described. It also extended beyond the MVP scope
outlined in the spec, adding features not explicitly requested:
`localStorage` persistence, CSV export, a donut chart for status mix,
and a detail inspection drawer with investigation notes.

No follow-up correction prompts were needed — the output matched the
spec's intent from the first run.

## Notes

The value demonstrated here is a different skill than iterative prompt
refinement: writing a clear, structured specification up front and
letting an agentic tool interpret and build from it end-to-end,
including making its own reasonable scope decisions where the spec left
room (e.g. adding persistence and export, which weren't explicitly
asked for but fit the stated goal of a usable Ops tool). In a real
internal-tool project, the next step would be reviewing which of those
self-added features actually fit the team's needs before shipping —
not every AI-added feature is automatically the right one to keep.
