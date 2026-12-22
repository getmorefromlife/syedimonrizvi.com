import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ExternalLink, ChevronDown, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  label: string;
  href: string;
}

interface ProjectLink {
  label: string;
  subtitle: string;
  href: string;
  external?: boolean;
  native?: boolean;
}

const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About & Credentials", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Aligile", href: "/aligile" },
];

const projectLinks: ProjectLink[] = [
  {
    label: "Ruvi",
    subtitle: "Free PM, Agile, Scrum, Delivery & SAP CV studio",
    href: "/ruvi",
    native: true,
  },
  {
    label: "SukhanStudio.com",
    subtitle: "Urdu poetry scansion, rhyme & arooz platform",
    href: "https://sukhanstudio.com",
    external: true,
  },
  {
    label: "SpecGlow SDD Studio",
    subtitle: "Enterprise Spec-Driven Development engine",
    href: "https://specglow-sdd-studio.vercel.app/",
    external: true,
  },
  {
    label: "Syedello.com",
    subtitle: "Open-source Agile & PM command center",
    href: "https://syedello.com",
    external: true,
  },
  {
    label: "34 Agile & PMP® Tools",
    subtitle: "Aligile diagnostic, EVM, RAID & calculators",
    href: "/tools",
  },
  {
    label: "Mercer & Mills",
    subtitle: "Independent publishing & author studio",
    href: "https://mercerandmills.com",
    external: true,
  },
  {
    label: "Religious Library",
    subtitle: "38+ booklets & 63 PDFs in 5 languages",
    href: "/books?category=Religious",
  },
  {
    label: "Gumroad Store",
    subtitle: "Direct digital books & editions",
    href: "https://syedimon.gumroad.com/",
    external: true,
  },
  {
    label: "Liturgical Studio",
    subtitle: "Original compositions & recitations",
    href: "/studio",
  },
  {
    label: "Creative Portfolio",
    subtitle: "Calligraphy, typography & design",
    href: "/portfolio",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const projectsActive = projectLinks.some((l) => !l.external && isActive(l.href));

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/80 shadow-[0_1px_12px_rgba(15,18,24,0.06)]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3.5">
        {/* Monogram & Name */}
        <Link to="/" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-sm bg-[hsl(222,28%,8%)] text-[hsl(42,56%,62%)] font-serif font-semibold text-base flex items-center justify-center tracking-wider border border-[hsl(40,54%,40%)]/40">
            SR
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg md:text-xl font-semibold tracking-tight text-foreground group-hover:text-gold-dark transition-colors">
              Syed Imon Rizvi
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-sans">
              Scholar · Agile Leader · Author
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`text-[13px] font-medium tracking-wide transition-colors relative py-1 ${
                isActive(l.href)
                  ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[hsl(40,54%,40%)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}

          {/* Platforms & Works Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProjectsOpen(!projectsOpen)}
              aria-expanded={projectsOpen}
              className={`flex items-center gap-1 text-[13px] font-medium tracking-wide transition-colors py-1 ${
                projectsActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Platforms &amp; Works
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${projectsOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {projectsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full right-0 mt-3 w-72 bg-white border border-border shadow-[0_16px_48px_rgba(15,18,24,0.12)] rounded-xl overflow-hidden py-1.5"
                >
                  {projectLinks.map((l) =>
                    l.external ? (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setProjectsOpen(false)}
                        className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-muted/60 transition-colors"
                      >
                        <div>
                          <span className="block text-sm font-medium text-foreground">{l.label}</span>
                          <span className="block text-xs text-muted-foreground mt-0.5">{l.subtitle}</span>
                        </div>
                        <ExternalLink size={13} className="shrink-0 text-gold-dark mt-1" />
                      </a>
                    ) : l.native ? (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setProjectsOpen(false)}
                        className="block px-4 py-3 hover:bg-muted/60 transition-colors"
                      >
                        <span className="block text-sm font-semibold text-foreground">{l.label}</span>
                        <span className="block text-xs text-muted-foreground mt-0.5">{l.subtitle}</span>
                      </a>
                    ) : (
                      <Link
                        key={l.href}
                        to={l.href}
                        onClick={() => setProjectsOpen(false)}
                        className={`block px-4 py-3 transition-colors ${
                          isActive(l.href) ? "bg-muted/80" : "hover:bg-muted/60"
                        }`}
                      >
                        <span className="block text-sm font-medium text-foreground">{l.label}</span>
                        <span className="block text-xs text-muted-foreground mt-0.5">{l.subtitle}</span>
                      </Link>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-medium uppercase tracking-[0.14em] hover:bg-[hsl(38,62%,32%)] transition-colors"
          >
            Invite / Inquire
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-foreground p-1"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-border"
          >
            <div className="flex flex-col gap-3 px-6 py-6">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm font-medium py-1 transition-colors ${
                    isActive(l.href) ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}

              <div className="border-t border-border/70 pt-4 mt-1">
                <p className="eyebrow mb-3">Platforms &amp; Works</p>
                <div className="flex flex-col gap-3">
                  {projectLinks.map((l) =>
                    l.external ? (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between text-sm font-medium text-muted-foreground hover:text-foreground"
                      >
                        <span>{l.label}</span>
                        <ExternalLink size={13} className="text-gold-dark" />
                      </a>
                    ) : l.native ? (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        key={l.href}
                        to={l.href}
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-muted-foreground hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    )
                  )}
                </div>
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)] text-xs font-medium uppercase tracking-[0.14em]"
              >
                Invite to Speak or Train
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
