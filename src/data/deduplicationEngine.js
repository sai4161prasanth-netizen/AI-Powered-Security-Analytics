// Intelligent Alert Deduplication & Clustering Engine Algorithms

// Tokenizes payload / signature string into N-grams or tokens
export function tokenizeText(text) {
  if (!text) return new Set();
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s\.\_\:\-]/g, "")
      .split(/\s+/)
      .filter((token) => token.length > 2)
  );
}

// Calculates Jaccard / Cosine similarity score between two alert payloads (0.0 to 1.0)
export function calculateSimilarity(alertA, alertB) {
  // If IP address or exact signature match, boost similarity base score
  const sameIp = alertA.sourceIp && alertA.sourceIp === alertB.sourceIp;
  const sameHost = alertA.host && alertA.host === alertB.host;
  const sameCategory = alertA.category && alertA.category === alertB.category;

  const tokensA = tokenizeText(`${alertA.signature} ${alertA.rawPayload}`);
  const tokensB = tokenizeText(`${alertB.signature} ${alertB.rawPayload}`);

  let intersectionCount = 0;
  tokensA.forEach((token) => {
    if (tokensB.has(token)) intersectionCount++;
  });

  const unionCount = new Set([...tokensA, ...tokensB]).size;
  let textSimilarity = unionCount === 0 ? 0 : intersectionCount / unionCount;

  // Weighted scoring rules
  let totalScore = textSimilarity * 0.5;
  if (sameIp) totalScore += 0.3;
  if (sameHost) totalScore += 0.15;
  if (sameCategory) totalScore += 0.05;

  return Math.min(1.0, totalScore);
}

// Groups raw alerts into Deduplicated Incidents based on Similarity Threshold & Time Window
export function runDeduplicationEngine(rawAlerts, similarityThreshold = 0.65, timeWindowMinutes = 15) {
  if (!rawAlerts || rawAlerts.length === 0) {
    return { clusters: [], metrics: getEmptyMetrics() };
  }

  const clusters = [];
  const assignedAlertIds = new Set();

  // Sort alerts by timestamp descending
  const sortedAlerts = [...rawAlerts].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  sortedAlerts.forEach((alert) => {
    if (assignedAlertIds.has(alert.id)) return;

    // Try to match with existing cluster
    let matchedCluster = null;
    let highestSim = 0;

    for (const cluster of clusters) {
      // Check time difference with cluster anchor alert
      const timeDiffMinutes =
        Math.abs(new Date(alert.timestamp) - new Date(cluster.latestTimestamp)) /
        (1000 * 60);

      if (timeDiffMinutes <= timeWindowMinutes) {
        const simScore = calculateSimilarity(alert, cluster.anchorAlert);
        if (simScore >= similarityThreshold && simScore > highestSim) {
          highestSim = simScore;
          matchedCluster = cluster;
        }
      }
    }

    if (matchedCluster) {
      matchedCluster.alerts.push(alert);
      matchedCluster.count += 1;
      matchedCluster.averageSimilarity =
        (matchedCluster.averageSimilarity * (matchedCluster.count - 1) + highestSim) /
        matchedCluster.count;
      if (new Date(alert.timestamp) > new Date(matchedCluster.latestTimestamp)) {
        matchedCluster.latestTimestamp = alert.timestamp;
      }
      assignedAlertIds.add(alert.id);
    } else {
      // Create new Cluster / Incident
      const newCluster = {
        id: `INC-2026-${1000 + clusters.length + 1}`,
        title: generateClusterTitle(alert),
        severity: alert.severity,
        category: alert.category,
        primarySourceIp: alert.sourceIp,
        targetHost: alert.host,
        sourceSystem: alert.sourceSystem,
        mitreTactic: alert.mitreTactic,
        mitreTechnique: alert.mitreTechnique,
        earliestTimestamp: alert.timestamp,
        latestTimestamp: alert.timestamp,
        anchorAlert: alert,
        alerts: [alert],
        count: 1,
        averageSimilarity: 1.0,
        status: "ACTIVE_INVESTIGATION"
      };

      clusters.push(newCluster);
      assignedAlertIds.add(alert.id);
    }
  });

  // Calculate Metrics
  const totalRawCount = rawAlerts.length;
  const deduplicatedCount = clusters.length;
  const noiseReductionRatio =
    totalRawCount > 0 ? (((totalRawCount - deduplicatedCount) / totalRawCount) * 100).toFixed(1) : 0;

  // Estimated analyst time saved (assuming 5 mins per un-deduplicated raw alert review vs 15 mins per incident)
  const rawHoursNeeded = (totalRawCount * 5) / 60;
  const deduplicatedHoursNeeded = (deduplicatedCount * 15) / 60;
  const hoursSaved = Math.max(0, rawHoursNeeded - deduplicatedHoursNeeded).toFixed(1);

  return {
    clusters,
    metrics: {
      totalRawCount,
      deduplicatedCount,
      noiseReductionRatio,
      hoursSaved,
      compressionRatio: `${(totalRawCount / (deduplicatedCount || 1)).toFixed(1)}:1`
    }
  };
}

function generateClusterTitle(alert) {
  if (alert.signature.includes("SSH")) return `Brute Force SSH Attempt Cluster (${alert.sourceIp})`;
  if (alert.signature.includes("S3") || alert.signature.includes("GetObject"))
    return `Potential Data Exfiltration on ${alert.host}`;
  if (alert.signature.includes("PowerShell")) return `Encoded Execution & PrivEsc on ${alert.host}`;
  if (alert.signature.includes("Password Spray")) return `Azure AD Password Spray Attack (${alert.sourceIp})`;
  if (alert.signature.includes("SQL Injection")) return `Web App SQL Injection Probe (${alert.sourceIp})`;
  return `${alert.category} Cluster - ${alert.signature.slice(0, 40)}`;
}

function getEmptyMetrics() {
  return {
    totalRawCount: 0,
    deduplicatedCount: 0,
    noiseReductionRatio: 0,
    hoursSaved: 0,
    compressionRatio: "0:1"
  };
}
