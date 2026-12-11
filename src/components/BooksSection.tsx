import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  Download,
  ExternalLink,
  ArrowRight,
  Globe2,
  FileText,
  SlidersHorizontal,
  Library,
  LayoutGrid,
} from "lucide-react";
import {
  BOOKS_CATALOG,
  GUMROAD_STORE_URL,
  type BookCategory,
  type BookEntry,
  type BookVariant,
} from "@/data/booksCatalog";
import BookReaderModal from "@/components/BookReaderModal";

type CategoryFilter = "All" | BookCategory;
type AccessFilter = "all" | "free" | "gumroad";
type DisplayMode = "shelves" | "grid";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Religious",
  "Ethical",
  "Poetry",
  "Social",
  "Management & Agile",
];

const LANGUAGES = [
  { code: "all", label: "All Languages" },
  { code: "en", label: "English" },
  { code: "ur", label: "Urdu" },
  { code: "ar", label: "Arabic" },
  { code: "fa", label: "Persian" },
  { code: "de", label: "German" },
];

const FEATURED_BOOK_IDS = [
  "aligile",
  "aya-birr",
  "outspoken",
  "3-purposes-imams",
];

function chunkBooks<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

const BooksSection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") as CategoryFilter | null;

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [activeLang, setActiveLang] = useState<string>("all");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("shelves");
  const [query, setQuery] = useState<string>("");

  // Reader modal state
  const [readerBook, setReaderBook] = useState<BookEntry | null>(null);
  const [readerVariant, setReaderVariant] = useState<BookVariant | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get("category") as CategoryFilter | null;
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: BOOKS_CATALOG.length,
      Religious: 0,
      Ethical: 0,
      Poetry: 0,
      Social: 0,
      "Management & Agile": 0,
    };
    for (const b of BOOKS_CATALOG) {
      counts[b.category] = (counts[b.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS_CATALOG.filter((b) => {
      if (activeCategory !== "All" && b.category !== activeCategory) return false;
      if (activeLang !== "all") {
        const hasLang = b.variants.some((v) => v.code === activeLang);
        if (!hasLang) return false;
      }
      if (accessFilter === "free" && b.variants.length === 0) return false;
      if (accessFilter === "gumroad" && b.availability === "free") return false;
      if (q) {
        const haystack = `${b.title} ${b.description} ${b.category} ${b.author}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, activeLang, accessFilter, query]);

  const shelfRows = useMemo(() => chunkBooks(filteredBooks, 5), [filteredBooks]);
  const featuredBooks = useMemo(
    () =>
      FEATURED_BOOK_IDS.map((id) => BOOKS_CATALOG.find((b) => b.id === id)).filter(
        (b): b is BookEntry => Boolean(b)
      ),
    []
  );
  const showStartHere =
    activeCategory === "All" &&
    activeLang === "all" &&
    accessFilter === "all" &&
    query.trim() === "";

  const getPrimaryVariant = (book: BookEntry): BookVariant | null => {
    if (book.variants.length === 0) return null;
    return (
      (activeLang !== "all" && book.variants.find((v) => v.code === activeLang)) ||
      book.variants[0]
    );
  };

  const handleBookClick = (book: BookEntry) => {
    const preferred = getPrimaryVariant(book);
    if (preferred) {
      setReaderBook(book);
      setReaderVariant(preferred);
    } else {
      window.open(book.gumroadUrl, "_blank", "noopener,noreferrer");
    }
  };

  const clearFilters = () => {
    handleCategoryChange("All");
    setActiveLang("all");
    setAccessFilter("all");
    setQuery("");
  };

  return (
    <section id="books" className="bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <p className="eyebrow mb-3">The Quiet Library &amp; Published Works</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
            Books, Poetry &amp; Scholarly Publications
          </h1>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            Browse all 45 works face-forward on the shelves—click any booklet to read immediately with single-page, two-page book spread, full-width zoom, and gentle auto-scroll across five languages, or order editions on Gumroad and via direct UBL transfer.
          </p>
        </motion.div>

        {/* Gumroad & Direct Payment Banner */}
        <div className="obsidian-band rounded-xl p-7 md:p-8 mb-10 border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="eyebrow-light">Read Free On-Site · Support on Gumroad · Direct Transfer</p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
              One Library — Click Any Cover to Begin Reading
            </h2>
            <p className="text-sm text-white/70 font-sans leading-relaxed">
              38 booklets and poetry collections (63 PDF editions in English, Urdu, Arabic, Persian &amp; German) open right in our custom reader, alongside your Gumroad store and direct UBL / Remitly settlement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={GUMROAD_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] text-xs font-bold uppercase tracking-[0.15em] hover:bg-[hsl(42,60%,68%)] transition-colors"
            >
              Visit Gumroad Store
              <ExternalLink size={13} />
            </a>
            <a
              href="#direct-payment"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/25 text-white text-xs font-semibold uppercase tracking-[0.15em] hover:border-[hsl(42,56%,60%)] transition-colors"
            >
              Direct Bank / Remitly
              <ArrowRight size={13} />
            </a>
          </div>
        </div>

        {/* Start Here — Essential Works Strip (shown on unfiltered default view) */}
        {showStartHere && featuredBooks.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <p className="eyebrow">Recommended Entry Points</p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-0.5">
                  Start Here — Essential Works
                </h2>
              </div>
              <span className="hidden sm:inline text-xs text-muted-foreground font-sans">
                Click any edition to open the inline reader
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => handleBookClick(book)}
                  className="editorial-card-hover p-4 flex items-center gap-4 text-left group"
                >
                  {book.coverUrl && (
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="w-14 h-auto max-h-20 object-contain rounded-[2px] shadow shrink-0 bg-stone-100"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark font-sans block">
                      {book.category}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-gold-dark transition-colors mt-0.5">
                      {book.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground group-hover:text-gold-dark mt-1.5">
                      <BookOpen size={11} /> Read Now
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="editorial-card p-5 md:p-6 mb-12 space-y-5">
          {/* Search + Access + View Mode Row */}
          <div className="grid lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 45 books & booklets by title, topic, or theme..."
                aria-label="Search books and booklets"
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground font-sans focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)]/40"
              />
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2">
              <SlidersHorizontal size={14} className="text-muted-foreground mr-1 hidden sm:inline" />
              {[
                { id: "all" as AccessFilter, label: "All" },
                { id: "free" as AccessFilter, label: "Free Read / PDF" },
                { id: "gumroad" as AccessFilter, label: "Gumroad" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAccessFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium font-sans transition-colors ${
                    accessFilter === opt.id
                      ? "bg-[hsl(222,28%,8%)] text-white"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              {/* Shelf vs Grid Toggle */}
              <div className="flex items-center bg-muted/70 rounded-md p-0.5 ml-1 border border-border/60">
                <button
                  type="button"
                  onClick={() => setDisplayMode("shelves")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                    displayMode === "shelves"
                      ? "bg-[hsl(222,28%,8%)] text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  title="Cover-facing bookshelves"
                >
                  <Library size={13} />
                  <span>Shelves</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDisplayMode("grid")}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                    displayMode === "grid"
                      ? "bg-[hsl(222,28%,8%)] text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  title="Detailed catalog grid"
                >
                  <LayoutGrid size={13} />
                  <span>Catalog</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/70">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "bg-[hsl(222,28%,8%)] text-[hsl(40,33%,97%)]"
                      : "bg-background border border-border text-muted-foreground hover:text-foreground hover:border-[hsl(40,54%,40%)]/50"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-sm ${
                      active ? "bg-white/15 text-[hsl(42,56%,65%)]" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Language Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border/50">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mr-1">
                <Globe2 size={13} className="text-gold-dark" />
                Language:
              </span>
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setActiveLang(lang.code)}
                  className={`px-3 py-1 rounded-sm text-xs font-medium font-sans transition-colors ${
                    activeLang === lang.code
                      ? "bg-[hsl(40,54%,40%)] text-white"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground font-sans">
              Showing <strong className="text-foreground">{filteredBooks.length}</strong> of {BOOKS_CATALOG.length} works
            </p>
          </div>
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-4">
            <BookOpen size={28} className="mx-auto text-gold-dark/60" />
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              No matching books found
            </h3>
            <p className="text-sm text-muted-foreground font-sans max-w-md mx-auto">
              Try clearing your search term or selecting "All Languages" to see the full library.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Reset Filters
            </button>
          </div>
        ) : displayMode === "shelves" ? (
          /* ================= COVER-FACING BOOKSHELVES VIEW ================= */
          <div className="space-y-10">
            {shelfRows.map((row, rowIdx) => (
              <div key={rowIdx}>
                {/* Covers Resting Directly on the Shelf */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 px-4 sm:px-8 items-end relative z-10">
                  {row.map((book) => {
                    const primaryVariant = getPrimaryVariant(book);
                    const hasPdf = primaryVariant !== null;

                    return (
                      <div key={book.id} className="group flex flex-col items-center">
                        <button
                          type="button"
                          onClick={() => handleBookClick(book)}
                          aria-label={
                            hasPdf ? `Read ${book.title}` : `View ${book.title} on Gumroad`
                          }
                          className={`relative rounded-[3px] overflow-hidden shadow-[0_14px_26px_-6px_rgba(15,18,24,0.38),0_2px_6px_rgba(15,18,24,0.22)] transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:shadow-[0_24px_38px_-8px_rgba(15,18,24,0.48)] focus:outline-none focus:ring-2 focus:ring-[hsl(40,54%,40%)] text-left ${
                            book.coverUrl
                              ? "inline-block max-w-[205px] bg-stone-100"
                              : "w-full max-w-[185px] aspect-[2/3]"
                          }`}
                        >
                          {/* Realistic book spine shadow along left edge */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 w-3.5 z-20"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(255,255,255,0.20) 28%, rgba(0,0,0,0.12) 55%, transparent 100%)",
                            }}
                          />

                          {book.coverUrl ? (
                            <img
                              src={book.coverUrl}
                              alt={book.title}
                              loading="lazy"
                              className="block w-auto max-w-full max-h-[285px] h-auto object-contain bg-stone-100"
                            />
                          ) : (
                            /* Bespoke Archival Hardcover Jacket for Gumroad-only titles */
                            <div className="w-full h-full bg-gradient-to-br from-[#171c26] via-[#10141c] to-[#0b0e14] p-4 flex flex-col justify-between border border-[hsl(42,56%,60%)]/30">
                              <div className="border border-[hsl(42,56%,60%)]/35 rounded-[2px] p-3 h-full flex flex-col justify-between">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[hsl(42,56%,65%)] font-sans">
                                  {book.category}
                                </span>
                                <h3 className="font-serif text-lg font-semibold text-white leading-snug line-clamp-4">
                                  {book.title}
                                </h3>
                                <div className="pt-2 border-t border-[hsl(42,56%,60%)]/25">
                                  <p className="text-[10px] text-white/75 font-sans">
                                    Syed Imon Rizvi
                                  </p>
                                  <p className="text-[9px] uppercase tracking-[0.16em] text-[hsl(42,56%,65%)] mt-0.5">
                                    Gumroad Edition
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Language badges overlay (top-right) */}
                          {book.variants.length > 0 && (
                            <div className="absolute top-2 right-2 z-20 flex flex-wrap justify-end gap-1">
                              {book.variants.map((v) => (
                                <span
                                  key={v.code}
                                  className="px-1.5 py-0.5 rounded-[2px] bg-[hsl(222,28%,8%)]/85 backdrop-blur-sm text-[9px] font-bold uppercase tracking-wider text-[hsl(42,56%,70%)] font-sans shadow"
                                >
                                  {v.code}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Hover Read / Gumroad CTA Overlay */}
                          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-3 pt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[hsl(42,56%,72%)] font-sans">
                              {hasPdf ? (
                                <>
                                  <BookOpen size={12} /> Read Now
                                </>
                              ) : (
                                <>
                                  <ExternalLink size={12} /> Gumroad
                                </>
                              )}
                            </span>
                          </div>
                        </button>

                        {/* Mobile/Tablet Caption */}
                        <div className="lg:hidden mt-2.5 text-center max-w-[195px] px-1">
                          <button
                            type="button"
                            onClick={() => handleBookClick(book)}
                            className="font-serif text-sm font-semibold text-foreground hover:text-gold-dark transition-colors leading-snug line-clamp-2"
                          >
                            {book.title}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Warm Walnut Architectural Shelf Plank (directly under the covers) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block relative z-0 -mt-1 h-4 rounded-sm mx-1"
                  style={{
                    background:
                      "linear-gradient(180deg, #cfb68f 0%, #9b7a4f 24%, #6d5131 80%, #4d371e 100%)",
                    boxShadow:
                      "0 14px 26px -6px rgba(15, 18, 24, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
                  }}
                />

                {/* Desktop Book Captions neatly below the Shelf Plank */}
                <div className="hidden lg:grid lg:grid-cols-5 gap-x-6 px-8 pt-3">
                  {row.map((book) => {
                    const primaryVariant = getPrimaryVariant(book);
                    return (
                      <div key={book.id} className="text-center px-1">
                        <button
                          type="button"
                          onClick={() => handleBookClick(book)}
                          className="font-serif text-sm font-semibold text-foreground hover:text-gold-dark transition-colors leading-snug line-clamp-2"
                        >
                          {book.title}
                        </button>
                        <div className="mt-1 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-sans">
                          <span>{book.category}</span>
                          {primaryVariant && (
                            <>
                              <span>·</span>
                              <a
                                href={primaryVariant.pdfUrl}
                                download
                                className="text-gold-dark hover:underline inline-flex items-center gap-0.5"
                              >
                                <Download size={10} /> PDF
                              </a>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ================= DETAILED CATALOG GRID VIEW ================= */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => {
              const primaryVariant = getPrimaryVariant(book);
              const hasPdf = primaryVariant !== null;

              return (
                <article
                  key={book.id}
                  className="editorial-card-hover p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex gap-4">
                    {book.coverUrl && (
                      <button
                        type="button"
                        onClick={() => handleBookClick(book)}
                        className="w-20 self-start rounded-[3px] overflow-hidden shadow-md shrink-0 border border-border/60 hover:scale-105 transition-transform bg-stone-100"
                      >
                        <img
                          src={book.coverUrl}
                          alt={book.title}
                          loading="lazy"
                          className="block w-full h-auto max-h-32 object-contain"
                        />
                      </button>
                    )}
                    <div className="min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark font-sans block mb-1">
                        {book.category}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-foreground leading-snug">
                        {book.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-muted-foreground font-sans leading-relaxed line-clamp-3">
                        {book.description}
                      </p>
                      {book.variants.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1 mt-3">
                          {book.variants.map((v) => (
                            <span
                              key={v.code}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-muted text-[10px] font-medium text-foreground/80 font-sans"
                            >
                              <FileText size={10} className="text-gold-dark" />
                              {v.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/60 flex flex-wrap items-center gap-2">
                    {hasPdf && primaryVariant ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleBookClick(book)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[hsl(38,62%,32%)] transition-colors"
                        >
                          <BookOpen size={13} />
                          Read Online
                        </button>
                        <a
                          href={primaryVariant.pdfUrl}
                          download
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-md border border-border bg-white text-foreground text-xs font-semibold uppercase tracking-[0.12em] hover:border-[hsl(40,54%,40%)] hover:text-gold-dark transition-colors"
                        >
                          <Download size={13} />
                          PDF
                        </a>
                        <a
                          href={book.gumroadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-md border border-border text-muted-foreground hover:text-gold-dark hover:border-[hsl(40,54%,40%)] text-xs font-medium transition-colors"
                          title="Support or view on Gumroad"
                        >
                          <ExternalLink size={13} />
                        </a>
                      </>
                    ) : (
                      <a
                        href={book.gumroadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[hsl(38,62%,32%)] transition-colors"
                      >
                        View on Gumroad
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom PDF Reader Modal */}
      <AnimatePresence>
        {readerBook && readerVariant && (
          <BookReaderModal
            book={readerBook}
            initialVariant={readerVariant}
            onClose={() => setReaderBook(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default BooksSection;
