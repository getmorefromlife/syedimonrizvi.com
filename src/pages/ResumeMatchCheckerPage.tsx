import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, CheckCircle2, ClipboardCopy, FileText, Sparkles, Target, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STOP_WORDS = new Set([
  "about","above","after","again","against","along","among","around","because","before","behind","below","between","both","could","during","every","first","found","from","have","into","like","make","more","most","must","near","need","only","other","over","should","some","such","than","that","their","them","then","there","these","they","this","those","through","under","very","what","when","where","which","while","will","with","within","without","work","working","would","your","years","year","experience","role","team","company","ability","strong","skills","skill","including","using","required","preferred","plus","responsibilities","qualifications","good","great","excellent","knowledge","understanding","proven","track","record","environment","across","support","ensure","drive","build","manage","lead","help","part","join","apply","send","email","based","full","time","hybrid","remote",
]);

function extractKeywords(text: string): string[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9/+#.\-\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-/]+|[.\-/]+$/g, ""))
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t) && !/^\d+$/.test(t));

  const counts = new Map<string, number>();
  for (const tok of tokens) {
    counts.set(tok, (counts.get(tok) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 32)
    .map(([word]) => word);
}

export default function ResumeMatchCheckerPage() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [copiedMissing, setCopiedMissing] = useState(false);

  const analysis = useMemo(() => {
    if (!resumeText.trim() || !jdText.trim()) return null;
    const jdKeywords = extractKeywords(jdText);
    const resumeLower = resumeText.toLowerCase();

    const matched: string[] = [];
    const missing: string[] = [];

    for (const kw of jdKeywords) {
      if (resumeLower.includes(kw)) matched.push(kw);
      else missing.push(kw);
    }

    const score = jdKeywords.length > 0 ? Math.round((matched.length / jdKeywords.length) * 100) : 0;
    return { score, matched, missing, total: jdKeywords.length };
  }, [resumeText, jdText]);

  const handleCopyMissing = async () => {
    if (!analysis || analysis.missing.length === 0) return;
    try {
      await navigator.clipboard.writeText(analysis.missing.join(", "));
      setCopiedMissing(true);
      window.setTimeout(() => setCopiedMissing(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto space-y-6">
        <section className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <Link to="/tools" className="inline-flex items-center gap-1.5 uppercase tracking-wider text-muted-foreground hover:text-primary">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Free Tools
            </Link>
            <span className="text-border">•</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent border border-border text-primary">
              <Sparkles className="w-3 h-3" />
              100% Free &amp; Private • Zero Uploads
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            ATS Resume vs. Job Match Checker
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl font-sans leading-relaxed">
            Paste your resume and any job description below to instantly see your keyword match percentage, matched skills, and missing keywords — calculated 100% locally in your browser.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-card border border-border p-5 space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground font-sans">
              <FileText className="w-4 h-4 text-primary" />
              1. Paste Your Resume Text
            </label>
            <textarea
              rows={11}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume summary, experience bullets, certifications, and skills..."
              className="w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="rounded-2xl bg-card border border-border p-5 space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground font-sans">
              <Target className="w-4 h-4 text-primary" />
              2. Paste Target Job Description
            </label>
            <textarea
              rows={11}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the job posting from LinkedIn, Indeed, or WhatsApp..."
              className="w-full rounded-xl border border-input bg-background px-3.5 py-3 text-sm text-foreground font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </div>

        {analysis ? (
          <section className="rounded-2xl bg-card border border-border p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground font-sans">
                  Estimated ATS Keyword Match
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl font-bold text-primary">{analysis.score}%</span>
                  <span className="text-sm text-muted-foreground font-sans">
                    ({analysis.matched.length} of {analysis.total} key terms matched)
                  </span>
                </div>
              </div>
              <Link
                to="/tools/resume-studio"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Tailor in ATS Resume Studio
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Matched Keywords ({analysis.matched.length})
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matched.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium font-sans"
                    >
                      {kw}
                    </span>
                  ))}
                  {analysis.matched.length === 0 && (
                    <span className="text-xs text-muted-foreground font-sans">No direct matches yet.</span>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
                    <AlertCircle className="w-4 h-4 text-amber-700" />
                    Missing Keywords ({analysis.missing.length})
                  </h2>
                  {analysis.missing.length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopyMissing}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent border border-border text-xs font-semibold text-foreground hover:border-primary cursor-pointer"
                    >
                      {copiedMissing ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <ClipboardCopy className="w-3.5 h-3.5" />}
                      {copiedMissing ? "Copied!" : "Copy List"}
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missing.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium font-sans"
                    >
                      {kw}
                    </span>
                  ))}
                  {analysis.missing.length === 0 && (
                    <span className="text-xs text-emerald-800 font-sans font-medium">
                      Excellent — all top keywords are covered!
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="rounded-2xl bg-secondary/50 border border-dashed border-border p-8 text-center text-sm text-muted-foreground font-sans">
            Paste both your resume and a target job description above to generate your instant ATS keyword match score.
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
