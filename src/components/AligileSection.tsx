import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";
import BookReaderModal from "@/components/BookReaderModal";
import { BOOKS_CATALOG } from "@/data/booksCatalog";

const sixPillars = [
  {
    arabic: "Taslīm → Yaqīn",
    title: "Wisdom before Prescription",
    description:
      "We begin with humility before reality. No process or standard practice carries meaning without understanding its underlying purpose.",
    preference: "Knowledge with conviction, over rituals without soul.",
  },
  {
    arabic: "Yaqīn",
    title: "Conviction as Collective Purpose",
    description:
      "True agility is powered by an unshakable belief in the mission. Sprints align team conviction with user value, not just task schedules.",
    preference: "Deep shared purpose, over shallow compliance.",
  },
  {
    arabic: "Tasdīq",
    title: "Truth over Assumptions",
    description:
      "Every review, retrospective, and metric is an act of courageous, transparent verification based on evidence, not comforting reporting.",
    preference: "Honest verification, over comforting illusions.",
  },
  {
    arabic: "Iqrār",
    title: "Public Promise as Accountability",
    description:
      "Our commitments are visible. Backlog boards and metric dashboards are public declarations of trust — covenants with our peers.",
    preference: "Transparent acknowledgment, over private intention.",
  },
  {
    arabic: "Adāʾ",
    title: "Integrity in Completion",
    description:
      "\"Done\" is not a checkbox game. It is the honorable discharge of our promise, ensuring quality and safety carry moral weight.",
    preference: "Fulfillment with integrity, over completion with shortcuts.",
  },
  {
    arabic: "ʿAmal",
    title: "Meaningful Action",
    description:
      "All process alignment must culminate in outward good. Our increments must deliver real value and prevent systemic harm.",
    preference: "Meaningful action, over empty output.",
  },
];

const twelvePrinciples = [
  {
    num: "01",
    title: "Wisdom Before Prescription",
    desc: "Value deep understanding and architectural reflection over the blind, checklist-driven execution of frameworks.",
    quote: "“There is no wealth like wisdom.”",
  },
  {
    num: "02",
    title: "Consultation as Guidance",
    desc: "Ensure complex engineering decisions are made collaboratively through cross-functional reviews rather than individual decree.",
    quote: "“No support is more reliable than consultation.”",
  },
  {
    num: "03",
    title: "Justice as the Foundation",
    desc: "Design fair, sustainable system gates that put parameters in their rightful place, avoiding overloading team capacities.",
    quote: "“Justice puts things in their places… justice is superior.”",
  },
  {
    num: "04",
    title: "Truth Over Assumption",
    desc: "Analyze data with rigor and verify environment constraints before committing resources to integration dependencies.",
    quote: "“The tongue of the wise is behind his heart.”",
  },
  {
    num: "05",
    title: "Patience in Challenges",
    desc: "Approach systemic blockers, architectural changes, and external limitations with logical restraint and technical courage.",
    quote: "“Forbearance is the bridle of the fool.”",
  },
  {
    num: "06",
    title: "Shared Purpose Conviction",
    desc: "Establish deep, unified team conviction on product objectives rather than chasing fragmented individual performance indicators.",
    quote: "“He who has several opinions understands the pitfalls.”",
  },
  {
    num: "07",
    title: "Public Covenant Trust",
    desc: "Enforce visibility of performance and process blockers, treating sprint backlogs as team covenants of integrity.",
    quote: "“He who is content with his own opinion faces danger.”",
  },
  {
    num: "08",
    title: "Integrity in Sprints",
    desc: "Reject half-done compromises. Ensure \"Done\" items conform entirely to security, testing, and deployment gates.",
    quote: "“Victory is by determination.”",
  },
  {
    num: "09",
    title: "Outcomes Over Outputs",
    desc: "Judge success by the business value realized by users rather than metrics like ticket completion rates.",
    quote: "“Through change of circumstances the mettle of men is known.”",
  },
  {
    num: "10",
    title: "Sustainable Endurance",
    desc: "Shield development lines to preserve a stable, high-quality execution pace instead of choosing unstable speed surges.",
    quote: "“Endurance braves calamities.”",
  },
  {
    num: "11",
    title: "Servant Leadership Humility",
    desc: "Eradicate micro-management, replacing top-down control with service, facilitation, and impediment removal.",
    quote: "“He who adopts greed as a habit devalues himself.”",
  },
  {
    num: "12",
    title: "Systems Above Ego",
    desc: "Design architectural systems, organizational processes, and metrics to serve collective health over individual ego and control.",
    quote: "“Justice is superior.”",
  },
];

