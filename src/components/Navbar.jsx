import React from "react";
import {
  ShieldAlert,
  LayoutDashboard,
  Cpu,
  Bot,
  Terminal,
  Globe,
  Zap,
  SlidersHorizontal,
  FileText,
} from "lucide-react";

export default function Navbar({ activeTab, setActiveTab, metrics, isLiveStreaming, toggleLiveStreaming }) {
  const navItems = [
    { id: "overview",         label: "Overview",           icon: Cpu },
    { id: "dashboard",        label: "SOC Dashboard",      icon: LayoutDashboard },
    { id: "deduplication",    label: "Alert Deduplication",icon: SlidersHorizontal },
    { id: "ai-triage",        label: "AI Copilot & Triage",icon: Bot },
    { id: "live-logs",        label: "Live Log Stream",    icon: Terminal },
    { id: "threat-intel",     label: "Threat Intel",       icon: Globe },
    { id: "academic-report",  label: "Academic Report",    icon: FileText }, // Objective 2
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0b0f19]/90 backdrop-blur-md border-b border-cyan-900/30">
      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Brand Title */}
        <div
          onClick={() => setActiveTab("overview")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 group-hover:border-cyan-400 transition-all glow-cyan">
            <ShieldAlert className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base sm:text-lg text-slate-100 tracking-tight leading-none group-hover:text-cyan-300 transition-colors">
                SecAnalytics AI
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                v2.4 Production
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans line-clamp-1">
              AI Security Analytics & Intelligent Alert Deduplication
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions & Status */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLiveStreaming}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
              isLiveStreaming
                ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/20 glow-emerald"
                : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isLiveStreaming ? "bg-emerald-400 animate-ping" : "bg-slate-500"
              }`}
            />
            {isLiveStreaming ? "STREAMING LIVE" : "PAUSED"}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Scrollable Tabs */}
      <div className="lg:hidden flex items-center gap-1 px-4 py-2 bg-slate-950/80 border-t border-slate-800 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
