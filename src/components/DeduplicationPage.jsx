import React, { useState } from "react";
import {
  SlidersHorizontal,
  Layers,
  ArrowRight,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  ChevronRight
} from "lucide-react";

export default function DeduplicationPage({
  rawAlerts,
  clusters,
  similarityThreshold,
  setSimilarityThreshold,
  timeWindowMinutes,
  setTimeWindowMinutes,
  metrics
}) {
  const [selectedClusterId, setSelectedClusterId] = useState(clusters[0]?.id || null);

  const selectedCluster = clusters.find((c) => c.id === selectedClusterId) || clusters[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-cyan-400" />
            Intelligent Alert Deduplication & Clustering Engine
          </h2>
          <p className="text-xs text-slate-400">
            Real-time TF-IDF Vectorization, N-Gram Cosine Distance, and Sliding Window Temporal Grouping
          </p>
        </div>

        {/* Realtime Metrics Summary */}
        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
            <span className="text-slate-400">Raw Logs: </span>
            <span className="font-bold text-slate-200">{metrics.totalRawCount}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/40">
            <span className="text-slate-400">Incidents: </span>
            <span className="font-bold text-cyan-300">{metrics.deduplicatedCount}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/40 glow-emerald">
            <span className="text-slate-400">Noise Cut: </span>
            <span className="font-bold text-emerald-400">{metrics.noiseReductionRatio}%</span>
          </div>
        </div>
      </div>

      {/* Interactive Threshold & Parameter Tuning Bar */}
      <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-cyan-500 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-slate-200 text-sm">Interactive Clustering Algorithm Controls</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Adjusting parameters instantly re-clusters raw alert logs
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Slider 1: Cosine Similarity Threshold */}
          <div className="space-y-2 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-300">Similarity Sensitivity Threshold</span>
              <span className="text-cyan-400 font-bold text-sm">
                {(similarityThreshold * 100).toFixed(0)}% Match
              </span>
            </div>
            <input
              type="range"
              min="0.40"
              max="0.95"
              step="0.05"
              value={similarityThreshold}
              onChange={(e) => setSimilarityThreshold(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>0.40 (Loose Grouping)</span>
              <span>0.95 (Exact Match Only)</span>
            </div>
          </div>

          {/* Slider 2: Time Correlation Window */}
          <div className="space-y-2 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-300">Time Correlation Window</span>
              <span className="text-cyan-400 font-bold text-sm">{timeWindowMinutes} Minutes</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={timeWindowMinutes}
              onChange={(e) => setTimeWindowMinutes(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>5 mins (Short Spikes)</span>
              <span>60 mins (Long Campaigns)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Side-by-Side Matrix Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Column: Deduplicated Incidents List (5 cols) */}
        <div className="lg:col-span-5 glass-panel p-4 rounded-2xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Clustered Incidents ({clusters.length})
            </h3>
            <span className="text-[11px] font-mono text-slate-400">Click to Inspect</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {clusters.map((cluster) => {
              const isSelected = cluster.id === selectedCluster?.id;
              return (
                <div
                  key={cluster.id}
                  onClick={() => setSelectedClusterId(cluster.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "bg-slate-800/90 border-cyan-500 shadow-md glow-cyan"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-cyan-400">{cluster.id}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {cluster.count} Raw Logs Grouped
                    </span>
                  </div>

                  <h4 className="font-semibold text-slate-200 text-xs leading-snug">
                    {cluster.title}
                  </h4>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>IP: {cluster.primarySourceIp}</span>
                    <span className="text-emerald-400">
                      Sim: {(cluster.averageSimilarity * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Cluster Explainability & Grouped Raw Logs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {selectedCluster ? (
            <>
              {/* Cluster Explainability Panel */}
              <div className="glass-panel p-5 rounded-2xl space-y-4 border-l-4 border-l-indigo-500">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-indigo-400">DEDUPLICATION EXPLAINABILITY</span>
                    <h3 className="text-lg font-bold text-slate-100">{selectedCluster.title}</h3>
                  </div>
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-xs font-bold rounded-lg">
                    {selectedCluster.severity}
                  </span>
                </div>

                {/* Explainability Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 text-[10px]">GROUPED ALERTS</div>
                    <div className="text-base font-bold text-cyan-300">{selectedCluster.count} events</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 text-[10px]">AVG SIMILARITY SCORE</div>
                    <div className="text-base font-bold text-emerald-400">
                      {(selectedCluster.averageSimilarity * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 text-[10px]">PRIMARY VECTOR</div>
                    <div className="text-base font-bold text-amber-300 truncate">
                      {selectedCluster.category}
                    </div>
                  </div>
                </div>

                {/* Why were these grouped explanation */}
                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1.5">
                  <div className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-cyan-400" />
                    Why were these {selectedCluster.count} logs clustered into 1 Incident?
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    The engine matched payload N-gram tokens matching signature{" "}
                    <code className="text-cyan-300 font-mono">"{selectedCluster.anchorAlert.signature}"</code>{" "}
                    with identical Source IP <code className="text-cyan-300 font-mono">{selectedCluster.primarySourceIp}</code> within the defined {timeWindowMinutes}-minute correlation window.
                  </p>
                </div>
              </div>

              {/* Grouped Raw Logs Feed */}
              <div className="glass-panel p-5 rounded-2xl space-y-3">
                <h4 className="font-bold text-slate-200 text-xs font-mono uppercase tracking-wider">
                  Raw Log Entries inside {selectedCluster.id} ({selectedCluster.alerts.length})
                </h4>

                <div className="space-y-2 max-h-[350px] overflow-y-auto font-mono text-xs pr-1">
                  {selectedCluster.alerts.map((log) => (
                    <div
                      key={log.id}
                      className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 space-y-1 hover:border-slate-700"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="text-cyan-400 font-bold">{log.id}</span>
                        <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <div className="text-slate-200 text-xs font-sans font-medium">
                        {log.signature}
                      </div>
                      <div className="text-[11px] text-slate-400 bg-slate-900 p-1.5 rounded border border-slate-800 break-all">
                        {log.rawPayload}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-panel p-12 text-center text-slate-400 rounded-2xl">
              Select an incident cluster to view explainability details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
