import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import typographyImg from "@/assets/typography-art.jpg";
import designImg1 from "@/assets/design-work-1.jpg";
import designImg2 from "@/assets/design-work-2.jpg";

interface PortfolioWork {
  numeral: string;
  src: string;
  alt: string;
  category: string;
  label: string;
  description: string;
}

const works: PortfolioWork[] = [
  {
    numeral: "I",
    src: typographyImg,
    alt: "Classical Arabic Thuluth calligraphy of the sacred name Allah in burnished antique gold leaf on deep obsidian",
    category: "Sacred Calligraphy",
    label: "Digital Typography",
    description:
      "Classical Arabic Thuluth calligraphy of the sacred name الله (Allah) crafted in luminous antique gold leaf over archival obsidian with architectural manuscript framing.",
  },
  {
    numeral: "II",
    src: designImg1,
    alt: "Monumental sacred geometry sculptural relief in burnished antique gold and warm museum ivory",
    category: "Architectural & Visual Art",
    label: "Graphic Design",
    description:
      "Monumental sacred geometric relief uniting classical star polygons, celestial rings, and royal architectural symmetry in sculpted ivory and burnished gold.",
  },
  {
    numeral: "III",
    src: designImg2,
    alt: "Luxury editorial brand identity stationery flatlay with antique gold-foil crest, linen hardcover book, wax seal, and fountain pen",
    category: "Editorial & Identity Systems",
    label: "Brand Identity",
    description:
      "Bespoke visual identity crafted for scholars, publishing houses, and executive ventures—marrying cotton-paper letterpress, gold-foil crests, and timeless restraint.",
  },
];

const PortfolioSection = () => {
  const [lightboxWork, setLightboxWork] = useState<PortfolioWork | null>(null);

  useEffect(() => {
    if (!lightboxWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxWork]);

  return (
    <section id="portfolio" className="bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <p className="eyebrow mb-3">Visual Craft &amp; Exhibition</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
            Creative Portfolio
          </h1>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            Selected works across classical Arabic digital typography, monumental sacred geometric design, and royal editorial brand identity—rooted in the same reverence for proportion and beauty that guides our scholarship and literature.
          </p>
        </motion.div>

        {/* Exhibition Triptych Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {works.map((w, i) => (
            <motion.article
              key={w.label}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="editorial-card-hover overflow-hidden flex flex-col group"
            >
              <button
                type="button"
                onClick={() => setLightboxWork(w)}
                aria-label={`Inspect ${w.label} in full view`}
                className="relative aspect-square overflow-hidden bg-[hsl(222,28%,8%)] text-left focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]"
              >
                <img
                  src={w.src}
                  alt={w.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[hsl(42,56%,72%)] font-sans">
                    <Maximize2 size={13} />
                    Inspect Artwork
                  </span>
                </div>
              </button>

              <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="eyebrow">{w.category}</span>
                    <span className="font-serif text-lg font-semibold text-gold-dark/75">
                      {w.numeral}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground group-hover:text-gold-dark transition-colors">
                    {w.label}
                  </h2>
                  <p className="mt-2.5 text-sm text-muted-foreground font-sans leading-relaxed">
                    {w.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60">
                  <button
                    type="button"
                    onClick={() => setLightboxWork(w)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-foreground hover:text-gold-dark transition-colors"
                  >
                    View Full Detail
                    <Maximize2 size={12} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Commission CTA Band */}
        <div className="mt-16 obsidian-band rounded-xl p-8 md:p-10 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="eyebrow-light">Bespoke Direction &amp; Publishing</p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Commission Book Design, Calligraphy or Identity Direction
            </h2>
            <p className="text-sm text-white/70 font-sans leading-relaxed">
              Available for select scholarly monographs, literary book covers, institutional visual identities, and publishing projects through Mercer &amp; Mills.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[hsl(42,60%,68%)] transition-colors shrink-0"
          >
            Inquire About a Commission
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      <AnimatePresence>
        {lightboxWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxWork(null)}
            className="fixed inset-0 z-50 bg-[hsl(222,28%,8%)]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[hsl(222,28%,8%)] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxWork(null)}
                aria-label="Close artwork preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-md bg-black/60 hover:bg-black/80 text-white transition-colors"
              >
                <X size={18} />
              </button>
              <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
                <img
                  src={lightboxWork.src}
                  alt={lightboxWork.alt}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 border-t border-white/10">
                <p className="eyebrow-light mb-1">
                  {lightboxWork.numeral} · {lightboxWork.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {lightboxWork.label}
                </h3>
                <p className="mt-1.5 text-sm text-white/70 font-sans leading-relaxed">
                  {lightboxWork.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
