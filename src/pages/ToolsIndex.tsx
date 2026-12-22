import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  LineChart,
  Users,
  ClipboardList,
  BarChart3,
  GitBranch,
  Calendar,
  AlertTriangle,
  CheckSquare,
  HeartPulse,
  MessageSquare,
  Target,
  ArrowRight,
  Search,
  ShieldCheck,
  BookOpen,
  Bug,
  Calculator,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Methodology = "agile" | "scrum" | "lean" | "pmp" | "devops";
type Phase = "initiation" | "planning" | "execution" | "monitoring" | "review-close";

interface ToolEntry {
  title: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  href: string;
  methodology: Methodology[];
  phase: Phase[];
  native?: boolean;
}

const METHODOLOGY_NAMES: Record<Methodology, string> = {
  agile: "Agile",
  scrum: "Scrum",
  lean: "Lean",
  pmp: "PMP®",
  devops: "DevOps",
};

const PHASE_NAMES: Record<Phase, string> = {
  initiation: "Initiation",
  planning: "Planning",
  execution: "Execution",
  monitoring: "Monitoring",
  "review-close": "Review & Close",
};

const tools: ToolEntry[] = [
  { title: "Ruvi — PM, Agile & Delivery CV Studio", desc: "Free ATS-tested CV builder curated for Project Managers, Agile Coaches, Scrum Masters, Delivery/Service Managers & SAP roles — real PDF & DOCX.", icon: BookOpen, href: "/ruvi", methodology: ["pmp", "agile"], phase: ["initiation", "planning"], native: true },
  { title: "Resume vs. Job Match Checker", desc: "Compare your resume against any job description locally to get an instant % keyword match score and missing-skills list.", icon: Target, href: "/tools/resume-match", methodology: ["pmp", "agile"], phase: ["planning"] },
  { title: "Aligile Maturity Assessment", desc: "Score your team across all 6 Aligile Pillars (L1–L4) with a live Radar Chart and 90-day rollout gaps.", icon: Sparkles, href: "/tools/aligile-maturity", methodology: ["agile", "scrum"], phase: ["initiation", "monitoring", "review-close"] },
  { title: "PMP® Earned Value (EVM) Calculator", desc: "Calculate CPI, SPI, CV, SV, EAC, ETC, VAC, and TCPI with instant budget and schedule health alerts.", icon: Calculator, href: "/tools/evm-calculator", methodology: ["pmp"], phase: ["monitoring"] },
  { title: "RAID Log & 5×5 Risk Matrix", desc: "Track Risks, Assumptions, Issues & Dependencies on a live 5×5 heatmap with 1-click CSV export.", icon: ShieldAlert, href: "/tools/raid-matrix", methodology: ["pmp", "agile"], phase: ["initiation", "planning", "monitoring"] },
  { title: "MoSCoW Prioritization Board", desc: "Prioritize scope into Must / Should / Could / Won't Have with the DSDM 60% Must-Have guardrail.", icon: CheckSquare, href: "/tools/moscow", methodology: ["pmp", "agile"], phase: ["planning"] },
  { title: "Velocity Calculator", desc: "Track sprint velocity, compute averages, and forecast backlog completion.", icon: TrendingUp, href: "/tools/velocity", methodology: ["agile", "scrum"], phase: ["monitoring"] },
  { title: "Burndown Chart", desc: "Generate ideal vs. actual burndown charts and export as PNG for standups.", icon: LineChart, href: "/tools/burndown", methodology: ["agile", "scrum"], phase: ["execution", "monitoring"] },
  { title: "Sprint Capacity", desc: "Calculate team capacity with per-member PTO, meetings, and focus factor.", icon: Users, href: "/tools/capacity", methodology: ["agile", "scrum"], phase: ["planning"] },
  { title: "Planning Poker", desc: "Estimate collaboratively with Fibonacci cards, reveal results, and build consensus.", icon: ClipboardList, href: "/tools/planning-poker", methodology: ["agile", "scrum"], phase: ["planning"] },
  { title: "WSJF Calculator", desc: "Prioritise backlog items by economic value per unit of effort (Weighted Shortest Job First).", icon: BarChart3, href: "/tools/wsjf", methodology: ["agile", "lean"], phase: ["planning"] },
  { title: "Cost of Delay Calculator", desc: "Quantify the economic impact of delaying features across three dimensions.", icon: Calendar, href: "/tools/cost-of-delay", methodology: ["agile", "lean"], phase: ["planning"] },
  { title: "Effort vs. Impact Matrix", desc: "Plot initiatives on a 2×2 grid to identify quick wins and avoid low-value work.", icon: AlertTriangle, href: "/tools/effort-impact", methodology: ["agile", "pmp"], phase: ["planning"] },
  { title: "User Story Map", desc: "Visualise the user journey across activities and organise stories by priority.", icon: GitBranch, href: "/tools/story-map", methodology: ["agile", "scrum"], phase: ["planning"] },
  { title: "WIP Limit Calculator", desc: "Calculate optimal WIP limits using Little's Law and flow efficiency.", icon: ClipboardList, href: "/tools/wip-limit", methodology: ["agile", "lean"], phase: ["execution", "monitoring"] },
  { title: "Lead Time Scatterplot", desc: "Plot lead times over time with percentile lines (P50, P85, P95) and export as PNG.", icon: BarChart3, href: "/tools/lead-time-scatter", methodology: ["agile", "lean"], phase: ["monitoring"] },
  { title: "Value Stream Mapping", desc: "Map end-to-end processes, measure process/wait time, and calculate flow efficiency.", icon: GitBranch, href: "/tools/value-stream", methodology: ["lean"], phase: ["planning", "monitoring"] },
  { title: "Cycle Time vs. Lead Time", desc: "Compare active working time against total delivery time to measure flow efficiency.", icon: Calendar, href: "/tools/cycle-vs-lead", methodology: ["agile", "lean"], phase: ["monitoring"] },
  { title: "Blockers & Impediments Log", desc: "Track, manage, and analyse blockers that slow down delivery.", icon: AlertTriangle, href: "/tools/blocker-log", methodology: ["agile", "scrum"], phase: ["execution", "monitoring"] },
  { title: "RACI Chart Generator", desc: "Define roles and responsibilities with Responsible, Accountable, Consulted, Informed.", icon: CheckSquare, href: "/tools/raci", methodology: ["pmp"], phase: ["planning"] },
  { title: "Dependencies Matrix", desc: "Map dependency relationships between work items — blocks, blocked-by, related.", icon: GitBranch, href: "/tools/dependencies", methodology: ["pmp"], phase: ["planning"] },
  { title: "Stakeholder Salience Model", desc: "Classify stakeholders by Power, Legitimacy, and Urgency to tailor engagement.", icon: Users, href: "/tools/stakeholder-salience", methodology: ["pmp"], phase: ["initiation", "planning"] },
  { title: "Team Health Check", desc: "Run a radar health check across morale, workload, collaboration, and safety.", icon: HeartPulse, href: "/tools/team-health", methodology: ["agile", "scrum"], phase: ["monitoring", "review-close"] },
  { title: "OKR Tracker", desc: "Set Objectives and Key Results and track progress toward quarterly goals.", icon: Target, href: "/tools/okr-tracker", methodology: ["agile"], phase: ["planning", "monitoring"] },
  { title: "Definition of Done Checklist", desc: "Maintain a non-negotiable quality gate for every sprint increment.", icon: ShieldCheck, href: "/tools/definition-of-done", methodology: ["agile", "scrum"], phase: ["execution", "review-close"] },
  { title: "Decision Log", desc: "Record architectural and governance decisions, rationale, and accountable owners.", icon: ClipboardList, href: "/tools/decision-log", methodology: ["pmp", "agile"], phase: ["execution", "monitoring"] },
  { title: "Lessons Learned Register", desc: "Capture project insights, root causes, and repeatable improvements across phases.", icon: BookOpen, href: "/tools/lessons-learned", methodology: ["pmp", "agile"], phase: ["review-close"] },
  { title: "Escaped Defects Tracker", desc: "Measure post-release quality leaks and trend defect escape rates across sprints.", icon: Bug, href: "/tools/escaped-defects", methodology: ["agile", "devops"], phase: ["monitoring", "review-close"] },
  { title: "Sprint Review Feedback Collector", desc: "Gather structured stakeholder feedback during sprint reviews and map next actions.", icon: MessageSquare, href: "/tools/sprint-review-feedback", methodology: ["agile", "scrum"], phase: ["review-close"] },
  { title: "Impact Mapping", desc: "Map strategic goals to actors, impacts, and deliverables for outcome-driven delivery.", icon: Target, href: "/tools/impact-mapping", methodology: ["agile"], phase: ["initiation", "planning"] },
  { title: "Persona Generator", desc: "Create data-driven user personas based on role, goals, behaviours, and context.", icon: Users, href: "/tools/persona-generator", methodology: ["agile", "pmp"], phase: ["initiation"] },
  { title: "Product Roadmap Timeline", desc: "Visualise themes, epics, and releases on a monthly timeline with swimlanes.", icon: Calendar, href: "/tools/roadmap-timeline", methodology: ["agile", "pmp"], phase: ["planning"] },
  { title: "DORA Metrics Dashboard", desc: "Track Deployment Frequency, Lead Time, MTTR, and Change Failure Rate.", icon: BarChart3, href: "/tools/dora-metrics", methodology: ["agile", "devops"], phase: ["monitoring"] },
  { title: "Communication Plan", desc: "Define stakeholder audiences, channels, frequency, and owners for project comms.", icon: MessageSquare, href: "/tools/communication-plan", methodology: ["pmp"], phase: ["initiation", "planning"] },
];

