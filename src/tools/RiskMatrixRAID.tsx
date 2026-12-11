import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Download, ShieldAlert } from "lucide-react";

type RaidType = "Risk" | "Assumption" | "Issue" | "Dependency";

interface RaidItem {
  id: number;
  type: RaidType;
  title: string;
  owner: string;
  probability: number; // 1-5
  impact: number; // 1-5
  mitigation: string;
}

let nextRaidId = 5;

const INITIAL_ITEMS: RaidItem[] = [
  {
    id: 1,
    type: "Risk",
    title: "SAP S/4HANA legacy data cleansing delays cutover window",
    owner: "Data Lead",
    probability: 4,
    impact: 5,
    mitigation: "Run mock data migration cycle 6 weeks prior to go-live with automated validation.",
  },
  {
    id: 2,
    type: "Issue",
    title: "Third-party payment gateway sandbox rate-limiting UAT tests",
    owner: "Tech Lead",
    probability: 5,
    impact: 3,
    mitigation: "Escalate to vendor account manager and enable local contract-test mocks.",
  },
  {
    id: 3,
    type: "Dependency",
    title: "Security compliance sign-off required before production DNS switch",
    owner: "InfoSec",
    probability: 3,
    impact: 4,
    mitigation: "Schedule pre-audit review 2 sprints ahead of release.",
  },
  {
    id: 4,
    type: "Assumption",
    title: "Regional business SMEs available 4 hrs/week for UAT sign-off",
    owner: "Product Owner",
    probability: 2,
    impact: 3,
    mitigation: "Confirm calendar blocks in Steering Committee charter.",
  },
];

const severityColor = (score: number) => {
  if (score >= 15) return "bg-red-600/90 text-white";
  if (score >= 9) return "bg-amber-500/90 text-white";
  if (score >= 5) return "bg-yellow-500/25 text-amber-900 border border-amber-400/50";
  return "bg-emerald-500/15 text-emerald-900 border border-emerald-400/40";
};

