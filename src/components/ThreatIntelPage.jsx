import React, { useState } from "react";
import { Globe, Search, ShieldAlert, AlertTriangle, ExternalLink, CheckCircle } from "lucide-react";
import { THREAT_INTEL_FEED } from "../data/threatIntelData";

export default function ThreatIntelPage() {
  const [searchIp, setSearchIp] = useState("");
  const [selectedThreat, setSelectedThreat] = useState(THREAT_INTEL_FEED[0]);

  const filteredThreats = THREAT_INTEL_FEED.filter(
    (t) =>
      !searchIp ||
      t.ip.includes(searchIp) ||
      t.country.toLowerCase().includes(searchIp.toLowerCase()) ||
      t.associatedAttacks.some((a) => a.toLowerCase().includes(searchIp.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            Global Threat Intelligence & IOC Correlation Center
          </h2>
          <p className="text-xs text-slate-400">
            Real-time reputation scoring, TOR exit node detection, and CVE vulnerability references
          </p>
        </div>
      </div>

      {/* IP Lookup Search Bar */}
      <div className="glass-panel p-4 rounded-xl flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Lookup IP Address, Malicious Domain, or Attack Vector..."
          value={searchIp}
          onChange={(e) => setSearchIp(e.target.value)}
          className="w-full bg-slate-900 text-xs font-mono text-slate-200 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Grid: Global Vector Map Simulation + Threat Feed */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Threat Feed List (7 cols) */}
        <div className="lg:col-span-7 glass-panel p-5 rounded-2xl space-y-4">
          <h3 className="font-bold text-slate-100 text-sm flex items-center justify-between">
            <span>Flagged Indicator of Compromise (IOC) Database</span>
            <span className="text-xs font-mono text-slate-400">
              {filteredThreats.length} Indicators
            </span>
          </h3>

          <div className="space-y-3">
            {filteredThreats.map((threat) => {
              const isSelected = selectedThreat?.ip === threat.ip;
              return (
                <div
                  key={threat.ip}
                  onClick={() => setSelectedThreat(threat)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "bg-slate-800/90 border-cyan-500 shadow-md glow-cyan"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-cyan-300 text-sm">{threat.ip}</span>
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40">
                      Score: {threat.reputationScore}/100 ({threat.verdict})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 font-sans">
                    <span>Country: {threat.country}</span>
                    <span>ISP: {threat.isp}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {threat.associatedAttacks.map((attack, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono"
                      >
                        {attack}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Threat Details & Vector Analysis (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {selectedThreat ? (
            <div className="glass-panel p-5 rounded-2xl space-y-4 border-l-4 border-l-rose-500">
              <div>
                <span className="text-xs font-mono text-rose-400">THREAT INTELLIGENCE DOSSIER</span>
                <h3 className="text-xl font-bold font-mono text-cyan-300">{selectedThreat.ip}</h3>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Threat Verdict</span>
                  <span className="font-bold text-rose-400">{selectedThreat.verdict}</span>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">Location / Proxy</span>
                  <span className="text-slate-200">{selectedThreat.country}</span>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">ISP / AS Network</span>
                  <span className="text-slate-200">{selectedThreat.isp}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-200 text-xs font-mono">
                  CVE Vulnerability References
                </h4>
                {selectedThreat.cveReferences.map((cve, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs font-mono text-amber-300 flex items-center justify-between"
                  >
                    <span>{cve}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-panel p-8 text-center text-slate-400 rounded-2xl">
              Select a threat IP to inspect dossier
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
