import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { ArrowLeft, ArrowRight, Printer, RotateCcw, AlertTriangle, CheckCircle2 } from "lucide-react";

interface PillarQuestion {
  id: string;
  arabic: string;
  shortLabel: string;
  title: string;
  prompt: string;
  redFlag: string;
  recommendation: string;
}

const PILLARS: PillarQuestion[] = [
  {
    id: "taslim",
    arabic: "Taslīm → Yaqīn",
    shortLabel: "Wisdom",
    title: "Wisdom before Prescription",
    prompt: "Does your team understand *why* each ceremony and practice exists rather than blindly running rituals?",
    redFlag: "Ceremonies are executed as mechanical calendar rituals with little measurable purpose.",
    recommendation: "Audit every recurring meeting in Phase 1; document the exact problem each ceremony solves or retire it.",
  },
  {
    id: "yaqin",
    arabic: "Yaqīn",
    shortLabel: "Conviction",
    title: "Conviction as Collective Purpose",
    prompt: "Are sprints unified around shared user/business outcomes rather than fragmented ticket quotas?",
    redFlag: "Team members optimize for individual ticket closures instead of collective product outcomes.",
    recommendation: "Anchor every Sprint Goal to one measurable user outcome and review it at the start of Sprint Review.",
  },
  {
    id: "tasdiq",
    arabic: "Tasdīq",
    shortLabel: "Truth",
    title: "Truth over Assumptions",
    prompt: "Are delivery metrics, cycle times, and risks shared transparently—even when uncomfortable?",
    redFlag: "Status is polished verbally before leadership reviews while real bottlenecks stay hidden.",
    recommendation: "Publish live cycle time, defect escape, and blocker telemetry directly from the board—zero vanity slides.",
  },
  {
    id: "iqrar",
    arabic: "Iqrār",
    shortLabel: "Covenant",
    title: "Public Promise as Accountability",
    prompt: "Are sprint commitments and blockers visible covenants honored across engineering and leadership?",
    redFlag: "Silent scope creep and hidden side-work erode sprint predictability and trust.",
    recommendation: "Treat the Sprint Backlog as a mutual covenant; require explicit trade-offs for any mid-sprint addition.",
  },
  {
    id: "ada",
    arabic: "Adāʾ",
    shortLabel: "Integrity",
    title: "Integrity in Completion",
    prompt: "Is your Definition of Done non-negotiable (security, tests, docs) with zero 'code-complete' shortcuts?",
    redFlag: "Items are marked Done with known quality or testing gaps deferred to 'next sprint.'",
    recommendation: "Enforce a single, binary Definition of Done gate; track escaped defects openly every sprint.",
  },
  {
    id: "amal",
    arabic: "ʿAmal",
    shortLabel: "Action",
    title: "Meaningful Action",
    prompt: "Do retrospectives and increments result in real systemic improvements and tangible user value?",
    redFlag: "Retrospectives repeat the same complaints every month with no structural follow-through.",
    recommendation: "Limit each retrospective to 1–2 owned system experiments verified at the next sprint boundary.",
  },
];

const LEVELS = [
  { value: 1, code: "L1", name: "Compliant", desc: "Follows ceremonies on paper" },
  { value: 2, code: "L2", name: "Convicted", desc: "Understands the purpose" },
  { value: 3, code: "L3", name: "Committed", desc: "Practices it consistently" },
  { value: 4, code: "L4", name: "Cultural", desc: "Lives it without prompting" },
];

