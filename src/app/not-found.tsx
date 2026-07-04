"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Terminal, ShieldAlert, ArrowLeft, RefreshCw, HelpCircle, HardDrive } from "lucide-react";
import { motion } from "framer-motion";

interface CommandResponse {
  input: string;
  output: string;
  timestamp: string;
}

export default function NotFound() {
  const router = useRouter();
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<CommandResponse[]>([
    {
      input: "system_init",
      output: "SYSTEM CRITICAL: Route coordinate drift detected. Node 404 unreachable.",
      timestamp: "12:04:09"
    }
  ]);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = terminalInput.trim().toLowerCase();
    if (!command) return;

    let response = "";
    const time = new Date().toTimeString().split(" ")[0];

    switch (command) {
      case "help":
        response = "Available protocols: 'help', 'ping', 'locate', 'bypass', 'home', 'clear'";
        break;
      case "ping":
        response = "PING prism-core.net (127.0.0.1): 56 data bytes. 64 bytes from local node: icmp_seq=0 ttl=64 time=0.042 ms. Server alive but requesting page is missing.";
        break;
      case "locate":
        response = "Tracing coordinates... Error: target page relocated to a private secure cluster or deleted entirely.";
        break;
      case "bypass":
        response = "AUTHENTICATED BYPASS ACTIVE. Re-routing back to home firewall...";
        setTimeout(() => {
          router.push("/");
        }, 1500);
        break;
      case "home":
        response = "Redirecting system nodes to root server...";
        setTimeout(() => {
          router.push("/");
        }, 800);
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      default:
        response = `Command protocol '${command}' not recognized. Type 'help' for instructions.`;
    }

    setTerminalHistory((prev) => [...prev, { input: terminalInput, output: response, timestamp: time }]);
    setTerminalInput("");
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-slate-950 text-slate-100 pt-32 pb-24 px-6 flex flex-col items-center justify-center relative min-h-screen overflow-hidden font-sans select-none">
        
        {/* Abstract Glowing Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl w-full mx-auto space-y-12 z-10 relative">
          
          {/* 404 Text Alert */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400 bg-rose-950/40 border border-rose-900/50 px-4 py-1.5 rounded-full"
            >
              <ShieldAlert className="h-4 w-4 animate-pulse" /> Error 404
            </motion.div>
            
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white leading-none">
              Node Disconnected
            </h1>
            
            <p className="text-slate-450 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              The page you are trying to decrypt or reach is offline or exists in a private sector outside our system router.
            </p>
          </div>

          {/* Interactive Shell / Terminal */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl overflow-hidden font-mono text-left"
          >
            {/* Terminal Header */}
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-[10px] font-bold text-slate-400 ml-2 flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" /> guest@prism-core:~
                </span>
              </div>
              <div className="text-[10px] text-slate-500">v1.2.0-secure</div>
            </div>

            {/* Terminal Output Area */}
            <div className="p-6 h-64 overflow-y-auto space-y-4 text-xs scrollbar-thin scrollbar-thumb-slate-800">
              <div className="text-slate-500">Prism OS Secure Shell [Decryption Mode Active]</div>
              <div className="text-slate-500">Type <span className="text-indigo-400 font-bold">'help'</span> for instructions or <span className="text-indigo-400 font-bold">'home'</span> to escape.</div>
              
              {terminalHistory.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-500 font-bold">&gt;</span>
                    <span>{item.input}</span>
                    <span className="text-[10px] text-slate-600 ml-auto">{item.timestamp}</span>
                  </div>
                  <div className="text-slate-300 pl-4 leading-relaxed whitespace-pre-wrap">{item.output}</div>
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleCommandSubmit} className="flex border-t border-slate-800 bg-slate-950/40">
              <div className="flex items-center pl-4 text-emerald-500 font-bold text-xs shrink-0 select-none">
                guest@prism-core:~$
              </div>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type command..."
                className="w-full py-3 px-3 text-xs bg-transparent text-slate-200 border-none outline-none focus:ring-0 font-mono"
                autoFocus
              />
            </form>
          </motion.div>

          {/* Quick Actions Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white hover:bg-slate-100 text-xs font-bold text-slate-950 transition-all shadow-sm hover:shadow"
            >
              <ArrowLeft className="h-4 w-4" /> Decrypt Home Firewall
            </button>
            <button
              onClick={() => router.refresh()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all"
            >
              <RefreshCw className="h-4 w-4 animate-spin-slow" /> Retry Node Ping
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
