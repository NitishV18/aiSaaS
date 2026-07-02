import React from "react";
import {
  Globe,
  MessageSquare,
  Users,
  BookOpen,
  FolderOpen,
  Layers,
  Database,
  Terminal,
  Grid,
  FileCode2,
  Workflow
} from "lucide-react";

const SlackIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const INTEGRATIONS = [
  { name: "Website Chat widget", icon: Globe, category: "Channels" },
  { name: "WhatsApp", icon: MessageSquare, category: "Channels" },
  { name: "Slack Integration", icon: SlackIcon, category: "Channels" },
  { name: "Microsoft Teams", icon: Users, category: "Channels" },
  { name: "Notion Wiki", icon: BookOpen, category: "Knowledge" },
  { name: "Google Drive", icon: FolderOpen, category: "Knowledge" },
  { name: "Confluence Docs", icon: Layers, category: "Knowledge" },
  { name: "SharePoint Server", icon: Database, category: "Knowledge" },
  { name: "REST API Endpoint", icon: Terminal, category: "Developers" },
  { name: "CRM Connectors", icon: Grid, category: "Operations" },
  { name: "ERP Systems", icon: FileCode2, category: "Operations" },
  { name: "Webhook Pipelines", icon: Workflow, category: "Developers" },
];

export default function Integrations() {
  return (
    <section className="w-full py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Connections
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Unified Integrations Ecosystem
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Train your private model directly from existing sources and sync updates in real-time.
          </p>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {INTEGRATIONS.map((integration) => {
            const Icon = integration.icon;
            return (
              <div
                key={integration.name}
                className="group flex flex-col items-center justify-center p-6 bg-white border border-slate-100 rounded-xl hover:border-slate-200 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.01)]"
              >
                <div className="h-12 w-12 rounded-full bg-slate-50 border border-slate-100/60 flex items-center justify-center text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-bold text-slate-800 text-center tracking-tight leading-tight">
                  {integration.name}
                </span>
                <span className="mt-1 text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  {integration.category}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
