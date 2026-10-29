import React from "react";
import {
  ShieldCheck,
  Zap,
  Cpu,
  Layers,
  ArrowRight,
  TrendingDown,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
  Bot,
  Terminal,
  Building2
} from "lucide-react";

export default function OverviewPage({ setActiveTab, metrics }) {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-cyan-950/40 to-slate-950 p-6 md:p-10 border border-cyan-500/30 glow-cyan">
        <div className="absolute -right-12 -bottom-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <ShieldCheck className="w-64 h-64 text-cyan-400" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Building2 className="w-3.5 h-3.5" />
            ENTERPRISE SECURITY OPERATIONS PLATFORM
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight">
            AI-powered Security Analytics Platform with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Intelligent Alert Deduplication
            </span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Eliminating SOC alert fatigue through real-time TF-IDF vectorization, Cosine similarity clustering, and LLM-driven incident correlation. Built for high-volume enterprise security operations.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-mono">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400">Noise Reduction</div>
              <div className="text-2xl font-bold text-emerald-400">{metrics.noiseReductionRatio}%</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400">Analyst Hours Saved</div>
              <div className="text-2xl font-bold text-cyan-400">~{metrics.hoursSaved} hrs</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400">Compression Ratio</div>
              <div className="text-2xl font-bold text-amber-400">{metrics.compressionRatio}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-xs text-slate-400">Critical Alert Loss</div>
              <div className="text-2xl font-bold text-emerald-400">0.0%</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm transition-all shadow-lg glow-cyan"
            >
              Launch SOC Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab("deduplication")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm border border-slate-700 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              Tune Clustering Thresholds
            </button>
          </div>
        </div>
      </div>

      {/* Operational Brief */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 glass-panel p-6 rounded-2xl space-y-5 border-l-4 border-l-emerald-500">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-lg">Operational posture</h3>
                <p className="text-xs text-emerald-300">Deduplication engine is protecting analyst attention</p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 rounded">HEALTHY</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400 mb-1">Current workload</div>
              <div className="text-xl font-bold text-slate-100">{metrics.totalRawCount} <span className="text-xs font-normal text-slate-500">raw events</span></div>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400 mb-1">Analyst queue</div>
              <div className="text-xl font-bold text-rose-300">{metrics.deduplicatedCount} <span className="text-xs font-normal text-slate-500">incidents</span></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            No critical alerts were lost during clustering and correlation.
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-4 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/30">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-lg">Recommended next steps</h3>
              <p className="text-xs text-amber-200/80">Prioritized for the current queue</p>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <button onClick={() => setActiveTab("ai-triage")} className="w-full flex items-center gap-3 text-left p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 transition-colors">
              <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-200">Review the highest-severity incident with AI Copilot</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 ml-auto" />
            </button>
            <button onClick={() => setActiveTab("deduplication")} className="w-full flex items-center gap-3 text-left p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-amber-500/50 transition-colors">
              <SlidersHorizontal className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="text-slate-200">Validate clustering sensitivity before peak ingest</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 ml-auto" />
            </button>
          </div>
        </div>
      </div>

      {/* Architecture Pipeline Visualizer */}
      <div className="glass-panel p-6 rounded-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-100 text-lg flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              4-Stage AI Ingestion & Deduplication Pipeline
            </h3>
            <p className="text-xs text-slate-400">System workflow from raw log ingestion to automated response</p>
          </div>
          <span className="text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded-lg">
            Sub-second Latency
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* Stage 1 */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2 relative">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
              <span>STAGE 01</span>
              <Terminal className="w-4 h-4" />
            </div>
            <h4 className="font-semibold text-slate-200 text-sm">Multi-Source Ingestion</h4>
            <p className="text-xs text-slate-400">
              Parses CloudTrail, Linux Syslog, CrowdStrike EDR, and Suricata NIDS log streams.
            </p>
          </div>

          {/* Stage 2 */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2 relative">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
              <span>STAGE 02</span>
              <Layers className="w-4 h-4" />
            </div>
            <h4 className="font-semibold text-slate-200 text-sm">NLP Tokenization</h4>
            <p className="text-xs text-slate-400">
              Extracts payload N-grams, IP signatures, host identifiers, and temporal metadata.
            </p>
          </div>

          {/* Stage 3 */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-500/40 space-y-2 relative glow-cyan">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
              <span>STAGE 03</span>
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <h4 className="font-semibold text-cyan-300 text-sm">Graph Similarity Cluster</h4>
            <p className="text-xs text-slate-400">
              Computes Cosine Similarity scores and groups matching logs within sliding time windows.
            </p>
          </div>

          {/* Stage 4 */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2 relative">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
              <span>STAGE 04</span>
              <Bot className="w-4 h-4" />
            </div>
            <h4 className="font-semibold text-slate-200 text-sm">AI Copilot & Playbook</h4>
            <p className="text-xs text-slate-400">
              Generates MITRE ATT&CK mapping, root cause analysis, and executable SOAR scripts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
