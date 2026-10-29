// Synthetic high-volume cybersecurity raw log feed representing real-world SOC alerts

export const INITIAL_RAW_ALERTS = [
  // Cluster 1: SSH Brute Force Attack targeting Prod Auth Server (15 alerts)
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `RAW-10${i + 1}`,
    timestamp: new Date(Date.now() - (15 - i) * 45 * 1000).toISOString(),
    sourceSystem: "Linux Syslog (sshd)",
    host: "ip-10-0-4-112.ec2.internal",
    sourceIp: "185.220.101.45",
    targetIp: "10.0.4.112",
    signature: "Failed SSH password for root from 185.220.101.45 port 49152",
    rawPayload: `Aug 24 09:${40 + Math.floor(i / 3)}:${(10 + (i * 3)) % 60} auth-server sshd[${29000 + i}]: Failed password for invalid user admin_${i} from 185.220.101.45 port ${49150 + i} ssh2`,
    severity: "HIGH",
    category: "Authentication Failure",
    mitreTactic: "Credential Access",
    mitreTechnique: "T1110.001 - Brute Force",
    clusterId: "CLUSTER-SSH-BRUTEFORCE"
  })),

  // Cluster 2: AWS S3 Bucket Suspicious Bulk Download / Exfiltration (12 alerts)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `RAW-20${i + 1}`,
    timestamp: new Date(Date.now() - (12 - i) * 60 * 1000).toISOString(),
    sourceSystem: "AWS CloudTrail",
    host: "aws-s3-prod-customer-vault",
    sourceIp: "198.51.100.89",
    targetIp: "52.92.16.14",
    signature: "GetObject APICall Spike on Sensitive S3 Bucket",
    rawPayload: `{"eventVersion":"1.08","userIdentity":{"type":"IAMUser","arn":"arn:aws:iam::123456789012:user/contractor_temp"},"eventTime":"2026-08-24T09:${35 + i}:00Z","eventName":"GetObject","requestParameters":{"bucketName":"prod-customer-pii-vault","key":"financial_export_part_${i}.csv"}}`,
    severity: "CRITICAL",
    category: "Data Exfiltration",
    mitreTactic: "Exfiltration",
    mitreTechnique: "T1567.002 - Exfiltration to Cloud Storage",
    clusterId: "CLUSTER-S3-EXFIL"
  })),

  // Cluster 3: CrowdStrike EDR PowerShell Encoded Execution / Privilege Escalation (8 alerts)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `RAW-30${i + 1}`,
    timestamp: new Date(Date.now() - (8 - i) * 90 * 1000).toISOString(),
    sourceSystem: "CrowdStrike Falcon EDR",
    host: "FIN-WS-094.corp.local",
    sourceIp: "10.0.12.88",
    targetIp: "10.0.12.88",
    signature: "Suspicious Encoded PowerShell Execution with PrivEsc Token",
    rawPayload: `Process creation: powershell.exe -e JABjAD0ATgBlAHcALQBPAGIAagBlAGN... spawned by winword.exe (PID 4912) on FIN-WS-094`,
    severity: "CRITICAL",
    category: "Execution / Privilege Escalation",
    mitreTactic: "Privilege Escalation",
    mitreTechnique: "T1059.001 - PowerShell",
    clusterId: "CLUSTER-POWERSHELL-PRIV"
  })),

  // Cluster 4: Distributed Password Spray Attack across Azure AD (20 alerts)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `RAW-40${i + 1}`,
    timestamp: new Date(Date.now() - (20 - i) * 30 * 1000).toISOString(),
    sourceSystem: "Azure AD Identity Protection",
    host: "login.microsoftonline.com",
    sourceIp: `45.83.67.${10 + (i % 5)}`,
    targetIp: "azure-ad-tenant",
    signature: "Anomalous Failed Login - Password Spray Detected",
    rawPayload: `User Login Failed: user_${i}@institution.edu - Reason: Invalid Password from IP 45.83.67.${10 + (i % 5)} (Tor Exit Node)`,
    severity: "MEDIUM",
    category: "Credential Access",
    mitreTactic: "Credential Access",
    mitreTechnique: "T1110.003 - Password Spraying",
    clusterId: "CLUSTER-AZURE-SPRAY"
  })),

  // Cluster 5: Suricata NIDS SQL Injection Probe (10 alerts)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `RAW-50${i + 1}`,
    timestamp: new Date(Date.now() - (10 - i) * 120 * 1000).toISOString(),
    sourceSystem: "Suricata NIDS",
    host: "web-app-gateway-01",
    sourceIp: "103.251.170.21",
    targetIp: "172.16.0.45",
    signature: "ET WEB_SERVER SQL Injection Attempt in HTTP GET URI",
    rawPayload: `GET /api/v1/users?id=1%27%20OR%201%3D1-- HTTP/1.1 User-Agent: sqlmap/1.6.2#stable`,
    severity: "HIGH",
    category: "Web Attack",
    mitreTactic: "Initial Access",
    mitreTechnique: "T1190 - Exploit Public-Facing Application",
    clusterId: "CLUSTER-SQLI-PROBE"
  }))
];

export const PRESET_ATTACK_SCENARIOS = {
  SSH_BRUTE: {
    name: "SSH Brute Force Storm",
    description: "Simulates 30 rapid failed SSH authentication events from a malicious IP range.",
    count: 30,
    category: "Authentication Failure",
    severity: "HIGH",
    sourceIp: "185.220.101.45",
    signature: "Failed SSH password for root from 185.220.101.45",
    system: "Linux Syslog (sshd)"
  },
  RANSOMWARE: {
    name: "Ransomware File Encryption Burst",
    description: "Simulates EDR detection of mass file modification with .locked extension.",
    count: 25,
    category: "Impact / Encryption",
    severity: "CRITICAL",
    sourceIp: "10.0.12.88",
    signature: "Mass file rename and entropy spike detected by Falcon EDR",
    system: "CrowdStrike Falcon EDR"
  },
  CLOUD_EXFIL: {
    name: "Cloud Storage Mass Data Exfiltration",
    description: "Simulates AWS CloudTrail GetObject API spam on restricted PII buckets.",
    count: 40,
    category: "Data Exfiltration",
    severity: "CRITICAL",
    sourceIp: "198.51.100.89",
    signature: "Bulk S3 GetObject execution from unverified IP location",
    system: "AWS CloudTrail"
  }
};
