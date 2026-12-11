import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Landmark,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Mail,
  ArrowRight,
  Globe2,
} from "lucide-react";

interface BankingField {
  label: string;
  value: string;
  mono?: boolean;
}

const bankingFields: BankingField[] = [
  { label: "Beneficiary Name", value: "Mercer and Mills" },
  { label: "Receiving Bank", value: "United Bank Limited (UBL)" },
  { label: "Account Number", value: "297908151", mono: true },
  { label: "IBAN", value: "PK22UNIL0109000297908151", mono: true },
  { label: "SWIFT / BIC Code", value: "UNILPKKA", mono: true },
  { label: "Registered Tax NTN", value: "6622762 (FBR IRIS Verified)", mono: true },
];

const steps = [
  {
    num: "01",
    title: "Send Payment Directly",
    desc: "Use Wise, Remitly, Payoneer, International Bank Wire (SWIFT), or local UBL / Raast transfer to the Mercer and Mills business account.",
  },
  {
    num: "02",
    title: "Email Your Receipt",
    desc: "Send your transfer confirmation along with the book title(s) or service reference to hello@syedimonrizvi.com.",
  },
  {
    num: "03",
    title: "Direct Digital Delivery",
    desc: "Receive your digital book editions (PDF / EPUB) or official speaking, training, or advisory confirmation directly from our desk.",
  },
];

const DirectPaymentSection = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    const cleanValue = value.replace(/\s*\(.*?\)\s*/g, "").trim();
    navigator.clipboard?.writeText(cleanValue).then(() => {
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    }).catch(() => {});
  };

  return (
    <section
      id="direct-payment"
      className="section-padding celestial-gradient border-t border-border/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="eyebrow mb-3">Direct Settlement &amp; Alternative Payment Rails</p>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
            Order Books or Settle Services Directly via Mercer &amp; Mills
          </h2>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            Prefer not to use Gumroad—or paying for international training, keynote speaking, writing commissions, or bulk book orders? You can pay directly to our registered business account at{" "}
            <strong className="text-foreground">United Bank Limited (UBL)</strong> via{" "}
            <strong className="text-foreground">Wise, Remitly, Payoneer, SWIFT Wire, or local Raast</strong>, and receive your books or confirmation directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Official Banking Details Card */}
          <div className="lg:col-span-7 obsidian-band rounded-xl p-7 md:p-9 border border-white/10 shadow-[0_18px_50px_rgba(15,18,24,0.14)]">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center text-[hsl(42,56%,62%)]">
                  <Landmark size={18} />
                </div>
                <div>
                  <p className="eyebrow-light">Official Business Account</p>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Mercer and Mills — UBL Settlement
                  </h3>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-white/5 border border-white/15 text-[11px] font-medium text-[hsl(42,56%,65%)] font-sans">
                <ShieldCheck size={13} />
                FBR NTN 6622762
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {bankingFields.map((f) => (
                <div
                  key={f.label}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 font-sans">
                      {f.label}
                    </p>
                    <p
                      className={`mt-0.5 text-sm md:text-base text-white font-medium ${
                        f.mono ? "font-mono tracking-wide" : "font-sans"
                      }`}
                    >
                      {f.value}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(f.label, f.value)}
                    aria-label={`Copy ${f.label}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-white/5 text-xs text-white/75 hover:text-white hover:border-[hsl(42,56%,62%)]/60 transition-colors shrink-0"
                  >
                    {copiedField === f.label ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/65 font-sans">
              <span className="inline-flex items-center gap-2">
                <Globe2 size={14} className="text-[hsl(42,56%,62%)]" />
                Accepted globally: Wise · Remitly · Payoneer · SWIFT · Raast
              </span>
              <a
                href="https://mercerandmills.com/financial-center"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[hsl(42,56%,65%)] hover:underline font-medium"
              >
                Official Financial Center
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* 3-Step Direct Delivery Workflow */}
          <div className="lg:col-span-5 editorial-card p-7 md:p-9 space-y-6">
            <div>
              <p className="eyebrow mb-2">How Direct Delivery Works</p>
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                3 Simple Steps — No Third-Party Lock-In
              </h3>
            </div>

            <div className="space-y-5">
              {steps.map((s) => (
                <div key={s.num} className="flex items-start gap-4">
                  <span className="font-serif text-2xl font-semibold text-gold-dark shrink-0 leading-none pt-0.5">
                    {s.num}
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-foreground">
                      {s.title}
                    </h4>
                    <p className="text-sm text-muted-foreground font-sans mt-1 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-border/70 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:hello@syedimonrizvi.com?subject=Direct%20Payment%20Receipt%20%E2%80%94%20Syed%20Imon%20Rizvi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[hsl(38,62%,32%)] transition-colors"
              >
                <Mail size={14} />
                Send Receipt
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border text-foreground text-xs font-semibold uppercase tracking-[0.14em] hover:border-[hsl(40,54%,40%)] hover:text-gold-dark transition-colors"
              >
                Request Invoice
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectPaymentSection;
