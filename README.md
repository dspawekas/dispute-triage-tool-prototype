# Transaction Dispute Triage Tool (Prototype)

**🔗 Live Demo:** [dispute-triage-tool-prototype.vercel.app](https://dispute-triage-tool-prototype.vercel.app/)

A lightweight, functional internal-tool prototype simulating how a fintech Product Operations (Ops) team logs, categorizes, investigates, and identifies root causes in transaction disputes — built as a rapid prototyping demonstration using **Antigravity (Google DeepMind's agentic coding platform)**.

---

## 🎯 Context & Why This Project

This prototype was built to demonstrate hands-on application of **AI-agentic workflows (Antigravity)** for rapid prototyping — directly relevant to Associate Product Manager roles focused on fintech operations, covering:
- **Product Operations & Issue Resolution**: Tracing transaction failures, triaging customer escalations, and diagnosing operational bottlenecks.
- **Process Improvement & Automation**: Identifying root-cause patterns (e.g. gateway webhook timeout drops, 3DS velocity filter false-positives) rather than merely band-aiding symptoms.

The original specification is in [`SPEC.md`](./SPEC.md), and the exact
instruction given to Antigravity is documented in [`PROMPTS.md`](./PROMPTS.md).

---

## 🚀 Key Features

### 1. 📝 Structured Dispute Logging Form
- Captures transaction parameters: **Transaction ID** (with random generator), **Date Reported**, **Dispute Category**, **Amount Involved (IDR)**, **Priority**, **Payment Channel**, and **Description/Evidence**.
- Instant in-memory and `localStorage` state persistence.

### 2. 📊 Root-Cause & Operations Dashboard
- **Ops Root-Cause Intelligence Banner**: Automatically computes the highest dispute category frequency, financial exposure, and suggests actionable technical root-cause recommendations (e.g. checking webhook delivery SLAs, idempotency headers, or 3DS rules).
- **Disputes by Category Chart (Recharts)**: Interactive bar chart displaying dispute count and toggling between volume vs financial impact (in IDR).
- **Triage Status Mix**: Donut chart tracking backlog status (`Open`, `Investigating`, `Resolved`) and resolution rates.

### 3. 🔍 Dispute Triage Queue & Lifecycle Management
- **Search & Multi-Filter**: Real-time filtering by category, lifecycle status, priority level, and full-text keyword search across transaction IDs, merchants, and descriptions.
- **Multi-Column Sorting**: Sort by date, amount, category, or status.
- **Inline Status Transition**: 1-click dropdown to move tickets from `Open` ➔ `Investigating` ➔ `Resolved`.
- **Detail Inspection Drawer**: View full audit history, payment method, merchant, and append operational investigation notes to the timeline.
- **Data Export & Reset**: 1-click export to CSV and preset dataset reloader.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (Fintech Ops theme with Paper.id color palette)
- **Charts & Data Viz**: Recharts
- **Icons**: Lucide React
- **Storage**: In-browser `localStorage` (offline-ready, zero external database setup required)

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18 or newer)
- npm (v9 or newer)

### Installation & Run
```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Open in your browser
# Local URL: http://localhost:3000
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 🌐 Deployment Guide (Vercel / Netlify)

Deploying this prototype takes under 1 minute on Vercel or Netlify:

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## 📄 License
MIT License. Built for prototyping and demonstration purposes.
