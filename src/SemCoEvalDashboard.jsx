import React, { useState } from "react";
import {
  LayoutDashboard,
  Database,
  Cpu,
  Server,
  FileBarChart2,
  Settings,
  Search,
  Bell,
  Plus,
  Star,
  Play,
  ChevronDown,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

/**
 * SemCoEval-style admin dashboard
 * Pages: Reports (dashboard), Datasets, Models, Providers — all in card/grid layout
 * Single-file React component, Tailwind classes only, lucide-react icons, recharts charts.
 */

// ---------- Shared design tokens ----------
const NAVY = "#101828"; // sidebar background
const NAVY_ACTIVE = "#1D4ED8"; // active nav pill

const NAV_ITEMS = [
  { key: "reports", label: "Reports", icon: FileBarChart2 },
  { key: "datasets", label: "Datasets", icon: Database },
  { key: "models", label: "Models", icon: Cpu },
  { key: "providers", label: "Providers", icon: Server },
];

// ---------- Sample data ----------
const DATASET_CATEGORIES = ["All", "Agents", "Coding", "General", "RAG", "Finance", "Healthcare"];

const DATASETS = [
  {
    id: 1,
    category: "Agents",
    featured: true,
    name: "Hermes Autonomous Tool & Workflow Suite",
    description:
      "Evaluates multi-step tool calling, nested JSON schema generation, error recovery, and complex workflow execution without human interference.",
    stats: [
      ["Questions", "420"],
      ["Language", "English / JSON"],
      ["Difficulty", "Expert"],
      ["Version", "v3.2 Official"],
      ["Maintainer", "Nous Research / Semco Labs"],
    ],
  },
  {
    id: 2,
    category: "Coding",
    featured: true,
    name: "SWE-bench Verified Software Engineer Suite",
    description:
      "Measures AI model ability to independently read a codebase, diagnose bug reports, run local unit tests, and commit working patches.",
    stats: [
      ["Questions", "500"],
      ["Language", "Python / JS / TS"],
      ["Difficulty", "Expert"],
      ["Version", "2026.2 Verified"],
      ["Maintainer", "Open Source AI Labs"],
    ],
  },
  {
    id: 3,
    category: "General",
    featured: false,
    name: "MMLU-Pro Reasoning Subset",
    description:
      "Broad academic and professional knowledge benchmark spanning law, medicine, and the sciences, professional-difficulty subset.",
    stats: [
      ["Questions", "12,000"],
      ["Language", "English"],
      ["Difficulty", "Advanced"],
      ["Version", "v1.4"],
      ["Maintainer", "Semco Labs"],
    ],
  },
  {
    id: 4,
    category: "RAG",
    featured: true,
    name: "Quarterly Knowledge Assistant Set",
    description:
      "Ground-truth QA pairs for retrieval-augmented factual accuracy against the internal knowledge base.",
    stats: [
      ["Questions", "350"],
      ["Language", "English"],
      ["Difficulty", "Intermediate"],
      ["Version", "2026.1"],
      ["Maintainer", "Internal Platform Team"],
    ],
  },
  {
    id: 5,
    category: "Finance",
    featured: false,
    name: "Earnings Call Q&A Bench",
    description:
      "Numerical reasoning and summarization over transcribed earnings calls and financial filings.",
    stats: [
      ["Questions", "610"],
      ["Language", "English"],
      ["Difficulty", "Expert"],
      ["Version", "v2.0"],
      ["Maintainer", "FinBench Consortium"],
    ],
  },
  {
    id: 6,
    category: "Healthcare",
    featured: false,
    name: "Clinical Note Summarization Set",
    description:
      "De-identified clinical notes paired with reference summaries for accuracy and safety scoring.",
    stats: [
      ["Questions", "890"],
      ["Language", "English"],
      ["Difficulty", "Expert"],
      ["Version", "v1.1"],
      ["Maintainer", "MedEval Group"],
    ],
  },
];

const MODEL_CATEGORIES = ["All", "Tool Calling", "Vision", "Coding", "Reasoning"];

const MODELS = [
  {
    id: 1,
    provider: "Together AI",
    tag: "v3.0-Llama3.3-fine-tuned",
    name: "Hermes 3 - 70B Agent",
    description:
      "State-of-the-art open source autonomous agent model engineered by Nous Research. Exceptional at multi-step tool calling, API integration, and workflow orchestration without human intervention.",
    pills: ["Tool Calling", "Autonomous Agent", "Reasoning", "JSON Mode"],
    metrics: [
      ["CONTEXT", "128k tokens"],
      ["PRICE", "$0.70 / 1M tokens"],
      ["SPEED", "Ultra Fast (85 t/s)"],
      ["ACCURACY", "94.8%"],
    ],
  },
  {
    id: 2,
    provider: "Anthropic",
    tag: "2024-10-22-v2",
    name: "Claude 3.5 Sonnet Agent v2",
    description:
      "Industry leading commercial model for complex logic, multi-document synthesis, and dependable autonomous task execution.",
    pills: ["Tool Calling", "Deep Reasoning", "Vision", "Coding"],
    metrics: [
      ["CONTEXT", "200k tokens"],
      ["PRICE", "$3.00 / 1M tokens"],
      ["SPEED", "Fast (55 t/s)"],
      ["ACCURACY", "95.4%"],
    ],
  },
  {
    id: 3,
    provider: "OpenAI",
    tag: "2024-11-20-o",
    name: "GPT-4o Reasoning",
    description:
      "General-purpose multimodal model balancing reasoning depth, coding ability, and response latency for high-volume workloads.",
    pills: ["Vision", "Coding", "Reasoning"],
    metrics: [
      ["CONTEXT", "128k tokens"],
      ["PRICE", "$2.50 / 1M tokens"],
      ["SPEED", "Fast (60 t/s)"],
      ["ACCURACY", "93.1%"],
    ],
  },
  {
    id: 4,
    provider: "OpenRouter",
    tag: "v2.5-Pro",
    name: "Gemini 2.5 Pro Agent",
    description:
      "Long-context multimodal model tuned for grounded retrieval, tool use, and dependable structured output.",
    pills: ["Tool Calling", "Vision", "Reasoning"],
    metrics: [
      ["CONTEXT", "1M tokens"],
      ["PRICE", "$1.25 / 1M tokens"],
      ["SPEED", "Fast (58 t/s)"],
      ["ACCURACY", "94.0%"],
    ],
  },
];

const PROVIDERS = [
  {
    id: 1,
    initial: "O",
    name: "OpenAI",
    description: "Industry benchmark provider offering GPT-4o, o1-reasoning, and embedded functions.",
    models: 8,
    apiKey: "sk-proj-****************8f91",
    status: "Connected",
  },
  {
    id: 2,
    initial: "T",
    name: "Together AI (Nous / Hermes)",
    description: "High-performance infrastructure hosting Hermes-Agent, Llama 3.3, and DeepSeek weights.",
    models: 14,
    apiKey: "tog-api-****************9a0c",
    status: "Connected",
  },
  {
    id: 3,
    initial: "A",
    name: "Anthropic",
    description: "Safety-first reasoning models including Claude 3.5 Sonnet and Opus optimized for long context.",
    models: 5,
    apiKey: "ant-key-****************4b22",
    status: "Connected",
  },
  {
    id: 4,
    initial: "G",
    name: "Groq Cloud",
    description: "Ultra-low latency inference for open-weight models, tuned for real-time agent workloads.",
    models: 6,
    apiKey: "gsk-key-****************7c10",
    status: "Connected",
  },
  {
    id: 5,
    initial: "R",
    name: "OpenRouter",
    description: "Unified routing layer across dozens of hosted providers with automatic fallback.",
    models: 22,
    apiKey: "or-key-****************2d55",
    status: "Connected",
  },
  {
    id: 6,
    initial: "G",
    name: "Google Gemini",
    description: "Long-context multimodal models with native grounding and tool-use support.",
    models: 4,
    apiKey: "gem-key-****************9f03",
    status: "Disconnected",
  },
];

const SCORE_TREND = [
  { month: "Feb", score: 78 },
  { month: "Mar", score: 81 },
  { month: "Apr", score: 80 },
  { month: "May", score: 85 },
  { month: "Jun", score: 88 },
  { month: "Jul", score: 91 },
];

const MODEL_COMPARISON = [
  { name: "Hermes 3", score: 94.8 },
  { name: "Claude 3.5", score: 95.4 },
  { name: "GPT-4o", score: 93.1 },
  { name: "Gemini 2.5", score: 94.0 },
];

const DATASET_SPLIT = [
  { name: "Featured", value: 3, color: "#2563EB" },
  { name: "Standard", value: 3, color: "#93C5FD" },
];

// ---------- Small building blocks ----------

function PageHeader({ title, subtitle, ctaLabel, ctaIcon: CtaIcon = Plus }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>
      {ctaLabel && (
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
          <CtaIcon size={16} strokeWidth={2.5} />
          {ctaLabel}
        </button>
      )}
    </div>
  );
}

