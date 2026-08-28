# Prototype Spec: Transaction Dispute Triage Tool

## Context & why this project

Built as a self-directed prototyping exercise to demonstrate hands-on use
of AI-agentic tools (Antigravity) for rapid prototyping — directly relevant
to Paper.id's Associate Product Manager role, which involves internal
tooling for "Product Operations & Issue Resolution" and "Process
Improvement & Automation."

The tool simulates a lightweight internal app an Ops team might use to log,
categorize, and spot patterns in transaction disputes — the kind of
operational friction the JD describes ("trace transaction issues, identify
root causes rather than just band-aiding symptoms").

## Goal

A small, functional (not production-grade) internal tool that:
1. Lets someone log a transaction dispute/complaint with structured fields
2. Automatically groups logged disputes by category
3. Shows a simple dashboard highlighting which categories are most frequent
   — surfacing a pattern an Ops/Product team could act on

This should take 1–2 hours to build with an AI-agentic tool, not days —
the point is demonstrating the workflow (prompting, iterating, debugging),
not shipping a polished product.

## Core features (MVP scope — keep it small)

### 1. Dispute log form
Fields to capture per entry:
- Transaction ID (text, e.g. `TXN-00123`)
- Date reported (date picker, default today)
- Dispute category (dropdown): `Failed Payment`, `Duplicate Charge`,
  `Refund Not Received`, `Incorrect Amount`, `Card Declined Incorrectly`,
  `Other`
- Amount involved (number, currency)
- Short description (free text)
- Status (dropdown): `Open`, `Investigating`, `Resolved`

### 2. Dispute list view
- Table showing all logged disputes
- Sortable by date and status
- Filter by category and status

### 3. Simple dashboard (this is the "insight" part)
- Bar chart: count of disputes per category
- Bar chart or number: disputes by status (how many still Open)
- Optional: total amount involved per category (shows financial impact,
  not just count — more relevant to a fintech Ops context)

## Suggested tech approach for Antigravity

Ask Antigravity to build this as a single-page web app:
- Frontend: simple HTML/React form + table + chart (Antigravity can choose
  a charting library, e.g. Chart.js or Recharts)
- Data storage: in-memory or local JSON file is fine — this is a prototype,
  not a real backend
- No auth needed, no multi-user support needed

## Suggested prompt to start with in Antigravity

```
Build a simple internal web tool called "Transaction Dispute Triage Tool"
for a fintech Ops team. It should have:
1. A form to log a transaction dispute with fields: transaction ID, date,
   category (dropdown: Failed Payment, Duplicate Charge, Refund Not
   Received, Incorrect Amount, Card Declined Incorrectly, Other), amount,
   description, and status (Open/Investigating/Resolved).
2. A table listing all logged disputes, filterable by category and status.
3. A dashboard showing a bar chart of dispute count by category, and a
   count of currently Open disputes.
Keep it as a single-page app with in-memory data (no backend/database
needed). Focus on clean, functional UI over visual polish.
```

Then iterate from there — this is the "rapid prototyping" workflow the JD
wants to see: prompt, review output, refine with follow-up prompts, debug
issues Antigravity introduces.

## What to capture as evidence for your CV/portfolio

Since the actual point (per your original concern) is having *evidence*
you used the tool, capture:
1. **Screenshots** of the working app (form, table, dashboard)
2. **A short screen recording** (even 30-60 seconds) showing the flow:
   logging a dispute → seeing it appear in the table → dashboard updating
3. **The prompt history** — save your initial prompt and 1-2 follow-up
   refinement prompts, to show the iterative process, not just a single
   lucky output
4. **A brief README** (see template below) explaining what it does and why

Deploy target (optional but strengthens the evidence): if Antigravity
outputs a web app, deploying it to Vercel or Netlify (both have free tiers)
gives you a live link to put in your CV placeholder — much stronger than
a static screenshot alone.

## README template for this project

```markdown
# Transaction Dispute Triage Tool (Prototype)

A small internal-tool prototype simulating how a fintech Ops team might
log, categorize, and spot patterns in transaction disputes — built to
practice rapid prototyping with AI-agentic tools (Antigravity).

## What it does
- Logs transaction disputes with category, amount, and status
- Lists and filters logged disputes
- Dashboard surfaces which dispute categories are most frequent, so a
  team could prioritize root-cause fixes for the biggest recurring issue

## Built with
Antigravity ([your prompts approach] — see PROMPTS.md for the prompt
history used to build this)

## Why
Practicing the "AI-first problem solving" workflow: describing an
operational tool in plain language, iterating on AI-generated output,
and evaluating whether the result is fit for purpose.

## Live demo
[link if deployed]
```

## After this is built

Update the CV placeholder currently reading:
> `[ISI: nama tool, misal 'Antigravity, Claude'] for rapid prototyping —
> built [ISI: nama dummy prototype...]`

with something like:
> "AI-Agentic Tools: Antigravity for rapid prototyping — built a
> Transaction Dispute Triage Tool prototype (demo: [link], repo: [link])"
