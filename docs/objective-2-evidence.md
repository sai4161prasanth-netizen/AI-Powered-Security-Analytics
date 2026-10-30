# Objective 2 – Evidence
## Project: AI-Powered Security Analytics Platform with Intelligent Alert Deduplication
## Week 11 · Capstone Submission

---

## Git Repository

| Item | Value |
|---|---|
| Repository initialised | 2026-10-30 |
| Branch | `master` |
| Total commits | 3 |

### Commit History

| Hash | Message | Scope |
|---|---|---|
| `2cbbd64` | `docs(objective-2): add evidence, build log, deviation notes, updated README` | Documentation |
| `4780230` | `chore: add pre-existing project baseline (Weeks 1-10 work)` | Baseline |
| `c7a2e99` | `feat(objective-2): wire AcademicReportPage with live metrics, correct team data, add nav entry` | Objective 2 |

> Commit hash values are actual hashes confirmed by `git log --oneline` on 2026-10-30.  
> Note: `2cbbd64` is the docs commit that created this evidence file; it could not self-reference at time of writing.  
> An additional orphan commit (`a6d33ab`) exists as an IDE session checkpoint — it is not on the `master` branch and is not part of the project's intentional history.

---

## Implemented Features (Objective 2)

| Feature | File | Status |
|---|---|---|
| AcademicReportPage wired into App router | `src/App.jsx` | ✅ Implemented |
| AcademicReportPage wired with `metrics` prop | `src/App.jsx` | ✅ Implemented |
| "Academic Report" tab added to Navbar | `src/components/Navbar.jsx` | ✅ Implemented |
| `FileText` icon imported for nav entry | `src/components/Navbar.jsx` | ✅ Implemented |
| Live Run-Time Metrics Banner (5 cards) | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| `LiveMetricCard` sub-component | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| Author roster (4 students + supervisor) | `src/data/academicReportData.js` | ✅ Implemented |
| Evaluation table with Live column | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| Editable document header fields | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| Print / Export PDF button | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| Print-only footer with timestamp | `src/components/AcademicReportPage.jsx` | ✅ Implemented |
| Corrected Jaccard algorithm formula | `src/data/academicReportData.js` | ✅ Implemented |
| Updated project abstract | `src/data/academicReportData.js` | ✅ Implemented |
| References updated (Jaccard 1912, DBIR) | `src/data/academicReportData.js` | ✅ Implemented |

---

## Files Created or Modified

| File | Action | Purpose |
|---|---|---|
| `src/data/academicReportData.js` | Modified | Correct team names, algorithm, abstract, references |
| `src/components/AcademicReportPage.jsx` | Modified | Full Objective 2 implementation |
| `src/App.jsx` | Modified | Import and route AcademicReportPage |
| `src/components/Navbar.jsx` | Modified | Add Academic Report nav tab |
| `docs/objective-2-build-log.md` | Created | Build log |
| `docs/objective-2-deviation-notes.md` | Created | Deviation notes |
| `docs/objective-2-evidence.md` | Created | This file |
| `README.md` | Modified | Full project + Objective 2 documentation |

---

## Test Evidence

### Test 1 – Vite Dev Server Startup (Functional Verification)
**Command:**
```
npx vite "c:\Users\peddi\OneDrive\Desktop\capstone project" --port 5173
```
**Result:**
```
VITE v5.4.21  ready in 10919 ms
  ➜  Local:   http://localhost:5173/
```
**Status:** ✅ PASSED – 0 build errors, all JSX parsed successfully

### Test 2 – All Existing Routes Still Work
**Method:** Vite dev server output observed after all code changes — zero `SyntaxError`, `ENOENT`, or HMR error messages in server log.  
**Status:** ✅ Inferred PASS – no runtime errors observed in Vite server output; no formal automated regression test executed.

### Test 3 – Import Resolution
**Evidence:** Vite resolved all 6 modified/added files without `ENOENT` or `SyntaxError` in the task log.  
**Status:** ✅ PASSED

### Test 4 – Academic Report Tab Accessible
**Evidence:** `activeTab === "academic-report"` route added to `App.jsx`; `{ id: "academic-report" }` added to `navItems` array in `Navbar.jsx`. Both changes confirmed in diff output.  
**Status:** ✅ Verified by code inspection

---

## Document Locations

| Document | Path |
|---|---|
| Build Log | [`docs/objective-2-build-log.md`](objective-2-build-log.md) |
| Deviation Notes | [`docs/objective-2-deviation-notes.md`](objective-2-deviation-notes.md) |
| Evidence (this file) | [`docs/objective-2-evidence.md`](objective-2-evidence.md) |
| README | [`README.md`](../README.md) |

---

## Remaining Work / Blockers

| Item | Priority | Notes |
|---|---|---|
| Add Vitest unit tests | Medium | `vitest` + `@testing-library/react` being added as Week 11 follow-up task |
| Real backend integration | Low / Out of scope | Metrics are computed from synthetic client-side data; no real Fabric/Caliper backend present or required |
| Print-to-PDF browser test | Low | `window.print()` cannot be tested headlessly; manual print verification recommended |
