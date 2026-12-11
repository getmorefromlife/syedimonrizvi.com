import { Link } from "react-router-dom";
import { Mail, Linkedin, Github, Twitter, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="obsidian-band border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-sm bg-white/5 text-[hsl(42,56%,62%)] font-serif font-semibold text-base flex items-center justify-center tracking-wider border border-[hsl(42,56%,62%)]/40">
                SR
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                Syed Imon Rizvi
              </span>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-md font-sans">
              Islamic scholar (MA Islamic Studies &amp; Arabic), Enterprise Agile Leader (PMP®, PSM I &amp; II, PAL I, MBA), author of 50+ publications, international speaker &amp; trainer, and creator of SukhanStudio.com, SpecGlow SDD Studio, Mercer &amp; Mills, and the Aligile Ethos.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Mail, href: "mailto:hello@syedimonrizvi.com", label: "Email" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/syedimonrizvi/", label: "LinkedIn" },
                { icon: Github, href: "https://github.com/getmorefromlife", label: "GitHub" },
                { icon: Twitter, href: "https://x.com/syedimonrizvi", label: "X / Twitter" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-white/70 hover:text-[hsl(42,56%,62%)] hover:border-[hsl(42,56%,62%)]/50 transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="eyebrow-light">Navigation</p>
            <ul className="space-y-2.5 text-sm font-sans text-white/70">
              <li><Link to="/about" className="hover:text-white transition-colors">About &amp; Credentials</Link></li>
              <li><Link to="/books" className="hover:text-white transition-colors">Books &amp; Publications</Link></li>
              <li><Link to="/aligile" className="hover:text-white transition-colors">The Aligile Ethos</Link></li>
              <li><Link to="/tools" className="hover:text-white transition-colors">32 Agile &amp; PMP® Tools</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Speaking &amp; Inquiries</Link></li>
            </ul>
          </div>

          {/* Platforms */}
          <div className="md:col-span-4 space-y-3">
            <p className="eyebrow-light">Flagship Platforms</p>
            <ul className="space-y-2.5 text-sm font-sans text-white/70">
              <li>
                <a
                  href="https://sukhanstudio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  SukhanStudio.com — Urdu Poetry &amp; Scansion
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href="https://specglow-sdd-studio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  SpecGlow SDD Studio — Enterprise SDD Engine
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href="https://syedello.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  Syedello.com — Open-Source PM Command Center
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href="https://mercerandmills.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  Mercer &amp; Mills — Publishing Studio
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <Link
                  to="/books?category=Religious"
                  className="hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  Religious &amp; Poetry Library (63 PDFs)
                </Link>
              </li>
              <li>
                <a
                  href="https://syedimon.gumroad.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[hsl(42,56%,62%)] transition-colors"
                >
                  Gumroad — Digital Books &amp; Store
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <Link to="/studio" className="hover:text-white transition-colors">
                  Liturgical &amp; Audio Studio
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Calligraphy &amp; Visual Portfolio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-sans">
          <p>© {new Date().getFullYear()} Syed Imon Rizvi. All rights reserved.</p>
          <p>Scholar · Author · Enterprise Agile Leader · Poet</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
