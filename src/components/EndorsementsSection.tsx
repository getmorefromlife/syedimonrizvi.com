import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Quote, Award } from "lucide-react";

type EndorsementCategory = "all" | "intellectuals" | "leadership" | "scholarship";

interface Endorsement {
  id: string;
  category: Exclude<EndorsementCategory, "all">;
  quote: string;
  fullQuote?: string;
  author: string;
  role: string;
  source: string;
  featured?: boolean;
  rtl?: boolean;
}

const endorsements: Endorsement[] = [
  {
    id: "chomsky",
    category: "intellectuals",
    quote: "Thanks for sending. It’s very powerful and moving. If only…",
    author: "Prof. Noam Chomsky",
    role: "Institute Professor Emeritus, MIT (USA)",
    source: "On the poem “War” · Outspoken",
    featured: true,
  },
  {
    id: "mearsheimer",
    category: "intellectuals",
    quote: "Thanks for your kind words and the excellent poem.",
    author: "Prof. John Mearsheimer",
    role: "R. Wendell Harrison Distinguished Service Professor, University of Chicago",
    source: "On the poem “War” · Outspoken",
    featured: true,
  },
  {
    id: "huma-jafri",
    category: "scholarship",
    rtl: true,
    quote:
      "مولانا آئمن رضویؔ کی تصانیف میں سادگی و گہرائی، دینی معرفت و عصری شعور، مشکل موضوعات کا باصلاحیت انتخاب اور ادبی لطافت یکجا ہیں؛ یہی امتیازی خصوصیات اُن کی تحریروں کو عام دینی لٹریچر سے ممتاز کرتی ہیں۔ اللہ انہیں مزید زورِ قلم عطا فرمائے۔",
    fullQuote:
      "مولانا آئمن رضویؔ کی تحریروں میں روایتی دینی دانش اور عصرِ حاضر کے تقاضوں کے درمیان نمایاں ہم آہنگی موجود ہے۔ وہ قرآن و حدیث کی تعلیمات کو موجودہ دور کے فکری، سماجی اور روحانی مسائل سے جوڑتے ہیں، جس سے اُن کی گہری فکری بصیرت، سماجی شعور اور دینی معرفت ظاہر ہوتی ہے۔ اُن کا اسلوب سادہ، سلیس، رواں اور اثر انگیز ہے؛ مشکل سے مشکل موضوع بھی اُن کے قلم میں آسانی سے سمجھ میں آنے والا اور دلنشین بن جاتا ہے۔\n\nاُن کی سب سے نمایاں خصوصیت اچھوتے اور مشکل موضوعات کا انتخاب ہے۔ وہ عام قلم والوں کی طرح سطحی یا روایتی باتوں پر نہیں رُکتے، بلکہ پیچیدہ فکری و سماجی چیلنجز کو موضوع بناتے ہیں اور روایتی موضوعات کو بھی نیا زاویہ دے کر پیش کرتے ہیں۔ اُن کا ہنر یہ ہے کہ گہرائی اور معنویت کو اختصار و سادگی کے ساتھ بیان کرتے ہیں، جس سے قاری سطحی وعظ سے آگے بڑھ کر غور و فکر کی دعوت پاتا ہے۔\n\nادبی اعتبار سے بھی اُن کی تحریروں میں روانی، شیرینی، خوبصورت الفاظ اور جملوں کی موسیقیت موجود ہے، جو قاری کو روحانی سکون کے ساتھ ادبی لطافت بھی عطا کرتی ہے۔ اِس طرح اُن کی تصانیف نہ صرف دینی مسائل کے حل اور اخلاقی تربیت کا ذریعہ ہیں، بلکہ اردو ادب کا ایک قیمتی سرمایہ بھی ہیں اور علمی و ادبی حلقوں میں ایک منفرد مقام رکھتی ہیں۔\n\nمولانا آئمن رضویؔ کی تصانیف میں سادگی و گہرائی، دینی معرفت و عصری شعور، مشکل موضوعات کا باصلاحیت انتخاب اور ادبی لطافت یکجا ہیں؛ یہی امتیازی خصوصیات اُن کی تحریروں کو عام دینی لٹریچر سے ممتاز کرتی ہیں۔ اللہ انہیں مزید زورِ قلم عطا فرمائے۔",
    author: "سیدہ ھما جعفری",
    role: "اردو مترجم اور ایڈیٹر، آستان قدس رضوی — مشہد، ایران",
    source: "علمی و ادبی تبصرہ · آستان قدس رضوی، مشہد",
    featured: true,
  },
  {
    id: "rizwan-naqvi",
    category: "scholarship",
    quote:
      "A talented writer, a beautiful poet, a soulful soz khawn, and a dedicated social worker—you are truly a multi-talented personality. Your dedication, creativity, and social activities are truly inspiring and encourage others to make a positive difference in society. Your versatility and commitment make you stand out.",
    author: "Maulana Syed Rizwan Naqvi",
    role: "Publications & Media Coordinator · Lahore",
    source: "Scholarly Review",
    featured: true,
  },
  {
    id: "javier",
    category: "leadership",
    quote:
      "His mastery of Agile and Scrum methodologies deeply impressed me. His expertise not only optimized our team’s processes but also inspired me to elevate my own understanding of these practices. Imon is a true asset to any organization.",
    author: "Javier Saiz Briones, PhD",
    role: "IE Executive MBA · International Delivery Colleague",
    source: "LinkedIn Recommendation",
    featured: true,
  },
  {
    id: "nouman",
    category: "leadership",
    quote:
      "His mastery of Agile and Scrum methodologies truly impressed me. His expertise not only streamlined our team’s processes but also inspired me to elevate my own understanding. Syed’s dedication and proficiency make him an invaluable asset to any project or organization.",
    author: "M Nouman Siddique",
    role: "Program Manager & Agile Delivery Lead (Direct Manager)",
    source: "LinkedIn Recommendation",
    featured: true,
  },
  {
    id: "wolf",
    category: "intellectuals",
    quote: "Thanks for sharing this… I can make out that it comes from your heart.",
    author: "Prof. Richard Wolf",
    role: "Professor of Music & South Asian Studies, Harvard University",
    source: "On the poem “War” · Outspoken",
  },
  {
    id: "akhtar-naqvi",
    category: "intellectuals",
    quote:
      "This piece of art shows his great passion in reflecting human sensitivity, human rights, balance of force, and other difficult issues faced by many nations today… It also offers peaceful ideas to ease the suffering of mankind in this age.",
    author: "Akhtar Naqvi, M.D.",
    role: "Physician & Psychiatrist · Maryland, USA",
    source: "Published Praise · Outspoken",
  },
  {
    id: "ilyas",
    category: "leadership",
    quote:
      "His ability to manage multiple teams efficiently and effectively is truly commendable… Syed is not only a good manager but also a great leader who inspires his team with his dedication and positive attitude.",
    author: "Muhammad Ilyas",
    role: "Principal Software Engineer · ex-Alibaba",
    source: "LinkedIn Recommendation",
  },
  {
    id: "shahid",
    category: "leadership",
    quote:
      "He led the team to consistently exceed quota month over month. He instills pride, confidence, and positive energy in everyone on his team. If you get the chance to work with Syed Imon, take it.",
    author: "Shahid Hussain",
    role: "Engineering Leader & Solution Architect (19+ Years)",
    source: "LinkedIn Recommendation",
  },
  {
    id: "jaime",
    category: "leadership",
    quote:
      "Syed Imon not only has deep knowledge in the Scrum framework but also knows how to apply it flexibly to adapt to a non-agile company… He integrated seamlessly into our international team across Spain, Pakistan, Mexico, and the UK.",
    author: "Jaime Martín Asensio",
    role: "Team Lead · International Engineering Squad",
    source: "LinkedIn Recommendation",
  },
  {
    id: "mirko",
    category: "leadership",
    quote:
      "Syed has a great understanding of Agile and Scrum and is capable of leading effective teams.",
    author: "Mirko Perkusich, PhD",
    role: "Researcher & Educator · AI for Software Engineering & Agile",
    source: "LinkedIn Recommendation",
  },
  {
    id: "syed-naqvi",
    category: "scholarship",
    quote:
      "A versatile scholar of Quran, Hadith, and Islamic Jurisprudence, poet, motivational speaker, and master of classical Soaz Khwani—honest, trustworthy, and deeply respectful of all human beings. I recommend Imon Rizvi highly without any reservation.",
    author: "Syed Naqvi, M.D.",
    role: "District of Columbia Government, USA",
    source: "LinkedIn Recommendation",
  },
];

