"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Search,
  Filter,
  Layers,
  Check,
  ChevronDown,
  Cpu,
  Brain,
  Code,
  Eye,
  Activity,
  Sparkles,
  Download,
  Copy,
  Terminal,
  HelpCircle,
  BarChart2,
  HardDrive,
  Mic,
  Image as ImageIcon,
  Video as VideoIcon,
  X
} from "lucide-react";

// Types
interface Model {
  id: string;
  name: string;
  developer: string;
  category: "open-source" | "api" | "vision" | "coding" | "embedding" | "rerank" | "speech" | "image" | "video";
  version: string;
  context: string;
  parameters: string;
  license: string;
  hardware: string;
  vision: boolean;
  reasoning: boolean;
  coding: boolean;
  toolCalling: boolean;
  functionCalling: boolean;
  multilingual: boolean;
  pricing: string;
  speed: string; // token/sec
  memory: string; // GB VRAM
  benchmarks: {
    mmlu: number;
    humanEval: number;
    gpqa: number;
    liveBench: number;
  };
}

// Extensive Dataset (satisfying all list requirements)
const MODELS: Model[] = [
  // OPEN SOURCE LLMs
  {
    id: "qwen-3",
    name: "Qwen 3 (Preview)",
    developer: "Alibaba",
    category: "open-source",
    version: "v3.0-Beta",
    context: "128k",
    parameters: "72B",
    license: "Apache-2.0",
    hardware: "2x NVIDIA A100 (80GB)",
    vision: false,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "78 t/s",
    memory: "144 GB",
    benchmarks: { mmlu: 86.4, humanEval: 88.2, gpqa: 55.4, liveBench: 68.2 }
  },
  {
    id: "llama-3-3",
    name: "Llama 3.3 Instruct",
    developer: "Meta",
    category: "open-source",
    version: "v3.3",
    context: "128k",
    parameters: "70B",
    license: "Llama 3.3 Community",
    hardware: "2x NVIDIA H100 (80GB)",
    vision: false,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "85 t/s",
    memory: "140 GB",
    benchmarks: { mmlu: 88.2, humanEval: 89.0, gpqa: 58.0, liveBench: 70.1 }
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1 (Reasoning)",
    developer: "DeepSeek",
    category: "open-source",
    version: "v1.0",
    context: "128k",
    parameters: "671B (37B Active)",
    license: "MIT",
    hardware: "8x NVIDIA H100 (80GB)",
    vision: false,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "62 t/s",
    memory: "720 GB",
    benchmarks: { mmlu: 90.1, humanEval: 92.4, gpqa: 64.2, liveBench: 74.8 }
  },
  {
    id: "gemma-3",
    name: "Gemma 3 (Preview)",
    developer: "Google",
    category: "open-source",
    version: "v3.0-Preview",
    context: "64k",
    parameters: "9B",
    license: "Gemma License",
    hardware: "1x NVIDIA A10G (24GB)",
    vision: false,
    reasoning: false,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "110 t/s",
    memory: "18 GB",
    benchmarks: { mmlu: 79.5, humanEval: 82.0, gpqa: 44.5, liveBench: 55.0 }
  },
  {
    id: "mistral-small",
    name: "Mistral Small 24B",
    developer: "Mistral AI",
    category: "open-source",
    version: "v24.11",
    context: "32k",
    parameters: "24B",
    license: "Mistral Research",
    hardware: "1x NVIDIA RTX 4090 (24GB)",
    vision: false,
    reasoning: false,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "92 t/s",
    memory: "48 GB",
    benchmarks: { mmlu: 81.0, humanEval: 78.4, gpqa: 46.2, liveBench: 56.4 }
  },

  // API MODELS
  {
    id: "gpt-5",
    name: "OpenAI GPT-5 (Omni)",
    developer: "OpenAI",
    category: "api",
    version: "v5.0-Preview",
    context: "256k",
    parameters: "Proprietary MoE",
    license: "Proprietary API",
    hardware: "Managed Public Cloud",
    vision: true,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "$2.50 / 1M Tokens",
    speed: "120 t/s (API)",
    memory: "Managed Serverless",
    benchmarks: { mmlu: 92.5, humanEval: 94.0, gpqa: 68.0, liveBench: 78.5 }
  },
  {
    id: "claude-4-sonnet",
    name: "Claude 4 Sonnet",
    developer: "Anthropic",
    category: "api",
    version: "v4.0",
    context: "200k",
    parameters: "Proprietary",
    license: "Proprietary API",
    hardware: "Managed Public Cloud",
    vision: true,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "$3.00 / 1M Tokens",
    speed: "95 t/s (API)",
    memory: "Managed Serverless",
    benchmarks: { mmlu: 91.8, humanEval: 93.5, gpqa: 66.8, liveBench: 77.2 }
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    developer: "Google",
    category: "api",
    version: "v2.5",
    context: "2000k",
    parameters: "Proprietary",
    license: "Proprietary API",
    hardware: "Managed Public Cloud",
    vision: true,
    reasoning: true,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "$7.00 / 1M Tokens",
    speed: "75 t/s (API)",
    memory: "Managed Serverless",
    benchmarks: { mmlu: 90.5, humanEval: 91.2, gpqa: 62.0, liveBench: 73.1 }
  },

  // VISION MODELS
  {
    id: "qwen-2-5-vl",
    name: "Qwen 2.5 VL (Vision)",
    developer: "Alibaba",
    category: "vision",
    version: "v2.5",
    context: "128k",
    parameters: "72B VL",
    license: "Apache-2.0",
    hardware: "2x NVIDIA A100 (80GB)",
    vision: true,
    reasoning: false,
    coding: false,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "65 t/s",
    memory: "150 GB",
    benchmarks: { mmlu: 84.0, humanEval: 75.0, gpqa: 52.0, liveBench: 62.4 }
  },

  // CODING MODELS
  {
    id: "qwen-coder-72b",
    name: "Qwen 2.5 Coder 72B",
    developer: "Alibaba",
    category: "coding",
    version: "v2.5",
    context: "128k",
    parameters: "72B Coder",
    license: "Apache-2.0",
    hardware: "2x NVIDIA H100 (80GB)",
    vision: false,
    reasoning: false,
    coding: true,
    toolCalling: true,
    functionCalling: true,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "82 t/s",
    memory: "140 GB",
    benchmarks: { mmlu: 85.0, humanEval: 91.0, gpqa: 54.0, liveBench: 65.0 }
  },

  // SPEECH MODELS
  {
    id: "whisper-turbo",
    name: "Whisper Turbo",
    developer: "OpenAI",
    category: "speech",
    version: "v3-Turbo",
    context: "30s Audio Chunks",
    parameters: "800M",
    license: "MIT",
    hardware: "1x NVIDIA T4 (16GB)",
    vision: false,
    reasoning: false,
    coding: false,
    toolCalling: false,
    functionCalling: false,
    multilingual: true,
    pricing: "Free (Self-Hosted)",
    speed: "Instant Transcription",
    memory: "2.4 GB",
    benchmarks: { mmlu: 0, humanEval: 0, gpqa: 0, liveBench: 0 }
  },

  // IMAGE MODELS
  {
    id: "flux-1-dev",
    name: "FLUX.1 Dev",
    developer: "Black Forest Labs",
    category: "image",
    version: "v1.0",
    context: "N/A (Latent Diffusion)",
    parameters: "12B",
    license: "FLUX.1 Non-Commercial",
    hardware: "1x NVIDIA RTX 4090 (24GB)",
    vision: false,
    reasoning: false,
    coding: false,
    toolCalling: false,
    functionCalling: false,
    multilingual: false,
    pricing: "Free (Self-Hosted)",
    speed: "8s / Image",
    memory: "24 GB",
    benchmarks: { mmlu: 0, humanEval: 0, gpqa: 0, liveBench: 0 }
  },

  // VIDEO MODELS
  {
    id: "cogvideo-x",
    name: "CogVideoX",
    developer: "Tsinghua University",
    category: "video",
    version: "v2.0",
    context: "N/A (Sora-Like DiT)",
    parameters: "5B",
    license: "Apache-2.0",
    hardware: "1x NVIDIA H100 (80GB)",
    vision: false,
    reasoning: false,
    coding: false,
    toolCalling: false,
    functionCalling: false,
    multilingual: false,
    pricing: "Free (Self-Hosted)",
    speed: "45s / Video Clip",
    memory: "40 GB",
    benchmarks: { mmlu: 0, humanEval: 0, gpqa: 0, liveBench: 0 }
  }
];

