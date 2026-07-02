"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  FileText,
  BarChart3,
  Users2,
  Server,
  MessageSquare,
  KeyRound,
  Terminal,
  Search,
  Plus,
  Play,
  TrendingUp,
  Cpu,
  Globe,
  Database
} from "lucide-react";

const MODULES = [
  { id: "knowledge", label: "Knowledge", icon: Brain },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "deployments", label: "Deployments", icon: Server },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "keys", label: "API Keys", icon: KeyRound },
  { id: "logs", label: "Logs", icon: Terminal },
];

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState("knowledge");

  // Render tab content inside dark dashboard
  const renderContent = () => {
    switch (activeTab) {
      case "knowledge":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <h4 className="text-sm font-bold text-zinc-100">Knowledge Bases</h4>
                <p className="text-xs text-zinc-500">Vector stores trained on corporate assets</p>
              </div>
              <button className="flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200">
                <Plus className="h-3.5 w-3.5" />
                Add Source
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Legal Wiki</span>
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-300 font-mono">ACTIVE</span>
                </div>
                <p className="mt-3 text-[11px] text-zinc-500">428 documents • Last sync 4m ago</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-zinc-300 font-mono">1.2M Vectors</span>
                  <div className="h-2 w-16 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-4/5 bg-zinc-400" />
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Customer Success FAQ</span>
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-300 font-mono">SYNCING</span>
                </div>
                <p className="mt-3 text-[11px] text-zinc-500">1,102 files • Synchronizing now...</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-zinc-300 font-mono">3.4M Vectors</span>
                  <div className="h-2 w-16 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-2/3 bg-zinc-400 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "documents":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h4 className="text-sm font-bold text-zinc-100">Ingested Files</h4>
              <div className="relative w-44">
                <Search className="absolute left-2.5 top-2.5 h-3 w-3 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search files..."
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 py-1.5 pl-8 pr-3 text-xs text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-zinc-700"
                />
              </div>
            </div>
            <div className="divide-y divide-zinc-800/60">
              {[
                { name: "Q4-Financial-Report.pdf", size: "4.8 MB", date: "Jul 01, 2026", status: "Ingested" },
                { name: "Employee-Onboarding-Playbook.docx", size: "1.2 MB", date: "Jun 28, 2026", status: "Ingested" },
                { name: "API-Specification.json", size: "342 KB", date: "Jun 25, 2026", status: "Ingested" },
              ].map((doc) => (
                <div key={doc.name} className="flex items-center justify-between py-2 text-xs">
                  <span className="font-medium text-zinc-300">{doc.name}</span>
                  <div className="flex items-center gap-6 text-zinc-500">
                    <span>{doc.size}</span>
                    <span>{doc.date}</span>
                    <span className="text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px]">
                      {doc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "analytics":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <h4 className="text-sm font-bold text-zinc-100">Inference Analytics</h4>
                <p className="text-xs text-zinc-500">Real-time infrastructure cost savings vs public APIs</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Total Queries</span>
                <p className="text-lg font-bold text-zinc-200 mt-1">1,248,930</p>
                <span className="text-[10px] text-emerald-500 flex items-center gap-0.5 mt-2">
                  <TrendingUp className="h-3 w-3" /> +14.2% this week
                </span>
              </div>
              <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Cost Saved</span>
                <p className="text-lg font-bold text-zinc-200 mt-1">$42,840</p>
                <span className="text-[10px] text-emerald-500 flex items-center gap-0.5 mt-2">
                  <TrendingUp className="h-3 w-3" /> Zero token fees
                </span>
              </div>
              <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Avg Latency</span>
                <p className="text-lg font-bold text-zinc-200 mt-1">12ms</p>
                <span className="text-[10px] text-zinc-500 mt-2 block">Direct GPU access</span>
              </div>
            </div>
          </div>
        );
      case "deployments":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h4 className="text-sm font-bold text-zinc-100">Environment Orchestration</h4>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/30 p-4">
                <div className="flex items-center gap-3">
                  <Server className="h-8 w-8 text-zinc-400 bg-zinc-800 p-1.5 rounded-lg" />
                  <div>
                    <span className="text-xs font-bold text-zinc-200 block">AWS VPC Cluster (Oregon)</span>
                    <span className="text-[10px] text-zinc-500">8 x NVIDIA H100 GPU • Kubernetes v1.28</span>
                  </div>
                </div>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400 border border-emerald-500/20 font-medium">
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/30 p-4">
                <div className="flex items-center gap-3">
                  <Globe className="h-8 w-8 text-zinc-400 bg-zinc-800 p-1.5 rounded-lg" />
                  <div>
                    <span className="text-xs font-bold text-zinc-200 block">Edge Inference Network</span>
                    <span className="text-[10px] text-zinc-500">32 regional server nodes</span>
                  </div>
                </div>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400 border border-emerald-500/20 font-medium">
                  Healthy
                </span>
              </div>
            </div>
          </div>
        );
      case "chat":
        return (
          <div className="flex flex-col h-[280px]">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-xs font-bold text-zinc-200">Interactive Playground</span>
              <span className="text-[10px] text-zinc-500">Model: Prism-Enterprise-70B</span>
            </div>
            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 no-scrollbar text-xs">
              <div className="bg-zinc-900 p-2.5 rounded-lg text-zinc-300 max-w-[80%]">
                How many clients did our manufacturing division sign in Q3?
              </div>
              <div className="bg-zinc-800/40 p-2.5 rounded-lg text-zinc-100 max-w-[90%] ml-auto border border-zinc-800">
                <div className="font-semibold text-[10px] text-zinc-400 mb-1 flex items-center gap-1">
                  <Database className="h-3 w-3" /> Source: Sales DB & Wiki
                </div>
                Based on database entries in Oregon and Munich, the manufacturing division signed 14 clients in Q3. Major accounts included Acme Corp and Orbit.
              </div>
            </div>
          </div>
        );
      case "keys":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h4 className="text-sm font-bold text-zinc-100">API Access</h4>
              <button className="rounded bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200">
                Generate Key
              </button>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-mono">prism_live_7a3d9...</span>
                <span className="text-zinc-600">Full Access • Created Jul 01</span>
              </div>
              <hr className="border-zinc-900" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-mono">prism_read_88c42...</span>
                <span className="text-zinc-600">Read-Only • Created Jun 24</span>
              </div>
            </div>
          </div>
        );
      case "logs":
        return (
          <div className="font-mono text-[11px] text-zinc-400 bg-zinc-950 p-4 rounded-lg border border-zinc-800 space-y-1 h-[240px] overflow-y-auto no-scrollbar">
            <p className="text-zinc-500">[2026-07-02 09:34:04] INFO Starting query pipeline...</p>
            <p className="text-zinc-500">[2026-07-02 09:34:04] DEBUG Routing query to local H100-Cluster-A</p>
            <p className="text-emerald-500">[2026-07-02 09:34:04] SUCCESS Vector search query matches found (score: 0.941)</p>
            <p className="text-zinc-500">[2026-07-02 09:34:05] INFO Chunk aggregation complete (142kb payload)</p>
            <p className="text-zinc-500">[2026-07-02 09:34:05] INFO Response generated in 12ms</p>
            <p className="text-zinc-500">[2026-07-02 09:34:10] INFO Pipeline idle. Listening on :8080</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Control Center
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Enterprise Management Console
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            One interface to monitor deployments, configure custom datasets, test models, and manage authorization keys.
          </p>
        </div>

        {/* Dashboard Shell */}
        <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-zinc-950 p-2 sm:p-4 shadow-[0_24px_50px_-15px_rgba(0,0,0,0.15)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 min-h-[400px]">
            {/* Sidebar */}
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-zinc-800 pb-4 md:pb-0 md:pr-4 flex flex-col gap-1">
              <div className="flex items-center gap-2 px-3 py-2.5 mb-4 border-b border-zinc-900">
                <div className="h-5 w-5 rounded bg-zinc-800 flex items-center justify-center text-[10px] text-zinc-200 font-bold">
                  PR
                </div>
                <span className="text-xs font-bold text-zinc-200">Prism Console</span>
              </div>
              {MODULES.map((mod) => {
                const Icon = mod.icon;
                const isSelected = activeTab === mod.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setActiveTab(mod.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-semibold transition-all text-left ${
                      isSelected
                        ? "bg-zinc-800 text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Stage content */}
            <div className="md:col-span-3 p-4 flex flex-col justify-between">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    {renderContent()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
