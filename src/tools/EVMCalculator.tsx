import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calculator, CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";

const fmtMoney = (n: number) =>
  isFinite(n)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(n)
    : "—";

const fmtIdx = (n: number) => (isFinite(n) ? n.toFixed(2) : "—");

const EVMCalculator = () => {
  const [bac, setBac] = useState("500000");
  const [pv, setPv] = useState("250000");
  const [ev, setEv] = useState("220000");
  const [ac, setAc] = useState("240000");

  useEffect(() => {
    document.title = "PMP® Earned Value Management (EVM) Calculator — Syed Imon Rizvi";
  }, []);

  const metrics = useMemo(() => {
    const BAC = Math.max(0, Number(bac) || 0);
    const PV = Math.max(0, Number(pv) || 0);
    const EV = Math.max(0, Number(ev) || 0);
    const AC = Math.max(0, Number(ac) || 0);

    const CV = EV - AC;
    const SV = EV - PV;
    const CPI = AC > 0 ? EV / AC : NaN;
    const SPI = PV > 0 ? EV / PV : NaN;
    const EAC = CPI > 0 ? BAC / CPI : NaN;
    const ETC = isFinite(EAC) ? EAC - AC : NaN;
    const VAC = isFinite(EAC) ? BAC - EAC : NaN;
    const TCPI = BAC - AC > 0 ? (BAC - EV) / (BAC - AC) : NaN;
    const pctComplete = BAC > 0 ? (EV / BAC) * 100 : 0;

    return { BAC, PV, EV, AC, CV, SV, CPI, SPI, EAC, ETC, VAC, TCPI, pctComplete };
  }, [bac, pv, ev, ac]);

  const applyPreset = (preset: "healthy" | "troubled" | "ahead") => {
    if (preset === "healthy") {
      setBac("500000");
      setPv("250000");
      setEv("255000");
      setAc("240000");
    } else if (preset === "troubled") {
      setBac("1000000");
      setPv("500000");
      setEv("380000");
      setAc("475000");
    } else {
      setBac("750000");
      setPv("300000");
      setEv("345000");
      setAc("310000");
    }
  };

  const cpiHealthy = isFinite(metrics.CPI) && metrics.CPI >= 1;
  const spiHealthy = isFinite(metrics.SPI) && metrics.SPI >= 1;

  return (
    <main className="min-h-screen bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> All 32 Agile &amp; PMP® Tools
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset("healthy")}
              className="px-3 py-1.5 rounded-md border border-border bg-white text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Healthy Project
            </button>
            <button
              type="button"
              onClick={() => applyPreset("troubled")}
              className="px-3 py-1.5 rounded-md border border-border bg-white text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              At-Risk Project
            </button>
            <button
              type="button"
              onClick={() => applyPreset("ahead")}
              className="px-3 py-1.5 rounded-md border border-border bg-white text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Ahead of Schedule
            </button>
            <button
              type="button"
              onClick={() => {
                setBac("500000");
                setPv("250000");
                setEv("220000");
                setAc("240000");
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-border bg-white text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        </div>

        <div className="max-w-3xl mb-10">
          <p className="eyebrow mb-3">PMI / PMBOK® Cost &amp; Schedule Control</p>
          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
            PMP® Earned Value Management (EVM) Calculator
          </h1>
          <p className="mt-3 text-base text-muted-foreground font-sans leading-relaxed">
            Enter your project’s <strong>Budget at Completion (BAC)</strong>, <strong>Planned Value (PV)</strong>, <strong>Earned Value (EV)</strong>, and <strong>Actual Cost (AC)</strong> to compute CPI, SPI, variances, and forecasts instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Inputs */}
          <div className="lg:col-span-5 editorial-card p-7 space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-border/70">
              <Calculator size={18} className="text-gold-dark" />
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Baseline &amp; Actuals (USD)
              </h2>
            </div>

            {[
              { id: "bac", label: "Budget at Completion (BAC)", hint: "Total approved project budget", val: bac, set: setBac },
              { id: "pv", label: "Planned Value (PV)", hint: "Authorized budget for scheduled work to date", val: pv, set: setPv },
              { id: "ev", label: "Earned Value (EV)", hint: "Budgeted value of work actually completed", val: ev, set: setEv },
              { id: "ac", label: "Actual Cost (AC)", hint: "Realized cost incurred for work completed", val: ac, set: setAc },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={`evm-${field.id}`}
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-1 font-sans"
                >
                  {field.label}
                </label>
                <p className="text-xs text-muted-foreground font-sans mb-2">{field.hint}</p>
                <input
                  id={`evm-${field.id}`}
                  type="number"
                  min={0}
                  step={1000}
                  value={field.val}
                  onChange={(e) => field.set(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                />
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Indices */}
            <div className="obsidian-band rounded-xl p-7 border border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                <div>
                  <p className="eyebrow-light">Executive Health Summary</p>
                  <h2 className="font-serif text-2xl font-semibold text-white mt-0.5">
                    {metrics.pctComplete.toFixed(1)}% Scope Earned
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-semibold ${
                      cpiHealthy
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                    }`}
                  >
                    {cpiHealthy ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                    {cpiHealthy ? "Under / On Budget" : "Over Budget"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-semibold ${
                      spiHealthy
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                    }`}
                  >
                    {spiHealthy ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                    {spiHealthy ? "Ahead / On Schedule" : "Behind Schedule"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { label: "CPI (Cost Index)", value: fmtIdx(metrics.CPI), formula: "EV / AC" },
                  { label: "SPI (Schedule Index)", value: fmtIdx(metrics.SPI), formula: "EV / PV" },
                  { label: "Cost Variance (CV)", value: fmtMoney(metrics.CV), formula: "EV − AC" },
                  { label: "Schedule Variance (SV)", value: fmtMoney(metrics.SV), formula: "EV − PV" },
                ].map((m) => (
                  <div key={m.label} className="bg-white/5 border border-white/10 rounded-lg p-4">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-white/55 font-sans">
                      {m.label}
                    </p>
                    <p className="font-serif text-2xl font-semibold text-[hsl(42,56%,65%)] mt-1">
                      {m.value}
                    </p>
                    <p className="text-[10px] font-mono text-white/45 mt-1">{m.formula}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Forecasting Metrics */}
            <div className="editorial-card p-7 space-y-5">
              <p className="eyebrow">Forecasting &amp; Recovery Efficiency</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    label: "Estimate at Completion (EAC)",
                    value: fmtMoney(metrics.EAC),
                    desc: "Projected total cost at current CPI (BAC / CPI).",
                  },
                  {
                    label: "Estimate to Complete (ETC)",
                    value: fmtMoney(metrics.ETC),
                    desc: "Remaining funds required from today to finish (EAC − AC).",
                  },
                  {
                    label: "Variance at Completion (VAC)",
                    value: fmtMoney(metrics.VAC),
                    desc: "Expected budget surplus (+) or deficit (−) at project close (BAC − EAC).",
                  },
                  {
                    label: "To-Complete Performance Index (TCPI)",
                    value: fmtIdx(metrics.TCPI),
                    desc: "Cost efficiency required on remaining work to hit original BAC.",
                  },
                ].map((f) => (
                  <div key={f.label} className="p-4 rounded-md bg-muted/50 border border-border/70">
                    <p className="text-xs font-semibold text-foreground font-sans">{f.label}</p>
                    <p className="font-serif text-2xl font-semibold text-gold-dark mt-1">
                      {f.value}
                    </p>
                    <p className="text-xs text-muted-foreground font-sans mt-1 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default EVMCalculator;