const ALL_METHODOLOGIES: Methodology[] = ["agile", "scrum", "lean", "pmp", "devops"];
const ALL_PHASES: Phase[] = ["initiation", "planning", "execution", "monitoring", "review-close"];

const ToolsIndex = () => {
  const [methodFilter, setMethodFilter] = useState<Methodology | null>(null);
  const [phaseFilter, setPhaseFilter] = useState<Phase | null>(null);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    document.title = "32 Free Agile & PMP® Tools — Syed Imon Rizvi";
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (methodFilter && !t.methodology.includes(methodFilter)) return false;
      if (phaseFilter && !t.phase.includes(phaseFilter)) return false;
      if (q && !`${t.title} ${t.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [methodFilter, phaseFilter, query]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-28 pb-24 md:pt-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mb-12"
          >
            <p className="eyebrow mb-3">Open Enterprise Suite · Zero Sign-Ups</p>
            <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
              32 Agile &amp; PMP® Practitioner Tools
            </h1>
            <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
              Privacy-first, browser-based calculators, governance logs, and delivery frameworks built for Scrum Masters, Project Managers, and Enterprise Agile Leaders.
            </p>
          </motion.div>

          {/* Filter Card */}
          <div className="editorial-card p-5 md:p-6 mb-10 space-y-4">
            <div className="grid md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 relative">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 32 tools (e.g., Aligile, EVM, RAID, MoSCoW, DORA)..."
                  aria-label="Search Agile tools"
                  className="w-full pl-10 pr-4 py-2.5 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground font-sans focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                />
              </div>

              <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMethodFilter(null)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    methodFilter === null
                      ? "bg-[hsl(222,28%,8%)] text-white"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {ALL_METHODOLOGIES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethodFilter(methodFilter === m ? null : m)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      methodFilter === m
                        ? "bg-[hsl(222,28%,8%)] text-white"
                        : "bg-muted/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {METHODOLOGY_NAMES[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/70">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhaseFilter(null)}
                  className={`px-3 py-1 rounded-sm text-xs font-medium font-sans transition-colors ${
                    phaseFilter === null
                      ? "bg-[hsl(40,54%,40%)] text-white"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All Phases
                </button>
                {ALL_PHASES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPhaseFilter(phaseFilter === p ? null : p)}
                    className={`px-3 py-1 rounded-sm text-xs font-medium font-sans transition-colors ${
                      phaseFilter === p
                        ? "bg-[hsl(40,54%,40%)] text-white"
                        : "bg-muted/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {PHASE_NAMES[p]}
                  </button>
                ))}
              </div>

              <p className="text-xs text-muted-foreground font-sans">
                Showing <strong className="text-foreground">{filtered.length}</strong> of {tools.length} live tools
              </p>
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t) => {
              const cardInner = (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-gold-dark group-hover:bg-[hsl(222,28%,8%)] group-hover:text-[hsl(42,56%,62%)] transition-colors">
                        <t.icon size={18} />
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {t.methodology.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 rounded-sm bg-muted text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/75 font-sans"
                          >
                            {METHODOLOGY_NAMES[m]}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-foreground group-hover:text-gold-dark transition-colors">
                      {t.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground font-sans leading-relaxed">
                      {t.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-foreground group-hover:text-gold-dark transition-colors">
                    <span>Launch Tool</span>
                    <ArrowRight size={13} />
                  </div>
                </>
              );
              return t.native ? (
                <a
                  key={t.href}
                  href={t.href}
                  className="editorial-card-hover p-6 flex flex-col justify-between gap-5 group"
                >
                  {cardInner}
                </a>
              ) : (
                <Link
                  key={t.href}
                  to={t.href}
                  className="editorial-card-hover p-6 flex flex-col justify-between gap-5 group"
                >
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ToolsIndex;
