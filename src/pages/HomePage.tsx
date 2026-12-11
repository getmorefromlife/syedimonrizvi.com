import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  BookOpen,
  Feather,
  Compass,
  Mic,
  GraduationCap,
  PenTool,
  Layers,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import EndorsementsSection from "@/components/EndorsementsSection";

const authorityMetrics = [
  { value: "40+", label: "Religious Publications & Booklets" },
  { value: "5", label: "English Poetry Collections" },
  { value: "28", label: "Open Enterprise Agile Tools" },
  { value: "4", label: "Languages — EN · UR · AR · FA" },
];

const keynoteTopics = [
  {
    num: "01",
    audience: "Executive & Tech Conferences",
    title: "The Aligile Ethos: Curing Procedural Drift with Classical Wisdom",
    summary:
      "Why modern Agile transformations fail at the level of character—and how justice, consultation, and covenant-based accountability restore real delivery.",
  },
  {
    num: "02",
    audience: "Universities & Scholarly Symposia",
    title: "Classical Islamic Thought in an Age of Artificial Intelligence",
    summary:
      "Drawing from Arabic philology and classical ethics to navigate meaning, human dignity, and moral agency in an algorithmic century.",
  },
  {
    num: "03",
    audience: "Literary Festivals & Cultural Forums",
    title: "The Architecture of Urdu Prosody & Modern Poetic Craft",
    summary:
      "Exploring Ilm-e-Aruuz, digital preservation through SukhanStudio.com, and writing luminous poetry across English and Urdu traditions.",
  },
  {
    num: "04",
    audience: "Enterprise Leadership & PMOs",
    title: "From Compliance to Conviction: Leading Complex Transformations",
    summary:
      "Lessons from PMP®, PSM II, PAL I, and enterprise SAP/Cloud programs on aligning executive governance with autonomous teams.",
  },
];

const pillars = [
  {
    numeral: "I",
    icon: BookOpen,
    eyebrow: "Classical & Contemporary Scholarship",
    title: "Islamic Studies & Sacred Letters",
    description:
      "Holding a Master’s in Islamic Studies & Arabic, Syed Imon Rizvi has authored more than 40 religious publications, monographs, and booklets—bridging classical textual rigor with lucid contemporary expression, alongside original liturgical compositions.",
    cta: { label: "Browse Religious Library", href: "/books?category=Religious", external: false },
  },
  {
    numeral: "II",
    icon: Compass,
    eyebrow: "Executive Mastery & Global Training",
    title: "Enterprise Leadership & The Aligile Ethos",
    description:
      "Combining PMP®, PSM I & II, PAL I, an MBA, and a Postgraduate Diploma in Public Administration, he advises institutions on SAP, Cloud, and Agile transformation—and created the Aligile Ethos to restore principled leadership over mechanical bureaucracy.",
    cta: { label: "Discover the Aligile Ethos", href: "/aligile", external: false },
  },
  {
    numeral: "III",
    icon: Feather,
    eyebrow: "Literature & Cultural Innovation",
    title: "Poetry, Publishing & SukhanStudio",
    description:
      "Author of five English poetry collections and founder of SukhanStudio.com—one of the most comprehensive platforms ever created for Urdu poetry scansion (arooz), rhyming, and prosody—as well as Mercer & Mills for independent authors.",
    cta: { label: "Visit SukhanStudio.com", href: "https://sukhanstudio.com", external: true },
  },
];

const engagements = [
  {
    icon: Mic,
    title: "Keynote Speaking & Lectures",
    description:
      "International conferences, universities, scholarly symposia, and executive forums on ethical leadership, Islamic scholarship, poetry, and human-centered agility.",
  },
  {
    icon: GraduationCap,
    title: "International Teaching & Training",
    description:
      "Cohort workshops and institutional masterclasses in PMP®, Scrum (PSM I & II), Agile Leadership (PAL I), Aligile Ethos, and classical/literary disciplines.",
  },
  {
    icon: PenTool,
    title: "Writing, Books & Commissions",
    description:
      "Original authorship, scholarly treatises, executive playbooks, poetry, and curated digital publications available directly through Gumroad and global digital publishing platforms.",
  },
  {
    icon: Layers,
    title: "Strategic Advisory & Publishing",
    description:
      "Enterprise SAP/Cloud/Agile advisory for organizations and end-to-end publishing guidance for scholars and authors via Mercer & Mills.",
  },
];