const AligileMaturityAssessment = () => {
  const [orgName, setOrgName] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({
    taslim: 2,
    yaqin: 2,
    tasdiq: 2,
    iqrar: 2,
    ada: 2,
    amal: 2,
  });

  useEffect(() => {
    document.title = "Aligile Maturity Assessment — Interactive 6-Pillar Diagnostic | Syed Imon Rizvi";
  }, []);

  const average = useMemo(() => {
    const vals = Object.values(scores);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }, [scores]);

  const overallLevel = useMemo(() => {
    if (average < 1.75) return LEVELS[0];
    if (average < 2.6) return LEVELS[1];
    if (average < 3.45) return LEVELS[2];
    return LEVELS[3];
  }, [average]);

  const weakestPillars = useMemo(() => {
    return [...PILLARS]
      .sort((a, b) => (scores[a.id] ?? 1) - (scores[b.id] ?? 1))
      .slice(0, 2);
  }, [scores]);

  const radarData = useMemo(
    () =>
      PILLARS.map((p) => ({
        pillar: p.shortLabel,
        score: scores[p.id] ?? 1,
        fullMark: 4,
      })),
    [scores]
  );

  const resetScores = () => {
    setScores({ taslim: 2, yaqin: 2, tasdiq: 2, iqrar: 2, ada: 2, amal: 2 });
    setOrgName("");
  };

  return (
    <main className="min-h-screen bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> All 32 Agile &amp; PMP® Tools
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetScores}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-white text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground"
            >
              <RotateCcw size={13} /> Reset
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[hsl(38,62%,32%)] transition-colors"
            >
              <Printer size={13} /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="eyebrow mb-3">Signature Aligile Diagnostic · 6 Pillars × 4 Levels</p>
          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
            Aligile Maturity Assessment
          </h1>
          <p className="mt-3 text-base text-muted-foreground font-sans leading-relaxed">
            Score your team honestly from <strong>L1 (Compliant)</strong> to <strong>L4 (Cultural)</strong> across the Six Pillars of the Aligile Ethos to surface procedural drift and generate a targeted 90-day rollout plan.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Scoring */}
          <div className="lg:col-span-7 space-y-5">
            <div className="editorial-card p-5">
              <label
                htmlFor="aligile-org"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
              >
                Team or Organization Name (Optional — appears on printed scorecard)
              </label>
              <input
                id="aligile-org"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g., Core Platform Engineering · Q4 Diagnostic"
                className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-sm text-foreground font-sans focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
              />
            </div>

            {PILLARS.map((p, idx) => {
              const current = scores[p.id] ?? 1;
              return (
                <div key={p.id} className="editorial-card p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-gold-dark">
                        0{idx + 1} · {p.arabic}
                      </span>
                      <h2 className="font-serif text-2xl font-semibold text-foreground mt-0.5">
                        {p.title}
                      </h2>
                      <p className="text-sm text-muted-foreground font-sans mt-1 leading-relaxed">
                        {p.prompt}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {LEVELS.map((lvl) => {
                      const active = current === lvl.value;
                      return (
                        <button
                          key={lvl.code}
                          type="button"
                          onClick={() =>
                            setScores((prev) => ({ ...prev, [p.id]: lvl.value }))
                          }
                          className={`p-3 rounded-md border text-left transition-all ${
                            active
                              ? "bg-[hsl(222,28%,8%)] border-[hsl(222,28%,8%)] text-white"
                              : "bg-background border-border text-foreground hover:border-[hsl(40,54%,40%)]/60"
                          }`}
                        >
                          <span
                            className={`block font-serif text-lg font-bold ${
                              active ? "text-[hsl(42,56%,65%)]" : "text-gold-dark"
                            }`}
                          >
                            {lvl.code}
                          </span>
                          <span className="block text-xs font-semibold font-sans mt-0.5">
                            {lvl.name}
                          </span>
                          <span
                            className={`block text-[10px] font-sans mt-0.5 leading-tight ${
                              active ? "text-white/70" : "text-muted-foreground"
                            }`}
                          >
                            {lvl.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Scorecard & Radar */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="obsidian-band rounded-xl p-7 border border-white/10 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="eyebrow-light">
                    {orgName.trim() ? orgName : "Live Maturity Scorecard"}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-white mt-1">
                    {overallLevel.code} — {overallLevel.name}
                  </h2>
                  <p className="text-xs text-white/65 font-sans mt-1">
                    {overallLevel.desc}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-serif text-4xl font-semibold text-[hsl(42,56%,65%)]">
                    {average.toFixed(2)}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/50 font-sans">
                    out of 4.00
                  </span>
                </div>
              </div>

              {/* Radar Chart */}
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.16)" />
                    <PolarAngleAxis
                      dataKey="pillar"
                      tick={{ fill: "#FAF8F3", fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 4]}
                      tickCount={5}
                      tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }}
                    />
                    <Radar
                      name="Aligile Maturity"
                      dataKey="score"
                      stroke="#D4B263"
                      fill="#C8A24B"
                      fillOpacity={0.38}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Priority Red Flags & 90-Day Focus */}
            <div className="editorial-card p-6 space-y-4">
              <p className="eyebrow">Top Priority Gaps (90-Day Focus)</p>
              {weakestPillars.map((wp) => (
                <div
                  key={wp.id}
                  className="p-4 rounded-md bg-muted/50 border border-border/70 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {wp.title}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-gold-dark">
                      L{scores[wp.id]}
                    </span>
                  </div>
                  <p className="text-xs text-amber-900 font-sans flex items-start gap-1.5">
                    <AlertTriangle size={13} className="shrink-0 mt-0.5" />
                    <span>{wp.redFlag}</span>
                  </p>
                  <p className="text-xs text-foreground/85 font-sans flex items-start gap-1.5">
                    <CheckCircle2 size={13} className="shrink-0 mt-0.5 text-emerald-700" />
                    <span>{wp.recommendation}</span>
                  </p>
                </div>
              ))}

              <div className="pt-3 border-t border-border/70 print:hidden">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[hsl(38,62%,32%)] transition-colors"
                >
                  Invite Syed Imon Rizvi for a Full Diagnostic
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AligileMaturityAssessment;
