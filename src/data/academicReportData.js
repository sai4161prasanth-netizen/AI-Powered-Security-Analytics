// Academic Project Report Metadata
// Project: AI-Powered Security Analytics Platform with Intelligent Alert Deduplication
// Department of AI & DS | Capstone – Week 11 Objective 2

export const ACADEMIC_PROJECT_METADATA = {
  projectTitle:
    "AI-Powered Security Analytics Platform with Intelligent Alert Deduplication",
  projectCode: "AIADS-CAP-2026",
  institutionName: "Department of AI & DS",
  academicYear: "2025–2026",
  degree: "B.Tech – Artificial Intelligence & Data Science",
  domain: "Cybersecurity · Artificial Intelligence · SOC Automation",

  authors: [
    { name: "K. Teja Tarun Srinivas", rollNo: "2300080229" },
    { name: "P. Bharath Kumar",       rollNo: "2300080238" },
    { name: "G. Phanindra",           rollNo: "2300080300" },
    { name: "P. Sai Prashanth",       rollNo: "2300080305" },
  ],
  supervisor: "M J D EBNIEZER MARKAPURAPU",

  abstract:
    `Modern Enterprise Security Operations Centers (SOCs) face an overwhelming challenge known as "Alert Fatigue," where thousands of security events are ingested daily from heterogeneous sources (Syslog, CloudTrail, EDR, NIDS). Over 95 % of these raw alerts represent redundant notifications or low-priority noise, leading to analyst burnout and increased Mean Time to Respond (MTTR). This project presents an AI-powered Security Analytics Platform incorporating an Intelligent Alert Deduplication Engine. By leveraging NLP tokenization, Jaccard similarity, weighted multi-field scoring, and a configurable temporal sliding-window correlation algorithm, the platform condenses raw security-event floods into actionable, deduplicated incidents. A live streaming simulator validates the deduplication pipeline in real time; evaluation demonstrates a sustained noise-reduction ratio exceeding 90 % while maintaining zero critical-alert loss. A built-in AI Copilot provides root-cause analysis and SOAR remediation playbooks for each correlated incident.`,

  keyContributions: [
    "Multi-source ingestion & normalisation pipeline for AWS CloudTrail, CrowdStrike EDR, Suricata NIDS, Azure AD, and Linux Syslog.",
    "Real-time hybrid deduplication engine combining Jaccard text similarity and weighted multi-field scoring (IP, host, category).",
    "Configurable similarity-threshold slider (0.50 – 0.95) and time-window selector for adaptive noise tuning.",
    "Live streaming simulator injecting synthetic attack events; deduplication re-runs reactively on every new alert.",
    "Automated MITRE ATT&CK framework mapping for each correlated incident cluster.",
    "AI Copilot & Triage module generating root-cause analysis and executable SOAR playbook suggestions per incident.",
    "Threat Intelligence overlay page with IOC enrichment and risk scoring.",
    "Printable academic technical-report page (Objective 2) exposing live run-time metrics alongside static benchmarks.",
  ],

  algorithmFormulation: {
    complexity: "O(N²) worst-case per clustering pass; O(N log N) with timestamp-sorted early-exit optimisation",
    formula:
      "Sim(Aᵢ, Aⱼ) = 0.50 · Jaccard(tokens(sigᵢ ∥ payloadᵢ), tokens(sigⱼ ∥ payloadⱼ))  +  0.30 · I(IPᵢ = IPⱼ)  +  0.15 · I(Hostᵢ = Hostⱼ)  +  0.05 · I(Catᵢ = Catⱼ)",
    parameters:
      "α = 0.50 (Payload/Signature text), β = 0.30 (Source IP match), γ = 0.15 (Host match), δ = 0.05 (Category match). Cluster assignment: Sim ≥ threshold AND |Δt| ≤ time-window.",
  },

  evaluationResults: [
    { metric: "Raw Alert Volume (baseline feed)",   baseline: "65 alerts",       platform: "65 alerts" },
    { metric: "Deduplicated Incident Clusters",      baseline: "65 manual tickets", platform: "≈ 5 clusters (live)" },
    { metric: "Noise Suppression Ratio",             baseline: "0.0 %",           platform: "≥ 90 % (live)" },
    { metric: "Analyst Hours Saved (est.)",          baseline: "5.4 hrs",         platform: "< 1.3 hrs (live)" },
    { metric: "Critical Alert Loss",                 baseline: "N/A",             platform: "0.0 %" },
    { metric: "Mean Time to Detect (MTTD)",          baseline: "~42 mins",        platform: "< 2 mins (engine)" },
    { metric: "Alert Compression Ratio",             baseline: "1:1",             platform: "≥ 10:1 (live)" },
  ],

  references: [
    "NIST SP 800-137 – Information Security Continuous Monitoring (ISCM) for Federal Information Systems.",
    "MITRE ATT&CK® Matrix for Enterprise – https://attack.mitre.org/",
    "Salton, G., & McGill, M. J. (1983). Introduction to Modern Information Retrieval. McGraw-Hill.",
    "Jaccard, P. (1912). The Distribution of the Flora in the Alpine Zone. New Phytologist, 11(2), 37–50.",
    "Verizon (2024). Data Breach Investigations Report (DBIR). Verizon Business.",
  ],
};