const HomePage = () => {
  useEffect(() => {
    document.title =
      "Syed Imon Rizvi — Scholar, PMP®, Enterprise Agile Leader, Author & Poet";
  }, []);

  return (
    <main>
      <HeroSection />

      {/* Authority & Impact Strip */}
      <section className="obsidian-band py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/15">
            {authorityMetrics.map((m) => (
              <div key={m.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <p className="font-serif text-4xl md:text-5xl font-semibold text-[hsl(42,56%,62%)] tracking-tight">
                  {m.value}
                </p>
                <p className="mt-1.5 text-xs md:text-sm text-white/70 font-sans tracking-wide">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Three Pillars */}
      <section className="section-padding bg-background border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <p className="eyebrow mb-3">A Synthesis of Disciplines</p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
              Three Pillars of Scholarship, Leadership &amp; Art
            </h2>
            <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
              Rarely do sacred scholarship, enterprise project governance, and poetic craftsmanship inhabit the same voice. Every engagement draws from this unified depth.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {pillars.map((p, idx) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="editorial-card-hover p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-border/70">
                    <span className="font-serif text-3xl font-semibold text-gold-dark/80">
                      {p.numeral}
                    </span>
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-foreground">
                      <p.icon size={18} />
                    </div>
                  </div>
                  <p className="eyebrow mb-2">{p.eyebrow}</p>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-border/60">
                  {p.cta.external ? (
                    <a
                      href={p.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors"
                    >
                      {p.cta.label}
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <Link
                      to={p.cta.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors"
                    >
                      {p.cta.label}
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Creation Spotlight: SukhanStudio.com & Platforms */}
      <section className="section-padding celestial-gradient border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-3">Flagship Creations &amp; Platforms</p>
              <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
                Original Platforms Built for the World
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors"
            >
              Full Credentials &amp; Bio
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Hero Spotlight Card for SukhanStudio.com */}
          <div className="obsidian-band rounded-xl p-8 md:p-12 border border-white/10 shadow-[0_24px_64px_rgba(15,18,24,0.16)] mb-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="eyebrow-light">Featured Literary Innovation</p>
                <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white">
                  SukhanStudio.com — The Premier Urdu Poetry &amp; Scansion Platform
                </h3>
                <p className="text-sm md:text-base text-white/75 font-sans leading-relaxed max-w-2xl">
                  Conceived and built by Syed Imon Rizvi, SukhanStudio is one of the most ambitious digital platforms ever engineered for Urdu poets and students of classical prosody—featuring automated scansion (<em>taqti‘ / arooz</em>), an intelligent rhyming finder (<em>qafiya</em>), and structured poetry learning tools.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href="https://sukhanstudio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[hsl(42,60%,68%)] transition-colors"
                >
                  Launch SukhanStudio.com
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Secondary Platform Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="https://specglow-sdd-studio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Enterprise Engineering</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  SpecGlow SDD Studio
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  An enterprise Spec-Driven Development engine bringing architectural rigor, clarity, and structure to modern software delivery.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Open SpecGlow <ExternalLink size={12} />
              </span>
            </a>

            <a
              href="https://syedello.com"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Open-Source Software</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  Syedello.com
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  A free, local-first Project Management command center featuring Kanban, Scrum sprints, Gantt charts, RAID logs, and stakeholder registers.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Launch Syedello <ExternalLink size={12} />
              </span>
            </a>

            <a
              href="https://mercerandmills.com"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Knowledge Operations</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  Mercer &amp; Mills
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  Turnkey client academies, software delivery consulting, and registered commercial settlement entity (FBR NTN 6622762).
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Visit Mercer &amp; Mills <ExternalLink size={12} />
              </span>
            </a>

            <Link
              to="/books?category=Religious"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Digital Library</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  Books &amp; Booklets (5 Languages)
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  Read and download 38+ religious, ethical, social, and poetry booklets directly on-site in English, Urdu, Arabic, Persian &amp; German.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Open Library <ArrowRight size={12} />
              </span>
            </Link>

            <a
              href="https://syedimon.gumroad.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Digital Storefront</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  Gumroad Library
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  Direct digital editions of books, essays, poetry, and playbooks—available worldwide through Gumroad.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Visit Gumroad Store <ExternalLink size={12} />
              </span>
            </a>

            <Link
              to="/tools"
              className="editorial-card-hover p-7 flex flex-col justify-between group"
            >
              <div>
                <p className="eyebrow mb-2">Open Enterprise Suite</p>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  28 Agile &amp; PMP® Tools
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  Free privacy-first calculators, governance checklists, and delivery frameworks for Scrum Masters and Project Managers.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Open Toolbox <ArrowRight size={12} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Speaking, Teaching & Writing Engagements */}
      <section className="section-padding bg-background border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="eyebrow">Work With Syed Imon Rizvi</p>
              <h2 className="text-4xl font-serif font-semibold text-foreground leading-tight">
                Speaking, International Training &amp; Writing
              </h2>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                Available for international keynote addresses, university lectures, executive Agile &amp; PMP® training cohorts, book writing commissions, and scholarly collaborations.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[hsl(38,62%,32%)] transition-colors"
                >
                  Submit an Invitation
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
              {engagements.map((e) => (
                <div key={e.title} className="editorial-card p-7 space-y-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-gold-dark">
                    <e.icon size={18} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {e.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {e.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Keynote Topics */}
      <section className="section-padding celestial-gradient border-b border-border/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">International Keynotes &amp; Lectures</p>
              <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
                Signature Speaking Topics
              </h2>
            </div>
            <Link
              to="/about#speaker-bio"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors"
            >
              Official Speaker Bio &amp; Media Kit
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {keynoteTopics.map((topic) => (
              <div key={topic.num} className="editorial-card-hover p-7 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="eyebrow">{topic.audience}</span>
                    <span className="font-serif text-xl font-semibold text-gold-dark/70">
                      {topic.num}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground leading-snug">
                    {topic.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground font-sans leading-relaxed">
                    {topic.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/60">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark hover:text-foreground transition-colors"
                  >
                    Request This Keynote <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Praise, Stages & Endorsements */}
      <EndorsementsSection />

      {/* Poetic & Scholarly Voice Pull-Quote */}
      <section className="obsidian-band py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="eyebrow-light">Voice &amp; Ethos</p>
          <blockquote className="font-serif italic text-2xl md:text-4xl text-white/95 leading-relaxed">
            “True mastery is never noisy. Whether in a sacred verse, a line of poetry, or the architecture of an enterprise—clarity, justice, and beauty belong together.”
          </blockquote>
          <p className="text-xs uppercase tracking-[0.22em] text-[hsl(42,56%,65%)] font-sans">
            — Syed Imon Rizvi
          </p>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