const RiskMatrixRAID = () => {
  const [items, setItems] = useState<RaidItem[]>(INITIAL_ITEMS);
  const [filter, setFilter] = useState<"All" | RaidType>("All");

  const [type, setType] = useState<RaidType>("Risk");
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("");
  const [probability, setProbability] = useState(3);
  const [impact, setImpact] = useState(3);
  const [mitigation, setMitigation] = useState("");

  useEffect(() => {
    document.title = "Enterprise RAID Log & 5×5 Risk Matrix — Syed Imon Rizvi";
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.type === filter)),
    [items, filter]
  );

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setItems((prev) => [
      {
        id: nextRaidId++,
        type,
        title: title.trim(),
        owner: owner.trim() || "Unassigned",
        probability,
        impact,
        mitigation: mitigation.trim() || "Monitor in weekly governance review.",
      },
      ...prev,
    ]);
    setTitle("");
    setOwner("");
    setMitigation("");
  };

  const exportCsv = () => {
    const header = ["Type", "Title", "Owner", "Probability", "Impact", "Score", "Mitigation"];
    const rows = items.map((i) => [
      i.type,
      `"${i.title.replace(/"/g, '""')}"`,
      `"${i.owner.replace(/"/g, '""')}"`,
      i.probability,
      i.impact,
      i.probability * i.impact,
      `"${i.mitigation.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "raid-risk-log.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> All 32 Agile &amp; PMP® Tools
          </Link>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[hsl(38,62%,32%)] transition-colors"
          >
            <Download size={13} /> Export CSV
          </button>
        </div>

        <div className="max-w-3xl mb-10">
          <p className="eyebrow mb-3">Enterprise PMO Governance · SAP &amp; Cloud Ready</p>
          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
            RAID Log &amp; 5×5 Risk Matrix
          </h1>
          <p className="mt-3 text-base text-muted-foreground font-sans leading-relaxed">
            Track <strong>Risks, Assumptions, Issues, and Dependencies</strong> on a live Probability × Impact heatmap and export straight to CSV for Steering Committee reviews.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-10">
          {/* 5x5 Heatmap */}
          <div className="lg:col-span-6 editorial-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert size={18} className="text-gold-dark" />
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                5×5 Probability × Impact Heatmap
              </h2>
            </div>

            <div className="grid grid-cols-6 gap-1.5 text-center text-xs font-sans">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center justify-center">
                P \ I
              </div>
              {[1, 2, 3, 4, 5].map((imp) => (
                <div key={imp} className="font-semibold text-muted-foreground py-1">
                  I:{imp}
                </div>
              ))}

              {[5, 4, 3, 2, 1].map((prob) => (
                <div key={prob} className="contents">
                  <div className="font-semibold text-muted-foreground flex items-center justify-center">
                    P:{prob}
                  </div>
                  {[1, 2, 3, 4, 5].map((imp) => {
                    const count = items.filter(
                      (i) => i.probability === prob && i.impact === imp
                    ).length;
                    const score = prob * imp;
                    return (
                      <div
                        key={`${prob}-${imp}`}
                        className={`aspect-square rounded-md flex flex-col items-center justify-center font-mono ${severityColor(
                          score
                        )}`}
                      >
                        <span className="text-[10px] opacity-75">{score}</span>
                        {count > 0 && (
                          <span className="mt-0.5 text-sm font-bold">{count}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Add Entry Form */}
          <form onSubmit={addItem} className="lg:col-span-6 editorial-card p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Add RAID Entry
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as RaidType)}
                  className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
                >
                  {(["Risk", "Assumption", "Issue", "Dependency"] as RaidType[]).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                  Owner
                </label>
                <input
                  type="text"
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  placeholder="e.g., Release Manager"
                  className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                Description *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Describe the risk, assumption, issue, or dependency"
                className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                  Probability ({probability}/5)
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={probability}
                  onChange={(e) => setProbability(Number(e.target.value))}
                  className="w-full accent-[hsl(40,54%,40%)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                  Impact ({impact}/5)
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={impact}
                  onChange={(e) => setImpact(Number(e.target.value))}
                  className="w-full accent-[hsl(40,54%,40%)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                Mitigation / Action Plan
              </label>
              <input
                type="text"
                value={mitigation}
                onChange={(e) => setMitigation(e.target.value)}
                placeholder="Planned containment or mitigation action"
                className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[hsl(38,62%,32%)] transition-colors"
            >
              <Plus size={14} /> Add to RAID Log
            </button>
          </form>
        </div>

        {/* Filter & Table */}
        <div className="editorial-card overflow-hidden">
          <div className="p-4 border-b border-border/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(["All", "Risk", "Assumption", "Issue", "Dependency"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-[0.12em] ${
                    filter === tab
                      ? "bg-[hsl(222,28%,8%)] text-white"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-sans">
              {filtered.length} entries
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm font-sans">
              <thead>
                <tr className="bg-muted/50 text-xs uppercase tracking-[0.14em] text-muted-foreground border-b border-border/70">
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Owner</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Mitigation</th>
                  <th className="py-3 px-4 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filtered.map((item) => {
                  const score = item.probability * item.impact;
                  return (
                    <tr key={item.id} className="hover:bg-muted/30">
                      <td className="py-3.5 px-4 font-semibold text-xs uppercase tracking-wider text-gold-dark">
                        {item.type}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-foreground max-w-xs">
                        {item.title}
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground">{item.owner}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-xs font-mono font-bold ${severityColor(
                            score
                          )}`}
                        >
                          {score} ({item.probability}×{item.impact})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground max-w-sm">
                        {item.mitigation}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setItems((prev) => prev.filter((x) => x.id !== item.id))
                          }
                          aria-label={`Remove ${item.title}`}
                          className="p-1.5 text-muted-foreground hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default RiskMatrixRAID;
