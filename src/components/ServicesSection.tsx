import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mic, GraduationCap, PenTool, Compass, ArrowRight } from "lucide-react";

const engagements = [
  {
    icon: Mic,
    eyebrow: "Conferences & Universities",
    title: "Keynote Speaking & Lectures",
    description:
      "Authoritative keynotes and scholarly addresses on classical Islamic thought, ethical leadership, poetry and human meaning, and the Aligile Ethos for global conferences and academic forums.",
    cta: "Invite to Speak",
  },
  {
    icon: GraduationCap,
    eyebrow: "Global Cohorts & Institutions",
    title: "International Teaching & Training",
    description:
      "Structured certification preparation and executive workshops in PMP®, PSM I & II, PAL I, Agile Leadership, and organizational transformation—delivered internationally online or on-site.",
    cta: "Inquire About Training",
  },
  {
    icon: PenTool,
    eyebrow: "Authorship & Publishing",
    title: "Writing, Books & Commissions",
    description:
      "Book commissions, scholarly articles, executive playbooks, poetry readings, and end-to-end publishing strategy for authors and institutions through Mercer & Mills.",
    cta: "Discuss a Writing Project",
  },
  {
    icon: Compass,
    eyebrow: "Enterprise & Executive",
    title: "Agile, SAP & Cloud Advisory",
    description:
      "Senior advisory for SAP S/4HANA core transformations, Cloud/AI delivery governance, and curing procedural drift through principled Agile operating models.",
    cta: "Request Advisory",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding celestial-gradient relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <p className="eyebrow mb-3">Institutional &amp; Executive Engagements</p>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
            Speaking, Teaching, Writing &amp; Advisory
          </h2>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            Every engagement is tailored to your audience, institution, or leadership team. Reach out directly to discuss dates, curriculum, or publishing collaborations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {engagements.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="editorial-card-hover p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">{e.eyebrow}</p>
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-gold-dark">
                    <e.icon size={18} />
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-2xl text-foreground">
                  {e.title}
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {e.description}
                </p>
              </div>

              <div className="pt-5 border-t border-border/60">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors"
                >
                  {e.cta}
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
