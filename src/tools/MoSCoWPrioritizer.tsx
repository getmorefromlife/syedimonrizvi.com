import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Download, AlertTriangle, CheckCircle2 } from "lucide-react";

type MoscowBucket = "Must" | "Should" | "Could" | "Wont";

interface Requirement {
  id: number;
  title: string;
  effort: number;
  bucket: MoscowBucket;
}

let nextReqId = 6;

const INITIAL_REQS: Requirement[] = [
  { id: 1, title: "Core authentication & role-based access control", effort: 8, bucket: "Must" },
  { id: 2, title: "SAP SD order sync webhook with retry queue", effort: 13, bucket: "Must" },
  { id: 3, title: "Automated executive PDF report export", effort: 5, bucket: "Should" },
  { id: 4, title: "Dark mode theme preference per user", effort: 3, bucket: "Could" },
  { id: 5, title: "Custom AI voice assistant in v1 launch", effort: 13, bucket: "Wont" },
];

const BUCKETS: { id: MoscowBucket; label: string; subtitle: string; target: string }[] = [
  { id: "Must", label: "Must Have", subtitle: "Non-negotiable for release viability", target: "Target ≤ 60% effort" },
  { id: "Should", label: "Should Have", subtitle: "High priority, workarounds exist", target: "Target ~20% effort" },
  { id: "Could", label: "Could Have", subtitle: "Desirable if capacity permits", target: "Target ~20% effort" },
  { id: "Wont", label: "Won’t Have (This Time)", subtitle: "Explicitly deferred to protect scope", target: "0% this release" },
];

const MoSCoWPrioritizer = () => {
  const [reqs, setReqs] = useState<Requirement[]>(INITIAL_REQS);
  const [title, setTitle] = useState("");
  const [effort, setEffort] = useState("5");
  const [bucket, setBucket] = useState<MoscowBucket>("Must");

  useEffect(() => {
    document.title = "MoSCoW Prioritization Board — Syed Imon Rizvi";
  }, []);

  const totals = useMemo(() => {
    const activeEffort = reqs
      .filter((r) => r.bucket !== "Wont")
      .reduce((acc, r) => acc + r.effort, 0);
    const mustEffort = reqs
      .filter((r) => r.bucket === "Must")
      .reduce((acc, r) => acc + r.effort, 0);
    const mustPct = activeEffort > 0 ? (mustEffort / activeEffort) * 100 : 0;
    return { activeEffort, mustEffort, mustPct };
  }, [reqs]);

  const addReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setReqs((prev) => [
      ...prev,
      {
        id: nextReqId++,
        title: title.trim(),
        effort: Math.max(1, Number(effort) || 1),
        bucket,
      },
    ]);
    setTitle("");
    setEffort("5");
  };

  const moveBucket = (id: number, next: MoscowBucket) => {
    setReqs((prev) => prev.map((r) => (r.id === id ? { ...r, bucket: next } : r)));
  };

  const exportCsv = () => {
    const csv = [
      "Bucket,Requirement,Effort Points",
      ...reqs.map((r) => `${r.bucket},"${r.title.replace(/"/g, '""')}",${r.effort}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "moscow-prioritization.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const overCommitted = totals.mustPct > 60;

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
          <p className="eyebrow mb-3">Scope Governance · DSDM 60/20/20 Guardrail</p>
          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
            MoSCoW Prioritization Board
          </h1>
          <p className="mt-3 text-base text-muted-foreground font-sans leading-relaxed">
            Classify release scope into <strong>Must, Should, Could, and Won’t Have</strong> while automatically monitoring the 60% Must-Have capacity guardrail.
          </p>
        </div>

        {/* Guardrail Bar + Add Form */}
        <div className="grid lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-5 obsidian-band rounded-xl p-6 border border-white/10 flex flex-col justify-between gap-4">
            <div>
              <p className="eyebrow-light">Release Capacity Guardrail</p>
              <p className="font-serif text-3xl font-semibold text-white mt-1">
                {totals.mustPct.toFixed(0)}% Must-Have Effort
              </p>
              <p className="text-xs text-white/65 font-sans mt-1">
                {totals.mustEffort} Must pts / {totals.activeEffort} total committed pts
              </p>
            </div>
            <div
              className={`p-3 rounded-md text-xs font-sans flex items-start gap-2 ${
                overCommitted
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400/30"
                  : "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
              }`}
            >
              {overCommitted ? (
                <>
                  <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                  <span>
                    Must-Have exceeds 60% of release effort — delivery contingency is at risk. Downgrade secondary items to Should/Could.
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                  <span>Healthy 60/20/20 balance — your release has buffer to absorb surprises.</span>
                </>
              )}
            </div>
          </div>

          <form onSubmit={addReq} className="lg:col-span-7 editorial-card p-6 grid sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                Requirement / Epic *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter requirement..."
                className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                Effort
              </label>
              <input
                type="number"
                min={1}
                value={effort}
                onChange={(e) => setEffort(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-mono"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-1.5 font-sans">
                Bucket
              </label>
              <select
                value={bucket}
                onChange={(e) => setBucket(e.target.value as MoscowBucket)}
                className="w-full px-3 py-2.5 rounded-md bg-background border border-border text-sm font-sans"
              >
                {BUCKETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-12">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[hsl(38,62%,32%)] transition-colors"
              >
                <Plus size={14} /> Add Requirement
              </button>
            </div>
          </form>
        </div>

        {/* 4 Columns */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUCKETS.map((b) => {
            const list = reqs.filter((r) => r.bucket === b.id);
            const pts = list.reduce((acc, r) => acc + r.effort, 0);
            return (
              <div key={b.id} className="editorial-card p-5 flex flex-col gap-4">
                <div className="border-b border-border/70 pb-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-2xl font-semibold text-foreground">
                      {b.label}
                    </h2>
                    <span className="text-xs font-mono font-bold text-gold-dark">
                      {pts} pts
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-sans mt-0.5">
                    {b.subtitle}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gold-dark/80 font-semibold mt-1">
                    {b.target}
                  </p>
                </div>

                <div className="space-y-3 flex-1">
                  {list.length === 0 ? (
                    <p className="text-xs text-muted-foreground/70 italic font-sans py-4 text-center">
                      No items in this bucket
                    </p>
                  ) : (
                    list.map((r) => (
                      <div
                        key={r.id}
                        className="p-3.5 rounded-md bg-background border border-border/80 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-foreground leading-snug">
                            {r.title}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setReqs((prev) => prev.filter((x) => x.id !== r.id))
                            }
                            aria-label={`Remove ${r.title}`}
                            className="text-muted-foreground hover:text-red-600 shrink-0"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-gold-dark font-semibold">
                            {r.effort} pts
                          </span>
                          <select
                            aria-label={`Move ${r.title}`}
                            value={r.bucket}
                            onChange={(e) => moveBucket(r.id, e.target.value as MoscowBucket)}
                            className="text-[11px] px-2 py-1 rounded border border-border bg-white text-foreground font-sans"
                          >
                            {BUCKETS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.id}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default MoSCoWPrioritizer;
