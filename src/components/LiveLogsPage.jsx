import React, { useState } from "react";
import { Terminal, Play, Pause, RefreshCw, Filter, ShieldAlert } from "lucide-react";

export default function LiveLogsPage({
  rawAlerts,
  isLiveStreaming,
  toggleLiveStreaming,
  triggerScenario
}) {
  const [logFilter, setLogFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLogs = rawAlerts.filter((log) => {
    const matchesFilter = logFilter === "ALL" || log.severity === logFilter;
    const matchesSearch =
      !searchTerm ||
      log.rawPayload.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.sourceIp.includes(searchTerm) ||
      log.signature.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Banner & Controls */}
      <div className="glass-panel p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" />
            Live Security Event Ingestion Stream Terminal
          </h2>
          <p className="text-xs text-slate-400">
            Real-time multi-source syslog, AWS CloudTrail, Suricata NIDS, and EDR log consumer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={toggleLiveStreaming}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
              isLiveStreaming
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 glow-emerald"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            {isLiveStreaming ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isLiveStreaming ? "STREAMING LIVE" : "PAUSED"}
          </button>

          <button
            onClick={() => triggerScenario("SSH_BRUTE")}
            className="px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono transition-all"
          >
            Inject Attack Stream (+30)
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <input
            type="text"
            placeholder="Search raw payload, source IP, or signature..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 text-xs font-mono text-slate-200 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Severity:</span>
          {["ALL", "CRITICAL", "HIGH", "MEDIUM"].map((sev) => (
            <button
              key={sev}
              onClick={() => setLogFilter(sev)}
              className={`px-2.5 py-1 rounded transition-all ${
                logFilter === sev
                  ? "bg-cyan-500 text-slate-950 font-bold"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal View */}
      <div className="glass-panel p-4 rounded-2xl space-y-2 border border-slate-800">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            <span className="ml-2 text-slate-300">syslog-consumer.service - 1000 events/sec</span>
          </div>
          <span>Showing {filteredLogs.length} events</span>
        </div>

        <div className="space-y-1.5 max-h-[550px] overflow-y-auto font-mono text-xs pr-1">
          {filteredLogs.map((log) => {
            const isCritical = log.severity === "CRITICAL";
            const isHigh = log.severity === "HIGH";

            return (
              <div
                key={log.id}
                className="p-3 bg-slate-950/90 rounded-xl border border-slate-800/80 space-y-1 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">{log.id}</span>
                    <span className="text-slate-400">[{log.sourceSystem}]</span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                        isCritical
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                          : isHigh
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {log.severity}
                    </span>
                  </div>
                  <span className="text-slate-500">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>

                <div className="text-slate-200 text-xs font-semibold">{log.signature}</div>

                <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded border border-slate-800/80 break-all">
                  {log.rawPayload}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