export default function ModelsLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedModelsForCompare, setSelectedModelsForCompare] = useState<string[]>([]);
  const [deployModel, setDeployModel] = useState<Model | null>(null);
  
  // Model Filter logic
  const filteredModels = useMemo(() => {
    return MODELS.filter((model) => {
      const matchesSearch =
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.developer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "all" || model.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Compare Toggle Handler
  const handleToggleCompare = (id: string) => {
    setSelectedModelsForCompare((prev) => {
      if (prev.includes(id)) {
        return prev.filter((mId) => mId !== id);
      }
      if (prev.length >= 4) return prev; // Limit comparison to 4 models
      return [...prev, id];
    });
  };

  const comparedModels = useMemo(() => {
    return MODELS.filter((m) => selectedModelsForCompare.includes(m.id));
  }, [selectedModelsForCompare]);

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white pt-32 pb-24 px-6 relative select-none">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* HERO */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Registry Workspace</span>
            <h1 className="text-[52px] sm:text-[72px] font-black tracking-[-0.06em] leading-[0.95] text-slate-900 flex flex-col">
              <span>Every AI Model.</span>
              <span className="opacity-60 font-black">One Platform.</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Deploy, benchmark, compare, and manage the world&apos;s leading open-weights models and hosted APIs directly from your private infrastructure environment.
            </p>
            <div className="flex gap-3 items-center justify-center pt-2">
              <a href="#browse" className="rounded-full bg-slate-900 text-white text-xs font-bold px-6 py-2.5 hover:bg-slate-800 transition-colors">
                Browse Registry
              </a>
              <a href="#compare" className="rounded-full border border-slate-200 bg-white text-slate-900 text-xs font-bold px-6 py-2.5 hover:bg-slate-50 transition-colors">
                Compare Matrix
              </a>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* SEARCH & FILTERS CONTROLS */}
          <div id="browse" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search input */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 'Qwen', 'Vision', 'Llama 3.3', 'Speech'..."
                  className="w-full bg-slate-50 border border-slate-250 rounded-full py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-slate-450 text-slate-800 font-semibold"
                />
              </div>

              {/* Category switches */}
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                {[
                  { id: "all", label: "All Models" },
                  { id: "open-source", label: "Open LLMs" },
                  { id: "api", label: "API Models" },
                  { id: "vision", label: "Vision" },
                  { id: "coding", label: "Coding" },
                  { id: "speech", label: "Speech" },
                  { id: "image", label: "Image / Diffusion" },
                  { id: "video", label: "Video" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-4 py-1.5 transition-colors border ${
                      selectedCategory === cat.id
                        ? "bg-slate-900 border-slate-950 text-white"
                        : "bg-slate-50 border-slate-200/60 text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* MODEL CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModels.map((model) => (
                <div
                  key={model.id}
                  className="group p-6 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.015)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{model.developer}</span>
                        <span className="text-[9px] text-slate-400">• v{model.version}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        model.category === "api"
                          ? "bg-amber-500/10 text-amber-600 border border-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                      }`}>
                        {model.category === "api" ? "PROPRIETARY API" : "OPEN WEIGHTS"}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="text-base font-black text-slate-900 tracking-tight">{model.name}</h3>
                      <p className="text-[10px] text-slate-400 font-bold mt-1">Context Length: {model.context} • Size: {model.parameters}</p>
                    </div>

                    {/* Capability Indicators */}
                    <div className="flex flex-wrap gap-1.5">
                      {model.vision && <span className="bg-slate-50 px-2 py-0.5 rounded text-[9px] font-bold text-slate-650 flex items-center gap-0.5"><Eye className="h-3 w-3" /> Vision</span>}
                      {model.reasoning && <span className="bg-slate-50 px-2 py-0.5 rounded text-[9px] font-bold text-slate-650 flex items-center gap-0.5"><Brain className="h-3 w-3" /> Reasoning</span>}
                      {model.coding && <span className="bg-slate-50 px-2 py-0.5 rounded text-[9px] font-bold text-slate-650 flex items-center gap-0.5"><Code className="h-3 w-3" /> Coding</span>}
                      {model.toolCalling && <span className="bg-slate-50 px-2 py-0.5 rounded text-[9px] font-bold text-slate-650">Tool Calling</span>}
                    </div>

                    {/* Hardware Recommendation */}
                    <div className="p-3 bg-slate-50/50 border border-slate-100 rounded-lg space-y-1">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Recommended Hardware</span>
                      <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <Cpu className="h-3.5 w-3.5 text-slate-400" />
                        {model.hardware}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100/80 flex items-center justify-between gap-2 text-xs font-bold">
                    <button
                      onClick={() => handleToggleCompare(model.id)}
                      className={`px-3 py-1.5 rounded-full border transition-colors ${
                        selectedModelsForCompare.includes(model.id)
                          ? "bg-slate-900 border-slate-950 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {selectedModelsForCompare.includes(model.id) ? "Selected" : "Compare"}
                    </button>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setDeployModel(model)}
                        className="bg-slate-900 text-white hover:bg-slate-800 px-4 py-1.5 rounded-full transition-colors"
                      >
                        Deploy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* INTERACTIVE COMPARISON MATRIX SECTION */}
          {selectedModelsForCompare.length > 0 && (
            <section id="compare" className="scroll-mt-24 p-8 bg-slate-900 text-white rounded-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">Interactive Comparison Matrix</h3>
                  <p className="text-xs text-slate-500">Selected up to 4 models. Compare metrics side-by-side</p>
                </div>
                <button
                  onClick={() => setSelectedModelsForCompare([])}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Clear Selection
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {comparedModels.map((model) => (
                  <div key={model.id} className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-4">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">{model.developer}</span>
                      <h4 className="text-sm font-black text-slate-200 mt-0.5">{model.name}</h4>
                    </div>

                    <hr className="border-slate-900" />

                    <div className="space-y-3 text-xs font-semibold">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Inference Speed</span>
                        <span className="text-emerald-400 font-bold font-mono">{model.speed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Required VRAM</span>
                        <span className="text-slate-300 font-bold font-mono">{model.memory}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Context Window</span>
                        <span className="text-slate-300 font-bold font-mono">{model.context}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">MMLU (Benchmark)</span>
                        <span className="text-slate-200 font-black">{model.benchmarks.mmlu}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">HumanEval Code</span>
                        <span className="text-slate-200 font-black">{model.benchmarks.humanEval}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* DYNAMIC BENCHMARK TELEMETRY */}
          <section className="p-6 bg-slate-50/50 border border-slate-100 rounded-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Benchmark Performance Telemetry</h3>
                <p className="text-xs text-slate-500">Standardized verification rankings (MMLU vs GPQA vs HumanEval)</p>
              </div>
              <span className="text-[10px] font-mono text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded">VERIFIED SCORES</span>
            </div>
            
            <div className="space-y-4">
              {[
                { name: "DeepSeek R1", value: 92.4, color: "bg-slate-900" },
                { name: "OpenAI GPT-5", value: 94.0, color: "bg-slate-900" },
                { name: "Claude 4 Sonnet", value: 93.5, color: "bg-slate-900" },
                { name: "Llama 3.3 Instruct", value: 89.0, color: "bg-slate-900" },
                { name: "Qwen 3 Preview", value: 88.2, color: "bg-slate-900" }
              ].map((bench) => (
                <div key={bench.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{bench.name}</span>
                    <span>{bench.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div style={{ width: `${bench.value}%` }} className={`h-full ${bench.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI MODEL RECOMMENDER WIDGET */}
          <section className="p-8 bg-slate-900 text-white rounded-2xl text-center space-y-6">
            <h3 className="text-xl font-black tracking-tight">Need a customized architecture recommendation?</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed font-semibold">
              Our dynamic registry index recommends the perfect weights setup matching your computing budget, security compliance directives, and vertical workloads.
            </p>
            <div>
              <button
                onClick={() => setDeployModel(MODELS[2])} // Preselect DeepSeek R1 for recommendation demo
                className="rounded-full bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold px-6 py-2.5 transition-colors"
              >
                Analyze Workload Requirements
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* ONE-CLICK DEPLOY DRAWER MODAL */}
      {deployModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-slate-100 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-450 block">Deployment Template</span>
                <h4 className="text-sm font-bold text-slate-900">{deployModel.name}</h4>
              </div>
              <button onClick={() => setDeployModel(null)} className="text-slate-400 hover:text-slate-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs font-semibold text-slate-700">
              <div className="space-y-1.5">
                <span className="text-slate-500">Cluster Launch Command (Ollama / vLLM compatible)</span>
                <div className="font-mono text-xs text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2 flex justify-between items-center gap-4">
                  <span className="truncate">prism run deploy --model {deployModel.id} --hardware local-gpu</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`prism run deploy --model ${deployModel.id} --hardware local-gpu`);
                    }}
                    className="text-slate-500 hover:text-slate-350 shrink-0"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-2 leading-relaxed">
                <h5 className="text-slate-900 font-bold text-[11px] uppercase tracking-wider">Required Node Configuration</h5>
                <p className="text-[11px] text-slate-500">
                  Allocating {deployModel.memory} VRAM. Launching kubernetes daemon service ports inside your private cloud network. Ensure connection latency parameters are monitored.
                </p>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setDeployModel(null)}
                  className="flex-1 rounded-full border border-slate-200 py-2.5 hover:bg-slate-50 text-slate-700 transition-colors"
                >
                  Close Template
                </button>
                <a
                  href="/demo"
                  className="flex-1 rounded-full bg-slate-900 text-white py-2.5 hover:bg-slate-800 transition-colors block text-center"
                >
                  Launch in Console
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
