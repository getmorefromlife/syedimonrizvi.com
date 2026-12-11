import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Globe2,
  Mic,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

const inquiryTypes = [
  "Keynote Speaking / Conference Invitation",
  "International Teaching & Agile / PMP Training",
  "Writing, Book Commission or Publishing",
  "Gumroad / Institutional Book Order",
  "Enterprise SAP, Cloud & Agile Advisory",
  "General / Media Inquiry",
];

type SubmitState = "idle" | "submitting" | "success" | "error";

const ContactSection = () => {
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const resp = await fetch("https://formspree.io/f/xvzyjaae", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (resp.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          "Your message could not be sent right now. Please email hello@syedimonrizvi.com directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error while sending. Please email hello@syedimonrizvi.com directly."
      );
    }
  };

  return (
    <section id="contact" className="bg-background pt-28 pb-20 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <p className="eyebrow mb-3">Invitations &amp; Correspondence</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
            Invite, Collaborate or Inquire
          </h1>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            For international speaking engagements, university lectures, executive PMP®/Agile training cohorts, writing commissions, or book orders, please share your details below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 editorial-card p-8 md:p-10"
          >
            {status === "success" ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                  <CheckCircle2 size={28} />
                </div>
                <p className="eyebrow">Correspondence Received</p>
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  Thank You for Reaching Out
                </h2>
                <p className="text-sm text-muted-foreground font-sans max-w-md mx-auto leading-relaxed">
                  Your message has been delivered to Syed Imon Rizvi’s desk. You will receive a personal response shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border text-xs font-semibold uppercase tracking-[0.14em] text-foreground hover:border-[hsl(40,54%,40%)] hover:text-gold-dark transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="name@organization.com"
                      required
                      className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      name="organization"
                      placeholder="University, company, or publisher"
                      className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
                    >
                      Engagement Type *
                    </label>
                    <select
                      id="contact-type"
                      name="engagement_type"
                      required
                      defaultValue={inquiryTypes[0]}
                      className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
                    >
                      {inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-2 font-sans"
                  >
                    Details &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share your event dates, training goals, publication inquiry, or how we can work together..."
                    required
                    className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40 resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-800 font-sans">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[hsl(38,62%,32%)] disabled:opacity-60 transition-colors"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Correspondence
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Executive Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="obsidian-band rounded-xl p-8 border border-white/10 space-y-6">
              <div>
                <p className="eyebrow-light mb-2">Direct Correspondence</p>
                <a
                  href="mailto:hello@syedimonrizvi.com"
                  className="inline-flex items-center gap-2.5 font-serif text-2xl text-white hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  <Mail size={18} className="text-[hsl(42,56%,62%)]" />
                  hello@syedimonrizvi.com
                </a>
              </div>

              <div className="h-px bg-white/10" />

              <div className="space-y-4">
                <p className="eyebrow-light">Areas of Availability</p>
                <ul className="space-y-3 text-sm text-white/75 font-sans">
                  <li className="flex items-start gap-3">
                    <Mic size={16} className="text-[hsl(42,56%,62%)] shrink-0 mt-0.5" />
                    <span>International keynotes, scholarly lectures, and literary readings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GraduationCap size={16} className="text-[hsl(42,56%,62%)] shrink-0 mt-0.5" />
                    <span>Executive PMP®, PSM I &amp; II, PAL I, and Aligile Ethos training</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <BookOpen size={16} className="text-[hsl(42,56%,62%)] shrink-0 mt-0.5" />
                    <span>Book commissions, Gumroad editions, and institutional bulk orders</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe2 size={16} className="text-[hsl(42,56%,62%)] shrink-0 mt-0.5" />
                    <span>Available globally — English, Urdu, Arabic &amp; Persian</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
