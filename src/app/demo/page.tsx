"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Database,
  Check,
  X,
  ArrowRight,
  Shield,
  Layers,
  Zap,
  FolderOpen,
  Send,
  User,
  Settings as SettingsIcon,
  HelpCircle,
  Copy,
  Radio,
  Workflow,
  Sparkles,
  QrCode,
  AlertCircle,
  Sliders,
  LogOut,
  Maximize2,
  Clock,
  ThumbsUp,
  Mail,
  Phone,
  FileSpreadsheet,
  FileDown
} from "lucide-react";

// Sidebar Links
const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3, category: "Core" },
  { id: "workspace", label: "AI Workspace", icon: Brain, category: "Core" },
  { id: "usage", label: "AI Usage", icon: Cpu, category: "Core" },
  { id: "knowledge", label: "Knowledge Base", icon: FileText, category: "Intelligence" },
  { id: "crm", label: "CRM Pipeline", icon: Users2, category: "Intelligence" },
  { id: "whatsapp", label: "WhatsApp Hub", icon: Phone, category: "Channels" },
  { id: "inbox", label: "Unified Inbox", icon: MessageSquare, category: "Channels" },
  { id: "automation", label: "Automation Canvas", icon: Workflow, category: "Operations" },
  { id: "api", label: "API Explorer", icon: CodeIcon, category: "Operations" },
  { id: "deployments", label: "Deployments", icon: Server, category: "Operations" },
  { id: "settings", label: "Settings", icon: Sliders, category: "Operations" },
];

function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

