import { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Globe2,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Mic,
  Printer,
} from "lucide-react";

const academicDegrees = [
  {
    title: "Master of Arts in Islamic Studies (English Program)",
    detail:
      "Institute of Literature and Cultural Studies — Classical textual scholarship, Arabic philology, theology, and comparative religious thought.",
  },
  {
    title: "Bachelor of Islamic Sciences (Qur’anic & Hadith Sciences)",
    detail:
      "IK Specialized University — Foundational training in Qur’anic exegesis, Hadith methodology, and classical Islamic jurisprudence.",
  },
  {
    title: "Master of Business Administration (MBA)",
    detail:
      "Virtual University of Pakistan — Executive strategy, organizational leadership, and enterprise management.",
  },
  {
    title: "Postgraduate Diploma in Public Administration & B.Com",
    detail:
      "University of Karachi — Public sector governance, institutional policy, and commercial foundations.",
  },
];

const certifications = [
  { code: "PMP®", name: "Project Management Professional (PMI · Active through 2029)" },
  { code: "PSM I & II", name: "Professional Scrum Master I & II (Scrum.org)" },
  { code: "PAL I", name: "Professional Agile Leadership I (Scrum.org)" },
  { code: "LFS118", name: "Ethical Principles for Conversational AI (Linux Foundation)" },
  { code: "AWS", name: "Cloud Practitioner Essentials & Executive Cloud Security" },
  { code: "SSYB", name: "Six Sigma Yellow Belt · Cisco Cybersecurity · Google Cloud Digital Leader" },
];

const ventures = [
  {
    name: "SukhanStudio.com",
    role: "Creator & Architect",
    description:
      "Premier Urdu poetry scansion (arooz), rhyming finder, and structured poetry learning platform.",
    href: "https://sukhanstudio.com",
  },
  {
    name: "Syedello.com",
    role: "Creator & Open-Source Author",
    description:
      "Free, local-first Project Management command center with Kanban, Scrum sprints, Gantt charts, and RAID logs.",
    href: "https://syedello.com",
  },
  {
    name: "SpecGlow SDD Studio",
    role: "Creator",
    description:
      "Enterprise Spec-Driven Development platform for structured architecture and software delivery.",
    href: "https://specglow-sdd-studio.vercel.app/",
  },
  {
    name: "The Aligile Ethos",
    role: "Founder & Author",
    description:
      "An original leadership philosophy integrating classical ethics and justice with modern Agile delivery.",
    href: "/aligile",
  },
  {
    name: "Mercer & Mills",
    role: "Founder & Proprietor",
    description:
      "Knowledge Operations, Turnkey Client Academies, and commercial settlement entity (FBR NTN 6622762).",
    href: "https://mercerandmills.com",
  },
  {
    name: "Digital Books & Booklets",
    role: "Scholar & Author",
    description:
      "38+ religious, ethical, social & poetry booklets in 5 languages—hosted directly on syedimonrizvi.com.",
    href: "/books",
  },
];

const SHORT_SPEAKER_BIO =
  "Syed Imon Rizvi is an Islamic scholar (MA Islamic Studies & Arabic), internationally certified Enterprise Agile & Project Management leader (PMP®, PSM I & II, PAL I, MBA, PGD Public Administration), poet, and digital innovator. Author of more than 50 publications—including 40+ religious booklets, 5 English poetry books, and executive management playbooks—he is the creator of SukhanStudio.com, SpecGlow SDD Studio, Mercer & Mills, and the Aligile Ethos. Fluent in English, Urdu, Arabic, and Persian, he speaks and trains internationally.";

const LONG_SPEAKER_BIO =
  "Syed Imon Rizvi represents a rare modern synthesis of classical scholarship, executive governance, and literary innovation. Holding a Master’s in Islamic Studies and Arabic alongside an MBA and a Postgraduate Diploma in Public Administration, he brings equal rigor to sacred texts and enterprise delivery. Certified as a PMP®, Professional Scrum Master (PSM I & II), and Professional Agile Leader (PAL I), he has advised organizations across SAP S/4HANA, Cloud, and AI transformations and formulated the Aligile Ethos—an original philosophy restoring wisdom, justice, and integrity to modern Agile practice.\n\nAs an author and poet, he has published over 40 religious treatises and booklets, five English poetry collections, an Urdu poetry collection, and multiple project management playbooks. He is the architect of SukhanStudio.com, a pioneering platform for Urdu poetry scansion (Ilm-e-Aruuz) and prosody, as well as SpecGlow SDD Studio and Mercer & Mills. Fluent in English, Urdu, Arabic, and Persian, he is available worldwide for keynote addresses, university lectures, executive training, and writing commissions.";