const stages = [
  { label: "Harvard University", detail: "Live Performance · Paine Music Hall (2004)" },
  { label: "Voice of America Radio", detail: "Live Broadcasts · Washington, D.C. (2000 & 2001)" },
  { label: "Astan Quds Razavi & MIT", detail: "Endorsed by Scholars in Mashhad, MIT & UChicago" },
  { label: "25 LinkedIn Endorsements", detail: "Direct Managers, PhDs & Global Tech Leaders" },
];

const tabs: { id: EndorsementCategory; label: string }[] = [
  { id: "all", label: "Featured Praise" },
  { id: "scholarship", label: "Scholars & Character" },
  { id: "intellectuals", label: "Global Intellectuals & Poetry" },
  { id: "leadership", label: "Enterprise & Agile Leadership" },
];

const EndorsementsSection = () => {
  const [activeTab, setActiveTab] = useState<EndorsementCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visible =
    activeTab === "all"
      ? endorsements.filter((e) => e.featured)
      : endorsements.filter((e) => e.category === activeTab);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="endorsements"
      className="section-padding bg-background border-b border-border/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Recognition, Stages &amp; Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground leading-tight">
              Endorsed by Scholars, Intellectuals &amp; Global Leaders
            </h2>
          </div>
          <a
            href="https://www.linkedin.com/in/syedimonrizvi/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-gold-dark transition-colors shrink-0"
          >
            All 25 Recommendations on LinkedIn
            <ExternalLink size={13} />
          </a>
        </div>

        {/* Verified Stages & Milestones Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stages.map((s) => (
            <div
              key={s.label}
              className="editorial-card px-5 py-4 flex items-start gap-3"
            >
              <Award size={16} className="text-gold-dark shrink-0 mt-0.5" />
              <div>
                <p className="font-serif text-lg font-semibold text-foreground leading-snug">
                  {s.label}
                </p>
                <p className="text-xs text-muted-foreground font-sans mt-0.5">
                  {s.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-border/70">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.13em] transition-colors ${
                activeTab === tab.id
                  ? "bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)]"
                  : "bg-white border border-border text-muted-foreground hover:text-foreground hover:border-[hsl(40,54%,40%)]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Endorsement Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const displayedText =
              isExpanded && item.fullQuote ? item.fullQuote : item.quote;

            return (
              <motion.blockquote
                key={item.id}
                dir={item.rtl ? "rtl" : "ltr"}
                lang={item.rtl ? "ur" : "en"}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`editorial-card p-7 flex flex-col justify-between gap-6 ${
                  item.rtl ? "text-right" : "text-left"
                }`}
              >
                <div className="space-y-4">
                  <Quote
                    size={20}
                    className={`text-gold-dark/60 ${item.rtl ? "scale-x-[-1]" : ""}`}
                  />
                  <p
                    className={
                      item.rtl
                        ? "font-urdu text-base text-foreground/95 whitespace-pre-line"
                        : "font-serif italic text-lg text-foreground/90 leading-relaxed whitespace-pre-line"
                    }
                  >
                    {item.rtl ? `«${displayedText}»` : `“${displayedText}”`}
                  </p>
                  {item.fullQuote && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className={`text-xs font-semibold text-gold-dark hover:underline ${
                        item.rtl ? "font-urdu text-sm" : "uppercase tracking-[0.12em] font-sans"
                      }`}
                    >
                      {item.rtl
                        ? isExpanded
                          ? "مختصر دیکھیں"
                          : "مکمل تبصرہ پڑھیں"
                        : isExpanded
                        ? "Show Less"
                        : "Read Full Review"}
                    </button>
                  )}
                </div>
                <footer className="pt-4 border-t border-border/60">
                  <p
                    className={
                      item.rtl
                        ? "font-urdu font-semibold text-lg text-foreground"
                        : "font-serif font-semibold text-base text-foreground"
                    }
                  >
                    {item.author}
                  </p>
                  <p
                    className={
                      item.rtl
                        ? "font-urdu text-xs text-muted-foreground mt-0.5"
                        : "text-xs text-muted-foreground font-sans mt-0.5"
                    }
                  >
                    {item.role}
                  </p>
                  <p
                    className={
                      item.rtl
                        ? "font-urdu text-xs text-gold-dark font-semibold mt-2"
                        : "text-[10px] uppercase tracking-[0.15em] text-gold-dark font-semibold font-sans mt-2"
                    }
                  >
                    {item.source}
                  </p>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EndorsementsSection;
