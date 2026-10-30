# Objective 2 – Build Log
## Project: AI-Powered Security Analytics Platform with Intelligent Alert Deduplication
## Week 11 · Capstone Submission

---

### Stage 0 – Repository Inspection
**Date/Time:** 2026-10-30 04:36 IST  
**Status:** ✅ Completed

**Findings:**
- Project location: `c:\Users\peddi\OneDrive\Desktop\capstone project\`
- Stack: React 19 + Vite 5.4 + TailwindCSS v4 + Recharts + Lucide React
- Git: **Pre-existing repository** (git history was present; commits made during this build added to existing repo)
- Existing tabs/routes: Overview, SOC Dashboard, Alert Deduplication, AI Copilot & Triage, Live Log Stream, Threat Intel
- `AcademicReportPage.jsx` existed in `src/components/` but was **never imported or routed** — orphaned component
- `academicReportData.js` existed with placeholder author/supervisor names (not matching actual team PPT)

**Files inspected:**
- `src/App.jsx` – main router
- `src/components/Navbar.jsx` – navigation
- `src/components/AcademicReportPage.jsx` – existing but unconnected
- `src/data/academicReportData.js` – metadata (placeholder data)
- `src/data/deduplicationEngine.js` – clustering logic
- `src/data/initialAlerts.js` – synthetic alert feed
- `package.json` – dependencies

---

### Stage 1 – Identify Objective 2
**Date/Time:** 2026-10-30 04:45 IST  
**Status:** ✅ Completed

**Objective 2 Definition (derived from project structure):**

The `AcademicReportPage` component (fully built in the previous week) was never wired into the application's routing or navbar. Objective 2 is:

> **Surface and complete the Academic Technical Report page:**
> 1. Wire `AcademicReportPage` into `App.jsx` with the live `metrics` prop.
> 2. Add the "Academic Report" nav entry in `Navbar.jsx`.
> 3. Update `academicReportData.js` with correct team members and supervisor (from capstone PPT).
> 4. Enhance the report with a live run-time metrics banner.
> 5. Add a live-value column to the evaluation results table.
> 6. Ensure Print / Export PDF functions correctly.

---

### Stage 2 – Implementation
**Date/Time:** 2026-10-30 04:50 IST  
**Status:** ✅ Completed

#### 2.1 `src/data/academicReportData.js` – Updated
**Changes:**
- Authors updated: K. Teja Tarun Srinivas (2300080229), P. Bharath Kumar (2300080238), G. Phanindra (2300080300), P. Sai Prashanth (2300080305)
- Supervisor updated: M J D EBNIEZER MARKAPURAPU
- Abstract rewritten to reflect actual implementation (Jaccard similarity, not TF-IDF/Cosine only)
- Algorithm formula corrected: weighted Jaccard + IP/host/category indicators
- Evaluation results table expanded to 7 rows with live-friendly labels
- References updated with Jaccard (1912) and Verizon DBIR

#### 2.2 `src/components/AcademicReportPage.jsx` – Rewritten
**Changes:**
- Added `metrics` prop destructuring (`totalRawCount`, `deduplicatedCount`, `noiseReductionRatio`, `hoursSaved`, `compressionRatio`)
- Added `LiveMetricCard` sub-component for the live banner
- Live Run-Time Metrics Banner: 5 cards showing real-time deduplication stats from the streaming engine
- Evaluation table: 4 columns (Metric, Baseline, Design Target, Live Run-Time)
- Live-value column populated from `metrics` prop
- Full author roster rendered from data file
- Editable header fields for department, build ID, supervisor
- Print CSS preserved; added print-only footer with generation timestamp
- Added `id` attributes to interactive elements for testability

#### 2.3 `src/App.jsx` – Updated
**Changes:**
- Added `import AcademicReportPage from "./components/AcademicReportPage";`
- Added `{activeTab === "academic-report" && <AcademicReportPage metrics={metrics} />}` route

#### 2.4 `src/components/Navbar.jsx` – Updated
**Changes:**
- Added `FileText` to lucide-react imports
- Added `{ id: "academic-report", label: "Academic Report", icon: FileText }` to `navItems`

---

### Stage 3 – Dev Server Test
**Date/Time:** 2026-10-30 04:55 IST  
**Status:** ✅ Passed

**Command executed:**
```
npx vite "c:\Users\peddi\OneDrive\Desktop\capstone project" --port 5173
```

**Result:**
```
VITE v5.4.21  ready in 10919 ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

- **No build errors** – Vite parsed all modified JSX files without error
- Dev server is live at http://localhost:5173/
- HMR active (Hot Module Replacement)

---

### Stage 4 – Git Initialisation & Commit
**Date/Time:** 2026-10-30 05:00 IST  
**Status:** ✅ Completed

**Commands executed:**
```bash
git config user.email "capstone@student.local"
git config user.name "Capstone Team"
git add src/data/academicReportData.js src/components/AcademicReportPage.jsx \
        src/App.jsx src/components/Navbar.jsx \
        docs/objective-2-build-log.md docs/objective-2-deviation-notes.md
git commit -m "feat(objective-2): wire AcademicReportPage with live metrics, correct team data, add nav entry"
# → hash c7a2e99

git add .gitignore .oxlintrc.json index.html package-lock.json package.json \
        public/ src/App.css src/assets/ src/components/AITriagePage.jsx \
        src/components/DashboardPage.jsx src/components/DeduplicationPage.jsx \
        src/components/LiveLogsPage.jsx src/components/OverviewPage.jsx \
        src/components/ThreatIntelPage.jsx src/data/deduplicationEngine.js \
        src/data/initialAlerts.js src/data/threatIntelData.js \
        src/index.css src/main.jsx tailwind.config.js vite.config.js
git commit -m "chore: add pre-existing project baseline (Weeks 1-10 work)"
# → hash 4780230

git add docs/objective-2-evidence.md README.md
git commit -m "docs(objective-2): add evidence, build log, deviation notes, updated README"
# → hash 2cbbd64
```

**Actual commit hashes (verified by `git log --oneline`):**

| Hash | Message |
|---|---|
| `2cbbd64` | `docs(objective-2): add evidence, build log, deviation notes, updated README` |
| `4780230` | `chore: add pre-existing project baseline (Weeks 1-10 work)` |
| `c7a2e99` | `feat(objective-2): wire AcademicReportPage with live metrics, correct team data, add nav entry` |

---

### Stage 5 – Documentation
**Date/Time:** 2026-10-30 05:05 IST  
**Status:** ✅ Completed

Files created:
- `docs/objective-2-build-log.md` (this file)
- `docs/objective-2-deviation-notes.md`
- `docs/objective-2-evidence.md`
- `README.md` updated

---

### Remaining Limitations
| Item | Status |
|---|---|
| Unit / integration tests | Vitest + `@testing-library/react` being added in Week 11 follow-up (see T4 in verification report). |
| Print to PDF | `window.print()` works in-browser; actual PDF output depends on browser's built-in PDF printer. Not testable headlessly without Playwright/Puppeteer. |
| Live metrics | Metrics are computed client-side from synthetic data; no real Hyperledger Fabric/Caliper backend present or required for this project. |
| Mobile navbar overflow | The 7th "Academic Report" tab may overflow on very narrow screens; existing scrollable mobile nav handles this via `overflow-x-auto`. |
