// Threat Intelligence & Global Attack Vectors Dataset

export const THREAT_INTEL_FEED = [
  {
    ip: "185.220.101.45",
    country: "Germany (Tor Exit)",
    reputationScore: 98, // 0-100 (100 = malicious)
    verdict: "MALICIOUS",
    associatedAttacks: ["SSH Brute Force", "Botnet C2 Node"],
    cveReferences: ["CVE-2023-48795 (Terrapin SSH)"],
    lastSeen: "10 mins ago",
    isp: "M247 Europe S.R.L."
  },
  {
    ip: "198.51.100.89",
    country: "United States (VPN)",
    reputationScore: 88,
    verdict: "HIGH RISK",
    associatedAttacks: ["AWS IAM Access Key Theft", "S3 Exfiltration"],
    cveReferences: ["CVE-2024-21626 (runc container escape)"],
    lastSeen: "25 mins ago",
    isp: "NordVPN Infrastructure"
  },
  {
    ip: "45.83.67.12",
    country: "Netherlands",
    reputationScore: 92,
    verdict: "MALICIOUS",
    associatedAttacks: ["Password Spray", "Credential Dumping"],
    cveReferences: ["CVE-2024-30078 (Windows Wi-Fi RCE)"],
    lastSeen: "1 hour ago",
    isp: "Flyservers S.A."
  },
  {
    ip: "103.251.170.21",
    country: "Singapore",
    reputationScore: 95,
    verdict: "MALICIOUS",
    associatedAttacks: ["Automated Scanner (sqlmap)", "Directory Traversal"],
    cveReferences: ["CVE-2023-34362 (MOVEit Transfer)"],
    lastSeen: "3 hours ago",
    isp: "DigitalOcean Cloud"
  }
];

export const MITRE_TACTICS_MATRIX = [
  {
    id: "TA0001",
    name: "Initial Access",
    count: 14,
    techniques: [
      { id: "T1190", name: "Exploit Public Application", status: "HIGH_CONFIDENCE" },
      { id: "T1078", name: "Valid Accounts", status: "SUSPICIOUS" }
    ]
  },
  {
    id: "TA0002",
    name: "Execution",
    count: 8,
    techniques: [
      { id: "T1059.001", name: "PowerShell Encoded Command", status: "CRITICAL" },
      { id: "T1059.004", name: "Unix Shell", status: "HIGH_CONFIDENCE" }
    ]
  },
  {
    id: "TA0004",
    name: "Privilege Escalation",
    count: 8,
    techniques: [
      { id: "T1548", name: "Abuse Elevation Control", status: "CRITICAL" }
    ]
  },
  {
    id: "TA0006",
    name: "Credential Access",
    count: 35,
    techniques: [
      { id: "T1110.001", name: "SSH Brute Force", status: "CRITICAL" },
      { id: "T1110.003", name: "Password Spraying", status: "HIGH_CONFIDENCE" }
    ]
  },
  {
    id: "TA0010",
    name: "Exfiltration",
    count: 12,
    techniques: [
      { id: "T1567.002", name: "Exfiltration to Cloud Storage", status: "CRITICAL" }
    ]
  }
];
