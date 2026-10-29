# AI-Powered Security Analytics Platform with Intelligent Alert Deduplication

**Capstone Project | Department of AI & DS | 2025–2026**

> Team: K. Teja Tarun Srinivas · P. Bharath Kumar · G. Phanindra · P. Sai Prashanth  
> Guide: M J D EBNIEZER MARKAPURAPU

---

## Overview

An enterprise-grade AI-powered Security Operations Centre (SOC) platform that:
- Ingests raw security alerts from multiple synthetic sources (Syslog, AWS CloudTrail, CrowdStrike EDR, Azure AD, Suricata NIDS)
- Runs a real-time Jaccard-similarity deduplication engine to cluster related alerts into actionable incidents
- Provides an AI Copilot & Triage module for root-cause analysis and SOAR playbook suggestions
- Streams live synthetic attack events for continuous validation
- Displays an Academic Technical Report page (Objective 2) with live run-time metrics

---

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | ≥ 18.x |
| npm | ≥ 9.x |

No backend, database, or Hyperledger Fabric installation required. All data is client-side.

---

## Setup & Run

```bash
# 1. Navigate to the project folder
cd "capstone project"

# 2. Install dependencies (already done if node_modules/ exists)
npm install

# 3. Start the development server
npm run dev
# → Open http://localhost:5173 in your browser
```

To run on a specific port:
```bash
npx vite --port 3000
```

---

## Application Tabs

| Tab | Description |
|---|---|
| Overview | Hero dashboard with live noise-reduction stats |
| SOC Dashboard | Incident cluster list, scenario triggers |
| Alert Deduplication | Similarity-threshold & time-window controls |
| AI Copilot & Triage | Root-cause analysis per incident cluster |
| Live Log Stream | Real-time synthetic alert feed (4 s interval) |
| Threat Intel | IOC enrichment overlay |
| **Academic Report** | **Objective 2 – printable technical report with live metrics** |

---

## Objective 2 – Academic Report Page

Navigate to the **Academic Report** tab in the navbar.

**Features:**
- Live Run-Time Metrics banner (auto-updates as streaming alerts are ingested)
- Editable document header (department, build ID, guide name)
- Full author roster pulled from `src/data/academicReportData.js`
- Evaluation table with Baseline, Design Target, and Live (Run-Time) columns
- Algorithmic formulation (Jaccard similarity + weighted field scoring)
- Print / Export PDF button → triggers `window.print()` → save as PDF via browser

**To print the report:**
1. Navigate to the Academic Report tab
2. Click **"Print / Export as PDF"**
3. In the browser print dialog, choose **"Save as PDF"**

---

## Build (Production)

```bash
npm run build
# Output: dist/
```

---

## Test Commands

> No automated test runner is currently configured. Vite acts as the validation layer:

```bash
# Verify all imports resolve without error
npm run dev
# Expected: "VITE vX.X.X  ready in XXXX ms" with no error output

# Verify production build
npm run build
# Expected: dist/ folder created with no errors
```

---

## Project Structure

```
capstone project/
├── src/
│   ├── App.jsx                         # Main router
│   ├── components/
│   │   ├── AcademicReportPage.jsx      # Objective 2 ← NEW/UPDATED
│   │   ├── Navbar.jsx                  # Navigation  ← UPDATED
│   │   ├── OverviewPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── DeduplicationPage.jsx
│   │   ├── AITriagePage.jsx
│   │   ├── LiveLogsPage.jsx
│   │   └── ThreatIntelPage.jsx
│   └── data/
│       ├── academicReportData.js       # Project metadata ← UPDATED
│       ├── deduplicationEngine.js      # Clustering logic
│       ├── initialAlerts.js            # Synthetic alert feed
│       └── threatIntelData.js
├── docs/
│   ├── objective-2-build-log.md
│   ├── objective-2-deviation-notes.md
│   └── objective-2-evidence.md
├── public/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## Known Limitations

- All alert data is synthetic (no real Hyperledger Fabric / Caliper backend)
- No automated test suite (Vitest not yet configured)
- Print-to-PDF quality depends on the browser's built-in PDF renderer
- The live metrics in the Academic Report update only while the browser tab is open and streaming is active

---

## Documentation

- [Build Log](docs/objective-2-build-log.md)
- [Deviation Notes](docs/objective-2-deviation-notes.md)
- [Evidence](docs/objective-2-evidence.md)
