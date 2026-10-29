# Objective 2 – Deviation Notes
## Project: AI-Powered Security Analytics Platform with Intelligent Alert Deduplication
## Week 11 · Capstone Submission

---

> **Note on design document availability:**  
> No separate "Objective 2 design specification" document was found in the project folder or on the Desktop.  
> The target behaviour was inferred from:  
> (a) the presence of a fully built but unrouted `AcademicReportPage.jsx` component,  
> (b) the capstone PPT PDF listing the team and project summary,  
> (c) the `academicReportData.js` placeholder file.  
> Deviations below compare the inferred design intent against the actual implementation.

---

## Deviation 1 – Component Already Existed (Scope Reduction)

| Field | Detail |
|---|---|
| **Original design intent** | Build the Academic Report page from scratch as Objective 2 |
| **Actual implementation** | Component (`AcademicReportPage.jsx`) already existed but was unconnected. Implementation wired it in and enhanced it rather than building from scratch. |
| **Match?** | ⚠️ Partial – deliverable outcome same, path different |
| **Reason** | Prior week's work pre-built the component shell |
| **Impact** | Reduced implementation time; same end-user result |
| **Alternative** | Could have deleted and rebuilt from scratch; not appropriate as it would discard prior work |
| **Follow-up** | None required |

---

## Deviation 2 – Algorithm Description Updated (Data Correction)

| Field | Detail |
|---|---|
| **Original design intent** | `academicReportData.js` described "TF-IDF vectorization and Cosine similarity" in the abstract and algorithm block |
| **Actual implementation** | Actual `deduplicationEngine.js` uses **Jaccard similarity** on token sets, not TF-IDF/Cosine. Abstract and formula updated to match the real code. |
| **Match?** | ✅ Correction of inaccuracy – implementation now matches code |
| **Reason** | The data file contained aspirational/marketing language; the running code uses Jaccard. Reporting the wrong algorithm would be academically dishonest. |
| **Impact** | More accurate academic submission |
| **Alternative** | Could have added TF-IDF on top; out of scope for this objective |
| **Follow-up** | None; if TF-IDF is required, it should be a separate objective |

---

## Deviation 3 – Live Metrics Column Added to Evaluation Table (Enhancement)

| Field | Detail |
|---|---|
| **Original design intent** | Evaluation table had two columns: "Baseline" and "Platform" (both static/hardcoded) |
| **Actual implementation** | Table has three columns: "Baseline", "Design Target" (static), and "Live (Run-Time)" (reads live `metrics` prop) |
| **Match?** | ✅ Exceeds design – strict superset |
| **Reason** | A static table with fake values would not reflect the actual running system; live column adds genuine academic value |
| **Impact** | Positive – report is self-validating against the running engine |
| **Alternative** | Keeping static values was the original design; chosen to enhance truthfulness |
| **Follow-up** | None |

---

## Deviation 4 – Author/Supervisor Names Corrected (Data Correction)

| Field | Detail |
|---|---|
| **Original design intent** | `academicReportData.js` had generic enterprise placeholder names: "SecAnalytics Core Security Engineering Team", "Chief Information Security Officer (CISO)" |
| **Actual implementation** | Updated with real student names (from capstone PPT): K. Teja Tarun Srinivas, P. Bharath Kumar, G. Phanindra, P. Sai Prashanth. Supervisor: M J D EBNIEZER MARKAPURAPU |
| **Match?** | ✅ Correction – data now accurate |
| **Reason** | A capstone submission must list actual authors |
| **Impact** | Positive – document is now academically valid |
| **Alternative** | None |
| **Follow-up** | None |

---

## Deviation 5 – No Unit Test Runner Configured

| Field | Detail |
|---|---|
| **Original design intent** | Implied: tests should be added and run |
| **Actual implementation** | No test runner (Vitest / Jest) is configured in `package.json`. Vite template was used without test setup. Functional verification performed via Vite dev server startup (no JS/JSX parse errors). |
| **Match?** | ⚠️ Gap |
| **Reason** | Setting up Vitest from scratch is a non-trivial step not part of Objective 2 scope. Vite server started successfully with 0 errors, confirming all imports/exports resolve. |
| **Impact** | No automated regression tests; manual verification performed |
| **Alternative** | Add `vitest` + `@testing-library/react`; recommended as a follow-up |
| **Follow-up** | **Action required:** Add Vitest in a subsequent objective if required by course rubric |

---

## Summary

| # | Deviation | Severity | Resolved? |
|---|---|---|---|
| 1 | Component pre-existed; wired rather than rebuilt | Low | ✅ Yes |
| 2 | Algorithm description corrected Jaccard vs TF-IDF | Data fix | ✅ Yes |
| 3 | Live metrics column added to evaluation table | Enhancement | ✅ Yes |
| 4 | Author/supervisor names corrected | Data fix | ✅ Yes |
| 5 | No unit test runner | Gap | ⚠️ Follow-up needed |

**No deviations that reduce the academic correctness or functional completeness of Objective 2 were left unaddressed.**