const practiceCards = [
  {
    num: "01",
    title: "Wisdom Before Prescription",
    inPractice: "Before adopting any ceremony or tool, the team documents the exact problem it exists to solve.",
    redFlag: "Teams run ceremonies purely because 'the framework says so' with no measurable outcome.",
  },
  {
    num: "04",
    title: "Truth Over Assumption",
    inPractice: "Reviews and dashboards show real cycle times, defect rates, and risks — never polished vanity reports.",
    redFlag: "Status is only shared verbally, selectively, right before leadership visits.",
  },
  {
    num: "08",
    title: "Integrity in Sprints",
    inPractice: "A single, non-negotiable Definition of Done gates every item — no partial credit for 'code complete.'",
    redFlag: "Items marked done with known gaps 'to be fixed next sprint.'",
  },
  {
    num: "09",
    title: "Outcomes Over Outputs",
    inPractice: "Sprint Review opens with one business or user outcome metric, not a count of tickets closed.",
    redFlag: "Success is reported purely as velocity or ticket count.",
  },
  {
    num: "12",
    title: "Systems Above Ego",
    inPractice: "Retrospective actions target the process or system, never name-and-blame an individual.",
    redFlag: "Retros turn into individual performance critique.",
  },
];

const maturityLevels = [
  { level: "L1", name: "Compliant", desc: "Follows the ceremonies" },
  { level: "L2", name: "Convicted", desc: "Understands the purpose" },
  { level: "L3", name: "Committed", desc: "Practices it consistently" },
  { level: "L4", name: "Cultural", desc: "Lives it without prompting" },
];

const rolloutPhases = [
  {
    phase: "Phase 1",
    title: "Diagnostic",
    duration: "Weeks 1–2",
    desc: "Score the team against all six pillars. Audit ceremonies. Present a baseline report — no judgment, just evidence.",
  },
  {
    phase: "Phase 2",
    title: "Pilot",
    duration: "Weeks 3–8",
    desc: "One team, one backlog. Introduce practice cards one pillar at a time, with weekly coaching touchpoints.",
  },
  {
    phase: "Phase 3",
    title: "Scale",
    duration: "Months 3–6",
    desc: "2–3 more teams onboard using pilot champions. Org-wide scorecard becomes a recurring leadership report.",
  },
  {
    phase: "Phase 4",
    title: "Sustain & Certify",
    duration: "Month 6+",
    desc: "Quarterly re-scoring. Rotating retro facilitation. An internal Aligile Practitioner recognition track.",
  },
];

const comparisonRows = [
  { dimension: "Ceremonies", standard: "Often performed as mechanical calendar rituals", aligile: "Anchored in purpose (Taslīm → Yaqīn) and evidence" },
  { dimension: "Definition of Done", standard: "Frequently bent under deadline pressure", aligile: "Honorable covenant (Adāʾ) with zero hidden shortcuts" },
  { dimension: "Reporting & Metrics", standard: "Velocity theater and vanity status lights", aligile: "Courageous truth-seeking (Tasdīq) and user outcomes" },
  { dimension: "Leadership Style", standard: "Command-and-control disguised as Agile", aligile: "Consultation (Shūrā), justice, and systems above ego" },
  { dimension: "Sustainability", standard: "Sprint-to-sprint burnout cycles", aligile: "Endurance (Ṣabr) and fair, protected team capacity" },
];

