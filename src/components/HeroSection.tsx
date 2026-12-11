import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Volume2, VolumeX, Award } from "lucide-react";
import profileImg from "@/assets/syed-imon-rizvi.jpg";

const credentialsRibbon = [
  "PMP®",
  "PSM I & II",
  "PAL I",
  "MBA",
  "PGD Public Administration",
  "MA Islamic Studies & Arabic",
];

const HeroSection = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/audio/soft-landing.mp3");
      audio.volume = 0.18;
      audio.addEventListener("ended", () => setPlaying(false));
      audioRef.current = audio;
    }

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [playing]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  return (
    <section className="relative bg-background pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-border/80">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #111318 1px, transparent 1px), linear-gradient(to bottom, #111318 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[hsl(40,54%,40%)]" />
              <p className="eyebrow">
                Scholar · Enterprise Agile Leader · Author · Poet
              </p>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold tracking-tight text-foreground leading-[1.04]">
              Syed Imon Rizvi
            </h1>

            <p className="text-lg md:text-xl text-foreground/80 font-serif italic leading-relaxed max-w-2xl">
              “Where classical Islamic scholarship, executive Agile mastery, and poetic craft converge in service of human excellence.”
            </p>

            <p className="text-base text-muted-foreground font-sans leading-relaxed max-w-2xl">
              Religious scholar, internationally certified project &amp; Agile leader, keynote speaker, and author of more than fifty books and publications across Islamic thought, English poetry, and modern enterprise delivery—creator of{" "}
              <a
                href="https://sukhanstudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline decoration-[hsl(40,54%,40%)]/60 underline-offset-4 hover:text-gold-dark transition-colors"
              >
                SukhanStudio.com
              </a>{" "}
              and the{" "}
              <Link
                to="/aligile"
                className="text-foreground font-medium underline decoration-[hsl(40,54%,40%)]/60 underline-offset-4 hover:text-gold-dark transition-colors"
              >
                Aligile Ethos
              </Link>
              .
            </p>

            {/* Credentials Ribbon */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {credentialsRibbon.map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white border border-border text-xs font-medium text-foreground/85 font-sans tracking-wide"
                >
                  <Award size={12} className="text-gold-dark shrink-0" />
                  {cred}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[hsl(38,62%,32%)] transition-colors shadow-sm"
              >
                Invite to Speak or Train
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/books"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-white border border-border text-foreground text-xs font-semibold uppercase tracking-[0.16em] hover:border-[hsl(40,54%,40%)] hover:text-gold-dark transition-colors"
              >
                <BookOpen size={15} />
                Explore Books &amp; Publications
              </Link>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              {/* Architectural offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[hsl(40,54%,40%)]/35 rounded-lg pointer-events-none"
              />

              <div className="relative bg-white border border-border rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(15,18,24,0.10)]">
                <div className="aspect-[4/5] overflow-hidden bg-[hsl(222,28%,8%)]">
                  <img
                    src={profileImg}
                    alt="Syed Imon Rizvi — Scholar, Author, and Enterprise Agile Leader"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-6 py-4 bg-white border-t border-border/80 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif font-semibold text-base text-foreground leading-snug">
                      Syed Imon Rizvi
                    </p>
                    <p className="text-xs text-muted-foreground font-sans">
                      English · Urdu · Arabic · Persian
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleAudio}
                    aria-label={playing ? "Pause ambient composition" : "Play original ambient composition"}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-[hsl(40,54%,40%)] transition-colors shrink-0"
                  >
                    {playing ? (
                      <>
                        <Volume2 size={14} className="text-gold-dark" />
                        <span>Playing</span>
                      </>
                    ) : (
                      <>
                        <VolumeX size={14} />
                        <span>Ambient</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