// Initial Mock CRM Data
const INITIAL_LEADS = [
  { id: "1", name: "David Vance", company: "AeroTech Solutions", value: "$48,000", status: "Lead", email: "david@aerotech.io", tag: "High Priority", score: 92, summary: "Looking to deploy off-grid model on-prem for engineering specifications indexing." },
  { id: "2", name: "Marcus Thorne", company: "Crestview Capital", value: "$120,000", status: "Contacted", email: "m.thorne@crestview.com", tag: "Enterprise", score: 96, summary: "Required secure VPC clusters for compliance-governed risk reports analysis." },
  { id: "3", name: "Emma Larsson", company: "Svenska Manufacturing", value: "$75,000", status: "Qualified", email: "emma.l@svenska.se", tag: "Qualified", score: 89, summary: "Requesting factory floor diagnostics assistant integrations using custom hardware." },
  { id: "4", name: "Hiroshi Tanaka", company: "Sora Logistics Group", value: "$150,000", status: "Closed", email: "h.tanaka@sora.co.jp", tag: "Won", score: 98, summary: "Closed 8x H100 GPU cluster deployment across Yokohama and Osaka distribution pipelines." }
];

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [workspace, setWorkspace] = useState("Prism Enterprise");
  
  // Simulated State for Chat Playground
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string; confidence?: number; sources?: string[] }>>([
    { sender: "user", text: "Do you provide installation support?" },
    { sender: "ai", text: "Yes. Our installation engineering team operates Monday through Saturday to provision private cloud VPC environments or configure local hardware. Would you like me to schedule a technical walkthrough with them?", confidence: 99, sources: ["Operations-FAQ.md", "SLA-Tiers.pdf"] }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [lastNotification, setLastNotification] = useState<string | null>(null);

  // CRM Kanban State
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [selectedLead, setSelectedLead] = useState<typeof INITIAL_LEADS[0] | null>(INITIAL_LEADS[0]);

  // Knowledge Base State
  const [kbFiles, setKbFiles] = useState([
    { name: "Legal-Guidelines-Q2.pdf", size: "3.4 MB", type: "PDF", status: "Indexed" },
    { name: "Customer-SLA-Agreement.docx", size: "1.2 MB", type: "Word", status: "Indexed" },
    { name: "Global-Warehouse-Directory.xlsx", size: "8.2 MB", type: "Excel", status: "Indexed" }
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // API State
  const [apiKey, setApiKey] = useState("prism_live_7a3d9021fbc8");
  const [apiCopied, setApiCopied] = useState(false);

  // Deployments Logger
  const [logs, setLogs] = useState<string[]>([
    "[09:34:04] INFO System starting cluster init...",
    "[09:34:04] INFO Connecting to physical nodes on rack-C5...",
    "[09:34:05] SUCCESS GPU clusters detected: 8x NVIDIA H100 Tensor Core",
    "[09:34:05] INFO Network interfaces online: 100 Gbps Ethernet",
    "[09:34:06] INFO Kubernetes daemon synced (v1.28)"
  ]);

  // Webhook Simulator / Active Stats
  const [costSaved, setCostSaved] = useState(42840);
  const [conversationsToday, setConversationsToday] = useState(1284);

  // Simulated background ticking for metrics & logs
  useEffect(() => {
    const timer = setInterval(() => {
      // Tick metrics
      setCostSaved((prev) => prev + Math.floor(Math.random() * 5));
      setConversationsToday((prev) => prev + (Math.random() > 0.6 ? 1 : 0));

      // Tick deployment logs
      const randomLog = [
        `[${new Date().toLocaleTimeString()}] INFO Heartbeat ping: Kubernetes control plane green.`,
        `[${new Date().toLocaleTimeString()}] DEBUG Inference cached in RAM (hit rate: 94.2%).`,
        `[${new Date().toLocaleTimeString()}] SUCCESS Model sync complete (Legal-Wiki-Store).`
      ][Math.floor(Math.random() * 3)];
      setLogs((prev) => [...prev.slice(-20), randomLog]);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Trigger simulated system notification
  const triggerNotification = (msg: string) => {
    setLastNotification(msg);
    setTimeout(() => {
      setLastNotification(null);
    }, 4000);
  };

  // Chat message stream simulator
  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const userMsg = inputText;
    setChatMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Understood. I will parse our ingested database files to formulate that answer.";
      let confidence = 95;
      let sources = ["Global-Database-Index"];

      if (userMsg.toLowerCase().includes("price") || userMsg.toLowerCase().includes("pricing")) {
        replyText = "Prism Enterprise licenses are billed at a flat rate of $2,499/month for VPC, with custom billing plans for bare-metal clusters. There are zero token constraints.";
        confidence = 98;
        sources = ["Pricing-Structures-2026.pdf", "License-Contract.docx"];
        
        // Simulating CRM Auto Update Action!
        triggerNotification("CRM Auto-Update: Emma Larsson score boosted +5 (Expressed Pricing Interest)");
        setLeads((prev) =>
          prev.map((l) => (l.id === "3" ? { ...l, score: Math.min(l.score + 5, 100) } : l))
        );
      } else if (userMsg.toLowerCase().includes("security") || userMsg.toLowerCase().includes("compliance")) {
        replyText = "We maintain full compliance with SOC2 Type II, HIPAA, and GDPR. All inferencing executes within your own physical network configurations.";
        confidence = 99;
        sources = ["Security-Compliance-Matrix.pdf", "Audit-Log-Schemas.md"];
      }

      setChatMessages((prev) => [
        ...prev,
        { sender: "ai", text: replyText, confidence, sources }
      ]);
    }, 1500);
  };

  // Mock Upload Handler
  const handleUploadClick = () => {
    setIsUploading(true);
    setUploadProgress(0);
    const progressTimer = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(() => {
            setIsUploading(false);
            setKbFiles((prevFiles) => [
              ...prevFiles,
              { name: "Ingested-Resource-Audit.csv", size: "450 KB", type: "CSV", status: "Indexed" }
            ]);
            triggerNotification("Knowledge Ingestion: Ingested-Resource-Audit.csv indexed (12,420 vectors added)");
          }, 300);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  return (
    <div className="flex h-screen w-full bg-slate-900 text-slate-100 overflow-hidden font-sans antialiased">
      {/* Dynamic Pop-up Notification Banner */}
      <AnimatePresence>
        {lastNotification && (
          <div className="absolute top-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-700/80 px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)] text-xs font-semibold text-slate-200">
            <Sparkles className="h-4 w-4 text-slate-400 animate-pulse" />
            <span>{lastNotification}</span>
          </div>
        )}
      </AnimatePresence>

      {/* LEFT SIDEBAR PANEL */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col justify-between select-none">
        {/* Workspace Switcher */}
        <div className="p-4 border-b border-slate-900">
          <div className="flex items-center justify-between rounded-lg bg-slate-900 p-2.5 border border-slate-800">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-slate-100 flex items-center justify-center text-[11px] text-slate-950 font-black">
                P
              </div>
              <span className="text-xs font-bold text-slate-200">{workspace}</span>
            </div>
            <span className="text-[10px] text-slate-500 font-semibold uppercase">VPC</span>
          </div>
        </div>

        {/* Navigation Categories */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4 no-scrollbar">
          {["Core", "Intelligence", "Channels", "Operations"].map((cat) => (
            <div key={cat} className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 block mb-1.5">
                {cat}
              </span>
              {MENU_ITEMS.filter((item) => item.category === cat).map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold transition-all text-left ${
                      isActive
                        ? "bg-slate-900 text-slate-100 border border-slate-800"
                        : "text-slate-450 hover:text-slate-200 hover:bg-slate-900/40"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Profile Card & Log Out */}
        <div className="p-4 border-t border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
              U
            </div>
            <div>
              <span className="text-xs font-bold block text-slate-200">Admin Account</span>
              <span className="text-[10px] text-slate-500">owner@company.com</span>
            </div>
          </div>
          <a href="/" className="text-slate-500 hover:text-slate-300">
            <LogOut className="h-4 w-4" />
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-14 border-b border-slate-900 bg-slate-950 flex items-center justify-between px-8">
          <h2 className="text-sm font-black tracking-tight uppercase text-slate-300 flex items-center gap-2">
            <span>Prism OS</span>
            <span className="text-slate-700">/</span>
            <span className="text-slate-400 font-semibold">{MENU_ITEMS.find((m) => m.id === activeTab)?.label}</span>
          </h2>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-300">Infrastructure Healthy</span>
            </div>
          </div>
        </header>

        {/* Dynamic Inner Tabs Panel */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-slate-950/60 relative">
          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Conversations Today", value: conversationsToday, detail: "+18% vs yesterday", icon: MessageSquare },
                  { label: "Knowledge Ingested", value: "1,542 articles", detail: "4 databases synced", icon: FileText },
                  { label: "Response Accuracy", value: "98.8%", detail: "Deep learning feedback", icon: Check },
                  { label: "Active Customers", value: "482 leads", detail: "Syncing to CRM Board", icon: Users2 },
                  { label: "Avg Execution Latency", value: "12ms", detail: "Physical GPU routing", icon: Clock },
                  { label: "Inferences Automated", value: "348,902", detail: "Zero API token limits", icon: Zap },
                  { label: "Monthly Cost Saved", value: `$${costSaved.toLocaleString()}`, detail: "Flat license structure", icon: TrendingUp },
                  { label: "CSAT Score", value: "98.2%", detail: "From unified channels", icon: ThumbsUp },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={kpi.label} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl relative shadow-sm hover:border-slate-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-455 tracking-tight uppercase">{kpi.label}</span>
                        <Icon className="h-4.5 w-4.5 text-slate-650" />
                      </div>
                      <p className="text-2xl font-black text-slate-100 tracking-tight mt-3">
                        {kpi.value}
                      </p>
                      <span className="text-[10px] text-emerald-500 font-semibold mt-1.5 block">
                        {kpi.detail}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Graphical Overview Mock */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">Live Inferences & GPU Utilization</h3>
                    <p className="text-xs text-slate-500">Resource telemetry mapping over the past 24 hours</p>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">RACK CONTROLLER #C5</span>
                </div>
                {/* Visualizing clean simple vertical chart graph */}
                <div className="h-48 w-full flex items-end gap-2 pt-4 border-b border-slate-800 pb-2">
                  {[24, 45, 12, 67, 34, 89, 56, 42, 90, 78, 55, 62, 70, 85, 95, 80, 75, 98, 88, 92].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group cursor-pointer">
                      <div
                        style={{ height: `${height}%` }}
                        className="w-full bg-slate-800 rounded-t group-hover:bg-slate-300 transition-all duration-300"
                      />
                      <span className="text-[9px] text-slate-600 font-mono mt-1 opacity-0 group-hover:opacity-100">{height}%</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-semibold">
                  <span>08:00 AM</span>
                  <span>12:00 PM</span>
                  <span>04:00 PM</span>
                  <span>08:00 PM</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AI WORKSPACE */}
          {activeTab === "workspace" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
              {/* Central Chat Panel */}
              <div className="lg:col-span-2 flex flex-col justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6 relative">
                {/* Chat Message Scroll */}
                <div className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`flex gap-4 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                      {msg.sender !== "user" && (
                        <div className="h-8 w-8 rounded bg-slate-800 flex items-center justify-center text-slate-400">
                          <Brain className="h-4.5 w-4.5" />
                        </div>
                      )}
                      <div className={`max-w-[80%] rounded-xl p-4 text-xs sm:text-sm leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-slate-200 text-slate-950 font-medium"
                          : "bg-slate-950/40 text-slate-100 border border-slate-800"
                      }`}>
                        <p>{msg.text}</p>
                        
                        {msg.sender === "ai" && msg.confidence && (
                          <div className="mt-4 pt-3 border-t border-slate-900/60 flex flex-wrap gap-4 items-center justify-between text-[10px] text-slate-500 font-bold">
                            <div className="flex items-center gap-1">
                              <Sparkles className="h-3 w-3 text-slate-400" />
                              <span>Confidence Score: {msg.confidence}%</span>
                            </div>
                            {msg.sources && (
                              <div className="flex gap-2">
                                {msg.sources.map((src) => (
                                  <span key={src} className="bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                                    {src}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-4">
                      <div className="h-8 w-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 animate-pulse">
                        <Brain className="h-4.5 w-4.5" />
                      </div>
                      <div className="bg-slate-950/40 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-500">
                        Analyzing documents and vector embeddings...
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Inputs */}
                <div className="mt-6 border-t border-slate-800/80 pt-4 flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask standard billing questions or request compliance guidelines..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-slate-700"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-slate-200 text-slate-950 hover:bg-slate-300 rounded-lg px-4 flex items-center justify-center transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Workspace Settings / Active Model Diagnostics */}
              <div className="lg:col-span-1 space-y-6">
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <h3 className="text-sm font-bold text-slate-100 mb-4">Model Diagnostics</h3>
                  <div className="space-y-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-semibold">Active Engine</span>
                      <span className="text-slate-300 font-bold">Prism-Sovereign-70B</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-semibold">Context Window</span>
                      <span className="text-slate-300 font-bold">128k Tokens</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-semibold">Execution Latency</span>
                      <span className="text-emerald-500 font-bold font-mono">12ms (Direct GPU)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-semibold">Vector Ingestion Size</span>
                      <span className="text-slate-300 font-bold">4.2 Million Vectors</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <h3 className="text-sm font-bold text-slate-100">Try Asking:</h3>
                  <button
                    onClick={() => setInputText("What is the licensing price for your private VPC?")}
                    className="w-full text-left bg-slate-950 border border-slate-800/80 rounded-lg p-2.5 text-xs text-slate-400 hover:text-slate-250 transition-colors"
                  >
                    What is the licensing price for your private VPC?
                  </button>
                  <button
                    onClick={() => setInputText("What security compliance standards does Prism support?")}
                    className="w-full text-left bg-slate-950 border border-slate-800/80 rounded-lg p-2.5 text-xs text-slate-400 hover:text-slate-250 transition-colors"
                  >
                    What security compliance standards does Prism support?
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AI USAGE */}
          {activeTab === "usage" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Daily Query Peak", val: "14,892 calls", unit: "Peak 02:00 PM" },
                  { title: "Avg Ingestion Tokens", val: "1.2M", unit: "Per Sync Batch" },
                  { title: "Queue State", val: "Empty", unit: "0 Queued Jobs" }
                ].map((stat) => (
                  <div key={stat.title} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{stat.title}</span>
                    <p className="text-2xl font-black mt-2 text-slate-100">{stat.val}</p>
                    <span className="text-xs text-slate-500 font-semibold mt-1 block">{stat.unit}</span>
                  </div>
                ))}
              </div>

              {/* Grid telemetry parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <h3 className="text-sm font-bold text-slate-100 mb-6">GPU Utilization Rate</h3>
                  <div className="flex items-end gap-1.5 h-36">
                    {[12, 18, 45, 90, 85, 34, 15, 60, 75, 80, 50, 42, 95, 89, 78, 62, 55, 68, 72, 94].map((v, i) => (
                      <div key={i} className="flex-1 bg-slate-800/40 rounded-t h-full flex flex-col justify-end">
                        <div style={{ height: `${v}%` }} className="bg-slate-300 rounded-t" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <h3 className="text-sm font-bold text-slate-100 mb-6">Execution Latency (ms)</h3>
                  <div className="flex items-end gap-1.5 h-36">
                    {[10, 11, 12, 10, 9, 12, 14, 12, 11, 10, 11, 13, 12, 11, 9, 10, 12, 11, 12, 10].map((v, i) => (
                      <div key={i} className="flex-1 bg-slate-800/40 rounded-t h-full flex flex-col justify-end">
                        <div style={{ height: `${(v / 15) * 100}%` }} className="bg-slate-300 rounded-t" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: KNOWLEDGE BASE */}
          {activeTab === "knowledge" && (
            <div className="space-y-8">
              {/* Upload Drag/Drop Card */}
              <div className="border border-dashed border-slate-800 bg-slate-900/40 rounded-2xl p-10 flex flex-col items-center justify-center text-center">
                <FolderOpen className="h-10 w-10 text-slate-500 mb-4" />
                <h3 className="text-sm font-bold text-slate-200">Drag & Drop Knowledge files here</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-2">
                  Upload PDF, Word, CSV, Excel, or markdown documents to automatically parse and vector-index them.
                </p>
                <button
                  onClick={handleUploadClick}
                  disabled={isUploading}
                  className="mt-6 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-950 px-6 py-2 text-xs font-bold transition-colors disabled:opacity-40"
                >
                  {isUploading ? `Indexing (${uploadProgress}%)` : "Browse files"}
                </button>
              </div>

              {/* Active Files Grid */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-250">Currently Synced Collections</h3>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl divide-y divide-slate-800/80">
                  {kbFiles.map((file, i) => (
                    <div key={file.name + i} className="flex items-center justify-between p-4 text-xs">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4.5 w-4.5 text-slate-500" />
                        <div>
                          <span className="font-bold text-slate-200 block">{file.name}</span>
                          <span className="text-[10px] text-slate-500">{file.size}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="bg-slate-950 border border-slate-850 px-2 py-0.5 rounded font-mono text-[9px] text-slate-400">
                          {file.type}
                        </span>
                        <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[9px] font-bold">
                          {file.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CRM */}
          {activeTab === "crm" && (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Columns Kanban list */}
              <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-6">
                {["Lead", "Contacted", "Qualified", "Closed"].map((status) => (
                  <div key={status} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-bold text-slate-400">{status}</span>
                      <span className="rounded bg-slate-900 text-slate-500 text-[10px] px-1.5 py-0.2 font-mono">
                        {leads.filter((l) => l.status === status).length}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {leads
                        .filter((l) => l.status === status)
                        .map((lead) => (
                          <div
                            key={lead.id}
                            onClick={() => setSelectedLead(lead)}
                            className={`p-4 bg-slate-900 border rounded-xl cursor-pointer hover:border-slate-600 transition-colors ${
                              selectedLead?.id === lead.id ? "border-slate-500" : "border-slate-800"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-200">{lead.name}</span>
                              <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.2 rounded font-bold">
                                Score: {lead.score}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-450 mt-1">{lead.company}</p>
                            <div className="mt-4 flex items-center justify-between">
                              <span className="text-xs font-black text-slate-300">{lead.value}</span>
                              <span className="text-[9px] bg-slate-950 border border-slate-850 px-1.5 py-0.2 rounded text-slate-500 font-semibold">
                                {lead.tag}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Lead details panel */}
              <div className="xl:col-span-1">
                {selectedLead ? (
                  <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-200">
                        {selectedLead.name[0]}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">{selectedLead.name}</h4>
                        <span className="text-xs text-slate-500">{selectedLead.company}</span>
                      </div>
                    </div>

                    <hr className="border-slate-800/80" />

                    <div className="space-y-4 text-xs">
                      <div>
                        <span className="text-slate-500 font-bold block mb-1">Email Target</span>
                        <span className="text-slate-300 font-medium">{selectedLead.email}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-bold block mb-1">AI Context Summary</span>
                        <p className="text-slate-400 leading-relaxed font-semibold">{selectedLead.summary}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 font-bold block mb-1">Active Deal Size</span>
                        <span className="text-slate-200 font-black text-sm">{selectedLead.value}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-center text-slate-500 text-xs">
                    Select a card on the left to inspect details.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: WHATSAPP */}
          {activeTab === "whatsapp" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* WhatsApp Interface Mock */}
              <div className="lg:col-span-2 p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-emerald-500" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">WhatsApp Business Connection</h4>
                      <p className="text-xs text-slate-500">+1 (800) 555-0199 • Meta Sandbox Platform</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    CONNECTED
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-4">
                    <h5 className="text-xs font-bold text-slate-250">Auto-Reply Configuration</h5>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-medium">Enable AI responses</span>
                      <span className="h-5 w-9 rounded-full bg-emerald-500 p-0.5 flex items-center justify-end cursor-pointer">
                        <span className="h-4 w-4 rounded-full bg-white" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-medium">Forward to Human on failure</span>
                      <span className="h-5 w-9 rounded-full bg-emerald-500 p-0.5 flex items-center justify-end cursor-pointer">
                        <span className="h-4 w-4 rounded-full bg-white" />
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-4">
                    <h5 className="text-xs font-bold text-slate-250">Active Webhook URL</h5>
                    <div className="flex items-center justify-between text-xs gap-4">
                      <input
                        type="text"
                        readOnly
                        value="https://prism.ai/webhooks/whatsapp"
                        className="bg-slate-900 border border-slate-800 px-3 py-1 rounded text-[11px] text-slate-400 font-mono flex-1 focus:outline-none"
                      />
                      <button className="text-slate-400 hover:text-slate-200">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connect QR Code widget */}
              <div className="lg:col-span-1 p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center">
                <QrCode className="h-28 w-28 text-slate-350 p-2 bg-white rounded-lg mb-6" />
                <h4 className="text-sm font-bold text-slate-200">Scan to Pair Device</h4>
                <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
                  Link your local corporate WhatsApp Business phone number using standard WhatsApp Web integrations.
                </p>
              </div>
            </div>
          )}

          {/* TAB 7: INBOX */}
          {activeTab === "inbox" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
              {/* Inbox lists */}
              <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-y-auto no-scrollbar divide-y divide-slate-800/80">
                {[
                  { name: "Marc Henderson", snippet: "Can we install the Docker engine directly?", platform: "WhatsApp", time: "2m ago", unread: true },
                  { name: "David Vance", snippet: "What is the cost parameter for bare-metal?", platform: "Web Chat", time: "15m ago", unread: false },
                  { name: "Emma Larsson", snippet: "We are reviewing security checklists.", platform: "Teams", time: "1h ago", unread: false },
                ].map((item) => (
                  <div key={item.name} className="p-4 hover:bg-slate-850/50 cursor-pointer transition-colors text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-200">{item.name}</span>
                      <span className="text-[10px] text-slate-500">{item.time}</span>
                    </div>
                    <p className="text-slate-450 leading-snug truncate">{item.snippet}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[9px] font-mono text-slate-500 bg-slate-950 border border-slate-850 px-1.5 py-0.2 rounded font-semibold">
                        {item.platform}
                      </span>
                      {item.unread && (
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat View */}
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar text-xs">
                  <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg text-slate-300 max-w-[80%]">
                    Can we install the Docker engine directly on offline servers?
                  </div>
                  <div className="bg-slate-800/30 p-3 rounded-lg text-slate-100 max-w-[80%] ml-auto border border-slate-800">
                    <span className="text-[9px] text-slate-400 font-bold block mb-1">AI SUGGESTED REPLY</span>
                    Yes, Prism clusters can be initialized entirely offline within Docker configurations using pre-packaged tarball image engines.
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4 flex justify-between items-center gap-4">
                  <span className="text-[10px] text-slate-500 font-semibold">Suggested response loaded</span>
                  <div className="flex gap-2">
                    <button className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-full px-4 py-1.5 text-xs text-slate-300 transition-colors">
                      Escalate to Human
                    </button>
                    <button className="bg-slate-200 text-slate-950 hover:bg-slate-300 rounded-full px-4 py-1.5 text-xs font-bold transition-colors">
                      Approve & Send
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: AUTOMATION */}
          {activeTab === "automation" && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-slate-150">Active Workflows</h3>
                  <p className="text-xs text-slate-500">Visual mapping connecting triggers to automated operations</p>
                </div>
                <button className="flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200 transition-colors">
                  <Plus className="h-3.5 w-3.5" />
                  New Flow
                </button>
              </div>

              {/* Visual Node Grid */}
              <div className="p-10 border border-slate-800 bg-slate-900/20 rounded-2xl overflow-x-auto">
                <div className="min-w-[650px] flex items-center justify-between gap-6 relative">
                  {/* Visual Node 1 */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl relative z-10 w-44">
                    <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider block mb-1">TRIGGER</span>
                    <h4 className="text-xs font-bold text-slate-200 leading-snug">Customer Asks Pricing</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Evaluates chat content</p>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-700 shrink-0" />

                  {/* Visual Node 2 */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl relative z-10 w-44">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mb-1">ACTION</span>
                    <h4 className="text-xs font-bold text-slate-200 leading-snug">Generate AI Response</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Queries Pricing Vectors</p>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-700 shrink-0" />

                  {/* Visual Node 3 */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl relative z-10 w-44">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mb-1">ROUTING</span>
                    <h4 className="text-xs font-bold text-slate-200 leading-snug">Update CRM Pipeline</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Appends tags & score</p>
                  </div>

                  <ArrowRight className="h-5 w-5 text-slate-700 shrink-0" />

                  {/* Visual Node 4 */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl relative z-10 w-44">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mb-1">ACTION</span>
                    <h4 className="text-xs font-bold text-slate-200 leading-snug">WhatsApp Follow-up</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Schedule alert (24h)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: API */}
          {activeTab === "api" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* API Token keys layout */}
              <div className="lg:col-span-1 space-y-6">
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-slate-100">Live API Keys</h3>
                  <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg flex items-center justify-between text-xs gap-3">
                    <span className="text-slate-400 font-mono truncate">{apiKey}</span>
                    <button
                      onClick={() => {
                        setApiCopied(true);
                        setTimeout(() => setApiCopied(false), 2000);
                      }}
                      className="text-slate-500 hover:text-slate-350"
                    >
                      {apiCopied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setApiKey(`prism_live_${Math.random().toString(36).substring(2, 14)}`);
                      triggerNotification("API Key regenerated successfully");
                    }}
                    className="w-full rounded-full bg-slate-200 hover:bg-slate-300 text-slate-950 px-4 py-2 text-xs font-bold transition-colors"
                  >
                    Regenerate Access Key
                  </button>
                </div>
              </div>

              {/* Code Playground SDK */}
              <div className="lg:col-span-2 p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <h4 className="text-sm font-bold text-slate-100">Developer SDK Explorer</h4>
                  <div className="flex gap-2 text-[10px] font-bold font-mono">
                    <span className="bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-slate-200">cURL</span>
                    <span className="text-slate-500 px-2 py-0.5">Node.js</span>
                    <span className="text-slate-500 px-2 py-0.5">Python</span>
                  </div>
                </div>

                <div className="font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2 overflow-x-auto">
                  <p className="text-slate-500"># Send user queries directly to secure local models</p>
                  <p>
                    <span className="text-slate-300">curl</span> -X POST https://prism.ai/v1/chat \
                  </p>
                  <p>
                    {"  "}-H <span className="text-emerald-500">"Authorization: Bearer {apiKey}"</span> \
                  </p>
                  <p>
                    {"  "}-H <span className="text-emerald-500">"Content-Type: application/json"</span> \
                  </p>
                  <p>
                    {"  "}-d <span className="text-slate-300">{"'{"}</span>
                  </p>
                  <p>
                    {"    "}<span className="text-slate-300">"query":</span> <span className="text-emerald-500">"How does VPC billing operate?"</span>
                  </p>
                  <p>
                    {"  "}<span className="text-slate-300">{"}'"}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: DEPLOYMENTS */}
          {activeTab === "deployments" && (
            <div className="space-y-8">
              {/* Cluster diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "CPU Utilization", val: "14%", color: "bg-emerald-500" },
                  { name: "GPU Memory Used", val: "32.4 GB / 640 GB", color: "bg-emerald-500" },
                  { name: "Server Temperature", val: "48°C", color: "bg-emerald-500" }
                ].map((item) => (
                  <div key={item.name} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2">{item.name}</span>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-black text-slate-200">{item.val}</span>
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Logs output */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                <h3 className="text-sm font-bold text-slate-100 mb-4">Kubernetes Orchestration Logs</h3>
                <div className="font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-1.5 h-64 overflow-y-auto no-scrollbar">
                  {logs.map((log, i) => (
                    <p key={i} className={log.includes("SUCCESS") ? "text-emerald-400" : log.includes("ERROR") ? "text-rose-400" : "text-slate-500"}>
                      {log}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 11: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-xl p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
              <h3 className="text-sm font-bold text-slate-100">Workspace Configurations</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Organization Name</label>
                  <input
                    type="text"
                    value={workspace}
                    onChange={(e) => setWorkspace(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-slate-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide block">SSO Authentication State</label>
                  <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg flex items-center justify-between text-xs">
                    <span className="text-slate-400">SAML SSO Protocol Status</span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                      ACTIVE
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Data Isolation Policy</label>
                  <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                    You have toggled local model fine-tuning. Absolutely zero logs are configured to synchronize with third-party tracking portals.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
