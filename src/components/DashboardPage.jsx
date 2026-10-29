import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from "recharts";
import {
  ShieldAlert,
  Zap,
  TrendingDown,
  Layers,
  AlertTriangle,
  Play,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Filter
} from "lucide-react";

export default function DashboardPage({
  clusters,
  metrics,
  triggerScenario,
  setActiveTab,
  onSelectCluster
}) {
  const [severityFilter, setSeverityFilter] = useState("ALL");

  // Chart Data: Ingestion vs Deduplication Stream
  const timeSeriesData = [
    { time: "09:00", raw: 180, deduplicated: 8 },
    { time: "09:10", raw: 240, deduplicated: 11 },
    { time: "09:20", raw: 310, deduplicated: 14 },
    { time: "09:30", raw: 490, deduplicated: 19 },
    { time: "09:40", raw: 680, deduplicated: 24 },
    { time: "09:50", raw: metrics.totalRawCount, deduplicated: metrics.deduplicatedCount }
  ];

  // Chart Data: Category Distribution
  const categoryData = [
    { name: "Authentication", value: 35, color: "#f59e0b" },
    { name: "Cloud Exfiltration", value: 25, color: "#ef4444" },
    { name: "Execution / EDR", value: 20, color: "#8b5cf6" },
    { name: "Web Attack", value: 20, color: "#06b6d4" }
  ];

  const filteredClusters = clusters.filter(
    (c) => severityFilter === "ALL" || c.severity === severityFilter
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Scenario Triggers */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-panel p-4 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            SOC Real-Time Security Operations Command Center
          </h2>
          <p className="text-xs text-slate-400">
            Monitoring raw log ingest streams, deduplicated security incidents, and threat severity levels
          </p>
        </div>

        {/* Live Attack Scenario Injectors */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">Simulate Live Attack:</span>
          <button
            onClick={() => triggerScenario("SSH_BRUTE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            SSH Brute Force (+30)
          </button>
          <button
            onClick={() => triggerScenario("RANSOMWARE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Ransomware Burst (+25)
          </button>
          <button
            onClick={() => triggerScenario("CLOUD_EXFIL")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Cloud Exfil (+40)
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1 */}
        <div className="glass-panel p-4 rounded-xl space-y-1">
          <div className="text-xs text-slate-400 font-mono">TOTAL RAW INGEST</div>
          <div className="text-2xl font-extrabold text-slate-100">{metrics.totalRawCount}</div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <span className="text-cyan-400">↑ 100%</span> raw SIEM logs
          </div>
        </div>

        {/* KPI 2 */}
        <div className="glass-panel p-4 rounded-xl space-y-1 border-l-4 border-l-rose-500">
          <div className="text-xs text-slate-400 font-mono">DEDUPLICATED INCIDENTS</div>
          <div className="text-2xl font-extrabold text-rose-400">{metrics.deduplicatedCount}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            Actionable cluster count
          </div>
        </div>

        {/* KPI 3 */}
        <div className="glass-panel p-4 rounded-xl space-y-1 border-l-4 border-l-emerald-500 glow-emerald">
          <div className="text-xs text-slate-400 font-mono">NOISE REDUCTION</div>
          <div className="text-2xl font-extrabold text-emerald-400">{metrics.noiseReductionRatio}%</div>
          <div className="text-[11px] text-slate-400">Alert suppression rate</div>
        </div>

        {/* KPI 4 */}
        <div className="glass-panel p-4 rounded-xl space-y-1 border-l-4 border-l-amber-500">
          <div className="text-xs text-slate-400 font-mono">ANALYST HOURS SAVED</div>
          <div className="text-2xl font-extrabold text-amber-400">~{metrics.hoursSaved} hrs</div>
          <div className="text-[11px] text-slate-400">Triage efficiency gain</div>
        </div>

        {/* KPI 5 */}
        <div className="glass-panel p-4 rounded-xl space-y-1 col-span-2 lg:col-span-1">
          <div className="text-xs text-slate-400 font-mono">COMPRESSION RATIO</div>
          <div className="text-2xl font-extrabold text-cyan-400">{metrics.compressionRatio}</div>
          <div className="text-[11px] text-slate-400">Raw logs to 1 incident</div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart 1: Raw vs Deduplicated Trend */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                Alert Volume: Ingestion vs. Deduplicated Cluster Stream
              </h3>
              <p className="text-xs text-slate-400">
                Demonstrating noise reduction effect in real-time
              </p>
            </div>
            <span className="text-xs font-mono bg-cyan-500/10 text-cyan-300 px-2 py-1 rounded border border-cyan-500/30">
              Live Feed
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="colorRaw" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorDedup" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="raw"
                  name="Raw Log Stream"
                  stroke="#38bdf8"
                  fillOpacity={1}
                  fill="url(#colorRaw)"
                />
                <Area
                  type="monotone"
                  dataKey="deduplicated"
                  name="Deduplicated Incidents"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorDedup)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Threat Vector Distribution */}
        <div className="glass-panel p-5 rounded-2xl space-y-4">
          <h3 className="font-bold text-slate-100 text-sm sm:text-base">Threat Category Distribution</h3>
          <p className="text-xs text-slate-400">Breakdown of clustered incidents by vector</p>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deduplicated Incident Queue Table */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              Active Deduplicated Incidents Queue ({clusters.length})
            </h3>
            <p className="text-xs text-slate-400">
              Clustered by similarity metrics and temporal window correlation
            </p>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-900 text-xs font-mono text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
            </select>
          </div>
        </div>

        {/* Incidents Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-900/90 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
              <tr>
                <th className="p-3">Incident ID</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Incident Cluster Title</th>
                <th className="p-3">Raw Logs Grouped</th>
                <th className="p-3">Source IP / Host</th>
                <th className="p-3">MITRE Technique</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-950/40">
              {filteredClusters.map((cluster) => {
                const isCritical = cluster.severity === "CRITICAL";
                const isHigh = cluster.severity === "HIGH";

                return (
                  <tr
                    key={cluster.id}
                    className="hover:bg-slate-800/50 transition-colors group cursor-pointer"
                    onClick={() => {
                      onSelectCluster(cluster);
                      setActiveTab("ai-triage");
                    }}
                  >
                    <td className="p-3 font-mono font-bold text-cyan-400">{cluster.id}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                          isCritical
                            ? "bg-rose-500/20 text-rose-300 border-rose-500/40 glow-rose"
                            : isHigh
                            ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                            : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                        }`}
                      >
                        {cluster.severity}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-slate-200 group-hover:text-cyan-300">
                      {cluster.title}
                    </td>
                    <td className="p-3 font-mono text-slate-300">
                      <span className="px-2 py-0.5 bg-slate-800 rounded text-cyan-300 border border-slate-700">
                        {cluster.count} raw logs
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-400">
                      {cluster.primarySourceIp} ({cluster.targetHost})
                    </td>
                    <td className="p-3 font-mono text-xs text-indigo-300">
                      {cluster.mitreTechnique}
                    </td>
                    <td className="p-3 text-right">
                      <button className="flex items-center gap-1 ml-auto text-xs text-cyan-400 hover:text-cyan-300 font-mono">
                        Investigate AI
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