function CategoryPills({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {categories.map((c) => {
        const isActive = c === active;
        return (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
              isActive
                ? "bg-blue-600 border-blue-600 text-white"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative w-full max-w-sm mb-6">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
      />
    </div>
  );
}

// ---------- Datasets: card grid ----------

function DatasetCard({ item }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex rounded-md bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1">
          {item.category}
        </span>
        {item.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-700 text-xs font-medium px-2.5 py-1">
            <Star size={12} className="fill-amber-500 text-amber-500" />
            Featured
          </span>
        )}
      </div>
      <h3 className="font-semibold text-slate-900 mb-1.5">{item.name}</h3>
      <p className="text-sm text-slate-500 mb-4 flex-1">{item.description}</p>
      <div className="rounded-lg bg-slate-50 divide-y divide-slate-200 mb-4">
        {item.stats.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between px-3.5 py-2 text-sm">
            <span className="text-slate-500">{label}</span>
            <span className="font-medium text-slate-800">{value}</span>
          </div>
        ))}
      </div>
      <button className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
        <Play size={14} className="fill-white" />
        Use
      </button>
    </div>
  );
}

function DatasetsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = DATASETS.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || d.category === category)
  );

  return (
    <div>
      <PageHeader
        title="Datasets"
        subtitle="Benchmark datasets and custom tests"
        ctaLabel="Upload"
      />
      <CategoryPills categories={DATASET_CATEGORIES} active={category} onSelect={setCategory} />
      <div className="grid grid-cols-2 gap-5">
        {filtered.map((item) => (
          <DatasetCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

// ---------- Models: card grid ----------

function ModelCard({ item }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex rounded-md bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1">
          {item.provider}
        </span>
        <span className="text-xs text-slate-400">{item.tag}</span>
      </div>
      <h3 className="font-semibold text-slate-900 mb-1.5">{item.name}</h3>
      <p className="text-sm text-slate-500 mb-4 flex-1">{item.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {item.pills.map((p) => (
          <span key={p} className="rounded-md bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1">
            {p}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-slate-50 p-3.5 mb-4">
        {item.metrics.map(([label, value]) => (
          <div key={label}>
            <p className="text-[11px] font-medium text-slate-400 tracking-wide">{label}</p>
            <p className="text-sm font-medium text-slate-800">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Details
        </button>
        <button className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
          Test
        </button>
      </div>
    </div>
  );
}

function ModelsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = MODELS.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || m.pills.includes(category))
  );

  return (
    <div>
      <PageHeader title="Models" subtitle="Browse available AI models" />
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <SearchBar value={search} onChange={setSearch} placeholder="Search models..." />
        <div className="flex flex-wrap gap-2">
          {MODEL_CATEGORIES.map((c) => {
            const isActive = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {filtered.map((item) => (
          <ModelCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

// ---------- Providers: card grid ----------

function ProviderCard({ item }) {
  const connected = item.status === "Connected";
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="h-11 w-11 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
          {item.initial}
        </div>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
            connected ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {item.status}
        </span>
      </div>
      <h3 className="font-semibold text-slate-900 mb-1.5">{item.name}</h3>
      <p className="text-sm text-slate-500 mb-4 flex-1">{item.description}</p>
      <p className="text-sm mb-3">
        <span className="text-lg font-semibold text-blue-700">{item.models}</span>{" "}
        <span className="text-slate-500">Models</span>
      </p>
      <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 mb-4">
        <p className="text-[11px] font-medium text-slate-400 tracking-wide mb-1">API KEY</p>
        <p className="text-sm font-mono text-slate-700">{item.apiKey}</p>
      </div>
      <div className="flex gap-3">
        <button className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Configure
        </button>
        <button
          className={`flex-1 rounded-lg border py-2.5 text-sm font-medium ${
            connected
              ? "border-blue-600 text-blue-700 hover:bg-blue-50"
              : "border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          {connected ? "Disconnect" : "Connect"}
        </button>
      </div>
    </div>
  );
}

function ProvidersPage() {
  const [search, setSearch] = useState("");
  const filtered = PROVIDERS.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader title="Providers" subtitle="Manage AI service connections" ctaLabel="Add Provider" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search providers..." />
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((item) => (
          <ProviderCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

// ---------- Reports ----------

function StatCard({ label, value, delta, positive }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <span className="text-2xl font-semibold text-slate-900">{value}</span>
        <span
          className={`text-xs font-medium rounded-full px-2 py-0.5 ${
            positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          }`}
        >
          {delta}
        </span>
      </div>
    </div>
  );
}

function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Generated analysis and recommendations" />

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Total evaluations" value="1,284" delta="+12.4%" positive />
        <StatCard label="Datasets in use" value="6" delta="+1" positive />
        <StatCard label="Models tracked" value="4" delta="0" positive />
        <StatCard label="Avg. score" value="94.3" delta="+3.1 pts" positive />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-800 mb-4">Average score trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={SCORE_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-800 mb-4">Dataset mix</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={DATASET_SPLIT} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                {DATASET_SPLIT.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={24} iconType="circle" />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Accuracy by model</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={MODEL_COMPARISON}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={30} />
            <Tooltip />
            <Bar dataKey="score" fill="#2563EB" radius={[6, 6, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ---------- Shell: Sidebar + Header + Router ----------

function Sidebar({ active, onSelect }) {
  return (
    <aside className="w-60 shrink-0 flex flex-col py-5 px-3" style={{ backgroundColor: NAVY }}>
      <div className="flex items-center gap-2 px-3 mb-8">
        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
          S
        </div>
        <span className="text-white font-semibold text-[15px]">SemcoEval</span>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key)}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive ? "text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
              style={isActive ? { backgroundColor: NAVY_ACTIVE } : {}}
            >
              <Icon size={17} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="space-y-1 pt-4 border-t border-white/10">
        <button className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-white/5">
          <Settings size={17} />
          Settings
        </button>
      </div>
    </aside>
  );
}

function Header({ title }) {
  return (
    <header className="h-16 shrink-0 border-b border-slate-200 bg-white flex items-center justify-between px-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <LayoutDashboard size={15} />
        <span>Workspace</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-700 font-medium">{title}</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-blue-600" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
          <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold">
            NR
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium text-slate-800">Neha</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function SemCoEvalDashboard() {
  const [page, setPage] = useState("datasets");

  const pages = {
    reports: <ReportsPage />,
    datasets: <DatasetsPage />,
    models: <ModelsPage />,
    providers: <ProvidersPage />,
  };

  const titles = {
    reports: "Reports",
    datasets: "Datasets",
    models: "Models",
    providers: "Providers",
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans">
      <Sidebar active={page} onSelect={setPage} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={titles[page]} />
        <main className="flex-1 overflow-y-auto p-6">{pages[page]}</main>
      </div>
    </div>
  );
}