const AligileSection = () => {
  const [readerOpen, setReaderOpen] = useState(false);
  const aligileBook = BOOKS_CATALOG.find((b) => b.id === "aligile");

  return (
    <div id="aligile" className="bg-background">
      {/* Manifesto Hero */}
      <section className="obsidian-band pt-32 pb-24 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <p className="eyebrow-light">A Manifesto for Modern Delivery</p>
          <h1 className="text-5xl md:text-7xl font-serif font-semibold text-white tracking-tight">
            Aligile
          </h1>
          <p className="text-xl md:text-2xl font-serif italic text-[hsl(42,56%,68%)]">
            Agility with Wisdom, Justice, and Integrity
          </p>
          <p className="text-sm text-white/65 font-sans">
            Inspired by the timeless wisdom of <strong className="text-white/90">Imam Ali (a.s.)</strong> · Formulated and founded by{" "}
            <strong className="text-white/90">Syed Imon Rizvi</strong>, 2025
          </p>

          <div className="pt-4 max-w-3xl mx-auto">
            <blockquote className="text-base md:text-lg text-white/80 font-serif italic leading-relaxed border-y border-white/15 py-6">
              “Agility without wisdom is motion without meaning. This manifesto exists because process alone was never enough — every ceremony, every sprint, every ‘done’ deserves to carry the weight of character behind it.”
            </blockquote>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {aligileBook && aligileBook.variants.length > 0 && (
              <button
                type="button"
                onClick={() => setReaderOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[hsl(42,60%,68%)] transition-colors"
              >
                <BookOpen size={14} />
                Read Manifesto PDF (EN &amp; AR)
              </button>
            )}
            <Link
              to="/tools/aligile-maturity"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white/10 border border-[hsl(42,56%,60%)]/50 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[hsl(42,56%,60%)] hover:text-[hsl(222,28%,8%)] transition-colors"
            >
              Take 2-Min Maturity Assessment
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/25 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:border-[hsl(42,56%,60%)] transition-colors"
            >
              Bring Aligile to Your Organization
              <ArrowRight size={14} />
            </Link>
            <a
              href="https://getmorefromlife.github.io/aligile/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-white/20 text-white/80 text-xs font-semibold uppercase tracking-[0.15em] hover:border-[hsl(42,56%,60%)] hover:text-white transition-colors"
            >
              Standalone Edition
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* The Six Pillars */}
      <section id="pillars" className="section-padding bg-background border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="eyebrow mb-3">The Foundation</p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
              The Six Pillars
            </h2>
            <p className="mt-3 text-base text-muted-foreground font-sans">
              Every principle of Aligile stands on one of these six commitments — the belief system beneath the practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sixPillars.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="editorial-card-hover p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-mono tracking-wider text-gold-dark mb-2">
                    {p.arabic}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-border/60 font-serif italic text-sm text-foreground/90">
                  {p.preference}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Twelve Principles */}
      <section id="principles" className="section-padding celestial-gradient border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="eyebrow mb-3">The Practice</p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
              The Twelve Principles
            </h2>
            <p className="mt-3 text-base text-muted-foreground font-sans">
              Each pillar becomes practical through these twelve principles — carried by the wisdom of Imam Ali (a.s.).
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {twelvePrinciples.map((pr) => (
              <div key={pr.num} className="editorial-card p-6 flex flex-col justify-between">
                <div>
                  <span className="font-serif text-2xl font-semibold text-gold-dark/70">
                    {pr.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground mt-1 mb-2">
                    {pr.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {pr.desc}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-border/60 font-serif italic text-sm text-gold-dark">
                  {pr.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Cards: In Practice vs Red Flag */}
      <section className="section-padding bg-background border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="eyebrow mb-3">The Operational Framework</p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
              In Practice vs. Red Flags
            </h2>
            <p className="mt-3 text-base text-muted-foreground font-sans">
              Concrete behavioral tests that distinguish lived Aligile culture from mechanical Agile theater.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceCards.map((c) => (
              <div key={c.num} className="editorial-card p-7 space-y-4">
                <div className="flex items-baseline justify-between border-b border-border/70 pb-3">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{c.title}</h3>
                  <span className="font-mono text-xs text-gold-dark">{c.num}</span>
                </div>
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700 font-sans">
                    <CheckCircle2 size={13} /> In Practice
                  </p>
                  <p className="text-sm text-foreground/85 font-sans leading-relaxed">
                    {c.inPractice}
                  </p>
                </div>
                <div className="space-y-1.5 pt-2 border-t border-border/50">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-800 font-sans">
                    <AlertTriangle size={13} /> Red Flag
                  </p>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {c.redFlag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maturity Model & Rollout Playbook */}
      <section className="section-padding celestial-gradient border-b border-border/80">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Maturity Model */}
          <div>
            <div className="max-w-3xl mb-10">
              <p className="eyebrow mb-3">Not a Poster on the Wall</p>
              <h2 className="text-4xl font-serif font-semibold text-foreground">
                The 4-Level Maturity Model
              </h2>
              <p className="mt-3 text-base text-muted-foreground font-sans">
                Every team is scored honestly across all six pillars. Most engagements target L3 within 6–12 months; L4 is the long-term cultural goal.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {maturityLevels.map((m) => (
                <div key={m.level} className="editorial-card p-6">
                  <span className="font-serif text-3xl font-semibold text-gold-dark">
                    {m.level}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mt-2">
                    {m.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans mt-1.5">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Rollout Playbook */}
          <div>
            <div className="max-w-3xl mb-10">
              <p className="eyebrow mb-3">Phased, Not Big-Bang</p>
              <h2 className="text-4xl font-serif font-semibold text-foreground">
                The Rollout Playbook
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {rolloutPhases.map((rp) => (
                <div key={rp.phase} className="editorial-card p-6 flex flex-col justify-between">
                  <div>
                    <p className="eyebrow mb-1">{rp.phase}</p>
                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      {rp.title}
                    </h3>
                    <p className="text-xs font-mono text-gold-dark mt-1 mb-3">
                      {rp.duration}
                    </p>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                      {rp.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow mb-3">Why It Is Different</p>
            <h2 className="text-4xl font-serif font-semibold text-foreground">
              Standard Agile vs. Aligile
            </h2>
          </div>

          <div className="editorial-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[hsl(222,28%,8%)] text-white text-xs uppercase tracking-[0.16em] font-sans">
                    <th className="py-4 px-6">Dimension</th>
                    <th className="py-4 px-6">Standard Agile (Drifted)</th>
                    <th className="py-4 px-6 text-[hsl(42,56%,65%)]">The Aligile Ethos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70 text-sm font-sans">
                  {comparisonRows.map((row) => (
                    <tr key={row.dimension} className="hover:bg-muted/40 transition-colors">
                      <td className="py-4 px-6 font-serif font-semibold text-base text-foreground">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-6 text-muted-foreground">{row.standard}</td>
                      <td className="py-4 px-6 text-foreground font-medium">{row.aligile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {readerOpen && aligileBook && aligileBook.variants[0] && (
          <BookReaderModal
            book={aligileBook}
            initialVariant={aligileBook.variants[0]}
            onClose={() => setReaderOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AligileSection;
