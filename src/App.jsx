import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import OverviewPage from "./components/OverviewPage";
import DashboardPage from "./components/DashboardPage";
import DeduplicationPage from "./components/DeduplicationPage";
import AITriagePage from "./components/AITriagePage";
import LiveLogsPage from "./components/LiveLogsPage";
import ThreatIntelPage from "./components/ThreatIntelPage";
import AcademicReportPage from "./components/AcademicReportPage"; // Objective 2

import { INITIAL_RAW_ALERTS, PRESET_ATTACK_SCENARIOS } from "./data/initialAlerts";
import { runDeduplicationEngine } from "./data/deduplicationEngine";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [rawAlerts, setRawAlerts] = useState(INITIAL_RAW_ALERTS);

  // Clustering engine parameters
  const [similarityThreshold, setSimilarityThreshold] = useState(0.65);
  const [timeWindowMinutes, setTimeWindowMinutes] = useState(15);

  // Real-time engine output
  const [clusters, setClusters] = useState([]);
  const [metrics, setMetrics] = useState({
    totalRawCount: 0,
    deduplicatedCount: 0,
    noiseReductionRatio: 0,
    hoursSaved: 0,
    compressionRatio: "0:1"
  });

  const [selectedCluster, setSelectedCluster] = useState(null);
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);

  // Re-run deduplication engine whenever rawAlerts or parameters change
  useEffect(() => {
    const result = runDeduplicationEngine(rawAlerts, similarityThreshold, timeWindowMinutes);
    setClusters(result.clusters);
    setMetrics(result.metrics);

    // Keep selected cluster valid
    if (result.clusters.length > 0) {
      if (!selectedCluster || !result.clusters.find((c) => c.id === selectedCluster.id)) {
        setSelectedCluster(result.clusters[0]);
      }
    }
  }, [rawAlerts, similarityThreshold, timeWindowMinutes]);

  // Live streaming simulator ticker (adds 1 raw log every 4 seconds if streaming is active)
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      const randomId = Math.floor(Math.random() * 900) + 100;
      const attackTypes = [
        {
          sys: "Linux Syslog (sshd)",
          ip: "185.220.101.45",
          sig: "Failed SSH authentication attempt for user admin",
          cat: "Authentication Failure",
          sev: "HIGH"
        },
        {
          sys: "AWS CloudTrail",
          ip: "198.51.100.89",
          sig: "GetObject call on S3 Bucket prod-customer-vault",
          cat: "Data Exfiltration",
          sev: "CRITICAL"
        },
        {
          sys: "CrowdStrike Falcon",
          ip: "10.0.12.88",
          sig: "Suspicious PowerShell Encoded Execution",
          cat: "Execution / EDR",
          sev: "CRITICAL"
        }
      ];

      const chosen = attackTypes[Math.floor(Math.random() * attackTypes.length)];

      const newLog = {
        id: `RAW-TICK-${randomId}`,
        timestamp: new Date().toISOString(),
        sourceSystem: chosen.sys,
        host: "prod-server-01.local",
        sourceIp: chosen.ip,
        targetIp: "10.0.4.112",
        signature: chosen.sig,
        rawPayload: `Streaming syslog payload event [ID: ${randomId}] from ${chosen.ip} - ${chosen.sig}`,
        severity: chosen.sev,
        category: chosen.cat,
        mitreTactic: "Credential Access",
        mitreTechnique: "T1110 - Brute Force"
      };

      setRawAlerts((prev) => [newLog, ...prev]);
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Trigger attack scenario handler
  const triggerScenario = (scenarioKey) => {
    const scenario = PRESET_ATTACK_SCENARIOS[scenarioKey];
    if (!scenario) return;

    const injectedLogs = Array.from({ length: scenario.count }, (_, i) => ({
      id: `RAW-SCEN-${Date.now()}-${i}`,
      timestamp: new Date().toISOString(),
      sourceSystem: scenario.system,
      host: "injected-target-node",
      sourceIp: scenario.sourceIp,
      targetIp: "10.0.4.112",
      signature: `${scenario.signature} (Burst #${i + 1})`,
      rawPayload: `SYNTHETIC SCENARIO BURST LOG #${i + 1}: ${scenario.signature}`,
      severity: scenario.severity,
      category: scenario.category,
      mitreTactic: "Execution",
      mitreTechnique: "T1059 - Automated Execution"
    }));

    setRawAlerts((prev) => [...injectedLogs, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        metrics={metrics}
        isLiveStreaming={isLiveStreaming}
        toggleLiveStreaming={() => setIsLiveStreaming(!isLiveStreaming)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6">
        {activeTab === "overview" && (
          <OverviewPage setActiveTab={setActiveTab} metrics={metrics} />
        )}
        {activeTab === "dashboard" && (
          <DashboardPage
            clusters={clusters}
            metrics={metrics}
            triggerScenario={triggerScenario}
            setActiveTab={setActiveTab}
            onSelectCluster={(cluster) => setSelectedCluster(cluster)}
          />
        )}
        {activeTab === "deduplication" && (
          <DeduplicationPage
            rawAlerts={rawAlerts}
            clusters={clusters}
            similarityThreshold={similarityThreshold}
            setSimilarityThreshold={setSimilarityThreshold}
            timeWindowMinutes={timeWindowMinutes}
            setTimeWindowMinutes={setTimeWindowMinutes}
            metrics={metrics}
          />
        )}
        {activeTab === "ai-triage" && (
          <AITriagePage selectedCluster={selectedCluster} clusters={clusters} />
        )}
        {activeTab === "live-logs" && (
          <LiveLogsPage
            rawAlerts={rawAlerts}
            isLiveStreaming={isLiveStreaming}
            toggleLiveStreaming={() => setIsLiveStreaming(!isLiveStreaming)}
            triggerScenario={triggerScenario}
          />
        )}
        {activeTab === "threat-intel" && <ThreatIntelPage />}
        {/* Objective 2: Academic Report Page */}
        {activeTab === "academic-report" && (
          <AcademicReportPage metrics={metrics} />
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-[#070a12] py-4 text-center text-xs font-mono text-slate-500">
        AI-Powered Security Analytics Platform with Intelligent Alert Deduplication • SecAnalytics Enterprise Edition v2.4
      </footer>
    </div>
  );
}
