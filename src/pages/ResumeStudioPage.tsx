import { Link } from "react-router-dom";
import { ArrowLeft, FileCheck2, Lock, Sparkles, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider, useLanguage } from "@/resume-studio/context/LanguageContext";
import { SapCvBuilder } from "@/resume-studio/components/SapCvBuilder";

const ResumeStudioInner = () => {
  const { isRtl, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-[1440px] w-full mx-auto space-y-6">
        {/* Archival Prestige Header Strip */}
        <section className="print:hidden rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  All Free Tools
                </Link>
                <span className="text-border">•</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent border border-border text-primary text-xs font-semibold">
                  <Sparkles className="w-3 h-3" />
                  100% Free • No Sign-Up • Zero Watermark
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                {isRtl ? "مفت ATS ریزیومے اسٹوڈیو اور فولڈر والٹ" : "Free ATS Resume Studio & Local Vault"}
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
                {isRtl
                  ? "کسی بھی Word/PDF/Text ریزیومے کو ہمارے اسٹینڈرڈ AI فارمیٹ میں تبدیل کریں، لامحدود رول-بیسڈ فولڈرز بنائیں، A4/Letter PDF ڈاؤن لوڈ کریں اور ایک کلک میں Cover Letter کے ساتھ Gmail کھولیں۔"
                  : "Build clean, ATS-approved resumes, import Word (.docx) / PDF / Text files using our exact AI template (zero dropped categories), organize unlimited tailored copies in local folders, download crisp A4/Letter PDFs, and launch pre-filled Gmail applications in one click."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/tools/resume-match"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent border border-border text-foreground hover:border-primary text-sm font-semibold transition-colors"
              >
                <Target className="w-4 h-4 text-primary" />
                {isRtl ? "جاب میچ چیکر" : "Resume Match Checker"}
              </Link>
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                {isRtl ? "English UI" : "اردو UI"}
              </button>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-sans">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-primary" />
              100% Private: All resumes stay exclusively on your device (browser local storage).
            </span>
          </div>
        </section>

        {/* Full Interactive Resume Studio */}
        <SapCvBuilder />

        {/* Calm Conversion Footer Note */}
        <section className="print:hidden rounded-2xl bg-secondary/60 border border-border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-foreground font-sans">
              Want practical 80/20 frameworks to pair with your new resume?
            </p>
            <p className="text-xs text-muted-foreground font-sans">
              Explore my published books, Aligile frameworks, and 34+ free Agile &amp; PMP® calculators.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/books"
              className="px-4 py-2 rounded-xl bg-card border border-border hover:border-primary text-xs font-semibold text-foreground transition-colors"
            >
              Explore Books
            </Link>
            <Link
              to="/tools"
              className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              34+ Free Tools
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default function ResumeStudioPage() {
  return (
    <LanguageProvider>
      <ResumeStudioInner />
    </LanguageProvider>
  );
}