const AboutSection = () => {
  const [copiedBio, setCopiedBio] = useState<"short" | "long" | null>(null);

  const copyBio = (type: "short" | "long") => {
    const text = type === "short" ? SHORT_SPEAKER_BIO : LONG_SPEAKER_BIO;
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopiedBio(type);
        setTimeout(() => setCopiedBio(null), 2000);
      })
      .catch(() => {});
  };

  return (
    <section
      id="about"
      className="bg-background pt-28 pb-20 md:pt-36 md:pb-24 border-b border-border/80"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <p className="eyebrow mb-3">Biography &amp; Academic Dossier</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
            Scholar, Executive Leader &amp; Literary Creator
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground font-sans leading-relaxed">
            A modern polymath uniting classical Islamic scholarship, enterprise Agile mastery, and poetic craft across four languages.
          </p>
        </motion.div>

        {/* Editorial Biography Narrative */}
        <div className="editorial-card p-8 md:p-12 mb-14">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="eyebrow">The Uncommon Synthesis</p>
              <h2 className="font-serif text-3xl font-semibold text-foreground leading-snug">
                Why Scholarship, Governance &amp; Poetry Belong Together
              </h2>
              <div className="h-px w-14 bg-[hsl(40,54%,40%)] pt-1" />
            </div>
            <div className="lg:col-span-8 space-y-4 text-sm md:text-base text-muted-foreground font-sans leading-relaxed">
              <p>
                Modern institutions often divide human capability into narrow silos—separating spiritual depth from executive rigor, and engineering precision from literary beauty. Syed Imon Rizvi’s life and work stand deliberately against that fragmentation. Trained deeply in classical Islamic Studies and Arabic philology while also earning an MBA, a Postgraduate Diploma in Public Administration, and premier global certifications in Project Management and Agile Leadership (PMP®, PSM I &amp; II, PAL I), he moves naturally between university lecture halls, enterprise boardrooms, and literary circles.
              </p>
              <p>
                Witnessing how modern organizations frequently reduce Agile frameworks into hollow calendar rituals, he formulated{" "}
                <strong className="text-foreground">The Aligile Ethos</strong>—grounding modern delivery in timeless principles of wisdom, justice, consultation, and covenant-based accountability. At the same time, his devotion to language and sacred letters has yielded more than 40 religious publications and booklets, five English poetry collections, and{" "}
                <strong className="text-foreground">SukhanStudio.com</strong>, a landmark digital engine for Urdu poetry scansion (<em>Ilm-e-Aruuz</em>) and classical prosody.
              </p>
              <p>
                Today, through his writing, international teaching, keynote speaking, and ventures—including{" "}
                <strong className="text-foreground">Mercer &amp; Mills</strong> and{" "}
                <strong className="text-foreground">SpecGlow SDD Studio</strong>—he works with organizations, universities, conferences, and readers around the world who seek both intellectual substance and enduring craft. His literary and musical artistry has been featured live at{" "}
                <strong className="text-foreground">Harvard University’s Paine Music Hall</strong> and on{" "}
                <strong className="text-foreground">Voice of America Radio (Washington, D.C.)</strong>, and his poetry has drawn praise from global intellectuals including Prof. Noam Chomsky and Prof. John Mearsheimer.
              </p>
            </div>
          </div>
        </div>

        {/* Academic Degrees + Certifications Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-14">
          {/* Degrees */}
          <div className="lg:col-span-7 editorial-card p-8 md:p-10">
            <div className="flex items-center gap-3 pb-5 mb-6 border-b border-border/70">
              <GraduationCap size={20} className="text-gold-dark" />
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Academic Education
              </h2>
            </div>
            <div className="space-y-6">
              {academicDegrees.map((deg) => (
                <div
                  key={deg.title}
                  className="border-l-2 border-[hsl(40,54%,40%)]/45 pl-5"
                >
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {deg.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans mt-1 leading-relaxed">
                    {deg.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="editorial-card p-8 flex-1">
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-border/70">
                <div className="flex items-center gap-3">
                  <Award size={20} className="text-gold-dark" />
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    Global Certifications
                  </h2>
                </div>
                <a
                  href="https://www.credly.com/users/syed-imon-rizvi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:underline shrink-0"
                >
                  Verify on Credly
                  <ExternalLink size={11} />
                </a>
              </div>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li
                    key={c.code}
                    className="flex items-baseline justify-between gap-4 border-b border-border/40 pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="font-serif font-bold text-base text-gold-dark shrink-0">
                      {c.code}
                    </span>
                    <span className="text-xs sm:text-sm text-muted-foreground font-sans text-right">
                      {c.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 pt-3 border-t border-border/60 text-xs text-muted-foreground font-sans">
                Plus <strong className="text-foreground">340+ Executive Education Modules</strong> across AI Governance, Cloud, DevOps &amp; GDPR (AWS, Google, Linux Foundation, PMI).
              </p>
            </div>

            <div className="obsidian-band rounded-xl p-7 border border-white/10 space-y-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Globe2 size={17} className="text-[hsl(42,56%,62%)]" />
                  <p className="eyebrow-light">Linguistic Fluency</p>
                </div>
                <p className="font-serif text-xl text-white font-medium">
                  English · Urdu · Persian · Arabic · German (Elem.)
                </p>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <p className="eyebrow-light mb-1">European &amp; German Mobility</p>
                <p className="text-xs text-white/80 font-sans leading-relaxed">
                  <strong className="text-white">Official German ZAB Statement of Comparability</strong> issued (HEC &amp; MOFA attested). Immediately eligible for{" "}
                  <strong className="text-[hsl(42,56%,65%)]">EU Blue Card (§ 18g)</strong> &amp; § 81a Fast-Track Visa for German &amp; European engagements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Founded Platforms & Ventures */}
        <div className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <Sparkles size={16} className="text-gold-dark" />
            <p className="eyebrow">Founded Platforms &amp; Intellectual Ventures</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ventures.map((v) => {
              const isExternal = v.href.startsWith("http");
              return (
                <a
                  key={v.name}
                  href={v.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="editorial-card-hover p-6 flex flex-col justify-between group"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold-dark font-semibold font-sans mb-1.5">
                      {v.role}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-gold-dark transition-colors flex items-center gap-1.5">
                      {v.name}
                      {isExternal && <ExternalLink size={13} className="shrink-0" />}
                    </h3>
                    <p className="text-sm text-muted-foreground font-sans mt-2 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Official Speaker Bio & Media Kit (Copyable for Conference Organizers) */}
        <div
          id="speaker-bio"
          className="obsidian-band rounded-xl p-8 md:p-10 border border-white/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center text-[hsl(42,56%,62%)]">
                <Mic size={18} />
              </div>
              <div>
                <p className="eyebrow-light">For Event Organizers, Universities &amp; Press</p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                  Official Speaker Biographies
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[hsl(42,60%,68%)] transition-colors print:hidden"
            >
              <Printer size={14} />
              Print / Save Speaker Dossier (PDF)
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="eyebrow-light mb-2">Short Bio (~80 Words · Programs &amp; Introductions)</p>
                <p className="text-sm text-white/80 font-sans leading-relaxed">
                  {SHORT_SPEAKER_BIO}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyBio("short")}
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/20 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[hsl(42,56%,62%)] transition-colors"
              >
                {copiedBio === "short" ? (
                  <>
                    <Check size={13} className="text-emerald-400" /> Copied Short Bio
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copy Short Bio
                  </>
                )}
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="eyebrow-light mb-2">Full Bio (~175 Words · Keynotes &amp; Brochures)</p>
                <p className="text-sm text-white/80 font-sans leading-relaxed whitespace-pre-line">
                  {LONG_SPEAKER_BIO}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyBio("long")}
                className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/20 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[hsl(42,56%,62%)] transition-colors"
              >
                {copiedBio === "long" ? (
                  <>
                    <Check size={13} className="text-emerald-400" /> Copied Full Bio
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copy Full Bio
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
