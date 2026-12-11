import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import * as pdfjsLib from "pdfjs-dist";
import {
  X,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Maximize2,
  BookOpen,
  FileText,
  Play,
  Pause,
  Sun,
  Moon,
  Sparkles,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { BookEntry, BookVariant } from "@/data/booksCatalog";

if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "/pdf.worker.min.mjs",
    window.location.origin
  ).toString();
}

type ViewMode = "single" | "spread";
type ReaderTheme = "light" | "sepia" | "dark";

interface ScrollSpeedOption {
  id: string;
  label: string;
  pxPerSec: number;
}

const SCROLL_SPEEDS: ScrollSpeedOption[] = [
  { id: "whisper", label: "Slowest", pxPerSec: 12 },
  { id: "gentle", label: "Gentle", pxPerSec: 22 },
  { id: "steady", label: "Steady", pxPerSec: 36 },
  { id: "brisk", label: "Brisk", pxPerSec: 58 },
];

const RTL_LANGUAGES = new Set(["ur", "ar", "fa"]);

interface PdfPageCanvasProps {
  pdf: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  theme: ReaderTheme;
}

const PdfPageCanvas = ({
  pdf,
  pageNumber,
  targetWidth,
  theme,
}: PdfPageCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const scale = Math.max(0.4, targetWidth / baseViewport.width);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * dpr });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(baseViewport.width * scale)}px`;
        canvas.style.height = `${Math.floor(baseViewport.height * scale)}px`;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        await renderTask.promise;
        if (!cancelled) setRendered(true);
      } catch {
        // Ignore cancellation errors on rapid zoom/resize
      }
    };

    setRendered(false);
    renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, targetWidth]);

  const filterClass =
    theme === "sepia"
      ? "sepia-[0.22] contrast-[0.96] brightness-[0.98]"
      : theme === "dark"
      ? "invert-[0.88] hue-rotate-180 contrast-[0.92]"
      : "";

  return (
    <div className="relative bg-white shadow-[0_12px_36px_rgba(0,0,0,0.18)] rounded-sm overflow-hidden shrink-0">
      <canvas
        ref={canvasRef}
        className={`block transition-opacity duration-200 ${
          rendered ? "opacity-100" : "opacity-40"
        } ${filterClass}`}
      />
      <span className="absolute bottom-2 right-2.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 text-white/90 pointer-events-none">
        {pageNumber}
      </span>
    </div>
  );
};

interface BookReaderModalProps {
  book: BookEntry;
  initialVariant: BookVariant;
  onClose: () => void;
}

const BookReaderModal = ({
  book,
  initialVariant,
  onClose,
}: BookReaderModalProps) => {
  const [variant, setVariant] = useState<BookVariant>(initialVariant);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>("single");
  const [fullWidth, setFullWidth] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [theme, setTheme] = useState<ReaderTheme>("light");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Auto-scroll state
  const [autoScroll, setAutoScroll] = useState<boolean>(false);
  const [speedIndex, setSpeedIndex] = useState<number>(0); // Default: Slowest (12 px/sec)

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(960);

  const isRtl = RTL_LANGUAGES.has(variant.code);

  // Measure reader container width
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const updateWidth = () => setContainerWidth(el.clientWidth);
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load PDF document
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setAutoScroll(false);

    const controller = new AbortController();
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    const loadPdf = async () => {
      try {
        const resp = await fetch(variant.pdfUrl, { signal: controller.signal });
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        const buffer = await resp.arrayBuffer();
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const doc = await loadingTask.promise;
        if (cancelled) {
          doc.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
      } catch (err) {
        if (!cancelled && !(err instanceof DOMException && err.name === "AbortError")) {
          console.error("PDF inline render error:", err);
          setError("Unable to render PDF inline. You can open or download the PDF directly below.");
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      controller.abort();
      loadingTask?.destroy().catch(() => {});
    };
  }, [variant.pdfUrl]);

  // Smooth sub-pixel Auto-Scroll loop
  useEffect(() => {
    if (!autoScroll) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speed = SCROLL_SPEEDS[speedIndex].pxPerSec;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      carry += speed * dt;

      if (carry >= 1) {
        const whole = Math.floor(carry);
        carry -= whole;
        el.scrollTop += whole;
      }

      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setAutoScroll(false);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    // Pause automatically if reader manually scrolls with wheel/touch
    const stopOnUserInput = () => setAutoScroll(false);
    el.addEventListener("wheel", stopOnUserInput, { passive: true });
    el.addEventListener("touchstart", stopOnUserInput, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("wheel", stopOnUserInput);
      el.removeEventListener("touchstart", stopOnUserInput);
    };
  }, [autoScroll, speedIndex]);

  // Track visible page roughly on scroll
  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el || numPages === 0) return;
    const ratio = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
    const est = Math.min(numPages, Math.max(1, Math.round(ratio * (numPages - 1)) + 1));
    setCurrentPage(est);
  }, [numPages]);

  const jumpToPage = useCallback(
    (target: number) => {
      const clamped = Math.min(numPages, Math.max(1, target));
      setCurrentPage(clamped);
      const el = scrollContainerRef.current;
      if (!el) return;
      const targetNode = el.querySelector(`[data-page="${clamped}"]`) as HTMLElement | null;
      if (targetNode) {
        targetNode.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [numPages]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " " && (e.target as HTMLElement)?.tagName !== "BUTTON") {
        e.preventDefault();
        setAutoScroll((prev) => !prev);
      }
      if (e.key === "ArrowRight") jumpToPage(currentPage + (viewMode === "spread" ? 2 : 1));
      if (e.key === "ArrowLeft") jumpToPage(currentPage - (viewMode === "spread" ? 2 : 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, currentPage, viewMode, jumpToPage]);

  // Compute page target width
  const paddingX = containerWidth < 640 ? 24 : 56;
  const availableWidth = Math.max(280, containerWidth - paddingX);

  const pageTargetWidth =
    viewMode === "spread"
      ? Math.floor(((fullWidth ? availableWidth : Math.min(availableWidth, 1180)) - 16) / 2 * zoom)
      : Math.floor((fullWidth ? availableWidth : Math.min(availableWidth, 820)) * zoom);

  // Build rows for single vs two-page spread
  const pageRows: number[][] = [];
  if (numPages > 0) {
    if (viewMode === "single") {
      for (let i = 1; i <= numPages; i++) pageRows.push([i]);
    } else {
      // Cover page alone, then pairs (RTL-aware for Urdu/Arabic/Persian)
      pageRows.push([1]);
      for (let i = 2; i <= numPages; i += 2) {
        if (i + 1 <= numPages) {
          pageRows.push(isRtl ? [i + 1, i] : [i, i + 1]);
        } else {
          pageRows.push([i]);
        }
      }
    }
  }

  const canvasBg =
    theme === "dark"
      ? "bg-[#12151c]"
      : theme === "sepia"
      ? "bg-[#ede4d3]"
      : "bg-[#e9e6df]";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[hsl(222,28%,8%)]/92 backdrop-blur-sm flex flex-col"
    >
      {/* Top Toolbar */}
      <header className="bg-[hsl(222,28%,8%)] text-white border-b border-white/10 px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Title & Author */}
        <div className="min-w-0 max-w-md">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[hsl(42,56%,62%)] font-sans truncate">
            {book.category} · {book.author}
          </p>
          <h2 className="font-serif text-lg md:text-xl font-semibold text-white truncate">
            {book.title}
          </h2>
        </div>

        {/* Center Reading Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Single vs Spread */}
          <div className="flex items-center bg-white/10 rounded-md p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("single")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                viewMode === "single"
                  ? "bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] font-semibold"
                  : "text-white/75 hover:text-white"
              }`}
              title="Single-page view"
            >
              <FileText size={13} />
              <span className="hidden sm:inline">Single</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("spread")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                viewMode === "spread"
                  ? "bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] font-semibold"
                  : "text-white/75 hover:text-white"
              }`}
              title="Two-page book spread"
            >
              <BookOpen size={13} />
              <span className="hidden sm:inline">Spread</span>
            </button>
          </div>

          {/* Full-Width & Zoom */}
          <div className="flex items-center bg-white/10 rounded-md p-0.5">
            <button
              type="button"
              onClick={() => setFullWidth((f) => !f)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                fullWidth
                  ? "bg-white/20 text-white"
                  : "text-white/70 hover:text-white"
              }`}
              title="Toggle full-width fit"
            >
              <Maximize2 size={12} />
              <span className="hidden md:inline">Full Width</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
              className="p-1.5 text-white/75 hover:text-white"
              aria-label="Zoom out"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-[11px] font-mono text-white/80 px-1 min-w-[40px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)))}
              className="p-1.5 text-white/75 hover:text-white"
              aria-label="Zoom in"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          {/* Auto-Scroll Control */}
          <div className="flex items-center bg-white/10 rounded-md p-0.5">
            <button
              type="button"
              onClick={() => setAutoScroll((a) => !a)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                autoScroll
                  ? "bg-emerald-500 text-white font-semibold"
                  : "text-white/80 hover:text-white"
              }`}
              title="Toggle automatic smooth reading scroll (Space)"
            >
              {autoScroll ? <Pause size={12} /> : <Play size={12} />}
              <span>Auto-Scroll</span>
            </button>
            <button
              type="button"
              onClick={() => setSpeedIndex((i) => (i + 1) % SCROLL_SPEEDS.length)}
              className="px-2 py-1.5 text-[11px] font-mono text-[hsl(42,56%,68%)] hover:text-white border-l border-white/15"
              title="Click to cycle auto-scroll speed"
            >
              {SCROLL_SPEEDS[speedIndex].label}
            </button>
          </div>

          {/* Theme Switcher */}
          <div className="hidden sm:flex items-center bg-white/10 rounded-md p-0.5">
            {[
              { id: "light" as ReaderTheme, icon: Sun, label: "Light" },
              { id: "sepia" as ReaderTheme, icon: Sparkles, label: "Sepia" },
              { id: "dark" as ReaderTheme, icon: Moon, label: "Dark" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                title={`${t.label} reading theme`}
                className={`p-1.5 rounded transition-colors ${
                  theme === t.id
                    ? "bg-white/25 text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <t.icon size={13} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Actions: Language Switcher + Download + Close */}
        <div className="flex items-center gap-2">
          {book.variants.length > 1 && (
            <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-md">
              {book.variants.map((v) => (
                <button
                  key={v.code}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    variant.code === v.code
                      ? "bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] font-semibold"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}

          <a
            href={variant.pdfUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
          >
            <Download size={13} />
            <span className="hidden md:inline">Download</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </header>

      {/* Scrollable Reading Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className={`flex-1 overflow-y-auto overflow-x-auto ${canvasBg} transition-colors duration-200`}
      >
        {loading && (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 size={28} className="animate-spin text-gold-dark" />
            <p className="text-sm font-sans">Opening booklet…</p>
          </div>
        )}

        {error && (
          <div className="h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-sm text-foreground max-w-md">{error}</p>
            <div className="flex items-center gap-3">
              <a
                href={variant.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Open PDF in New Tab
                <ExternalLink size={13} />
              </a>
              <a
                href={variant.pdfUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border bg-white text-foreground text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <Download size={13} />
                Download PDF
              </a>
            </div>
          </div>
        )}

        {!loading && !error && pdfDoc && (
          <div className="py-8 px-3 sm:px-7 flex flex-col items-center gap-6 min-w-fit">
            {pageRows.map((row, rIdx) => (
              <div
                key={rIdx}
                data-page={row[0]}
                className="flex items-start justify-center gap-4"
              >
                {row.map((pageNum) => (
                  <PdfPageCanvas
                    key={`${variant.pdfUrl}-${pageNum}`}
                    pdf={pdfDoc}
                    pageNumber={pageNum}
                    targetWidth={pageTargetWidth}
                    theme={theme}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Page Bar */}
      {numPages > 0 && (
        <footer className="bg-[hsl(222,28%,8%)] text-white/80 border-t border-white/10 px-6 py-2 flex items-center justify-between text-xs font-sans shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => jumpToPage(currentPage - (viewMode === "spread" ? 2 : 1))}
              disabled={currentPage <= 1}
              className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
              aria-label="Previous page"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="font-mono">
              Page {currentPage} / {numPages}
            </span>
            <button
              type="button"
              onClick={() => jumpToPage(currentPage + (viewMode === "spread" ? 2 : 1))}
              disabled={currentPage >= numPages}
              className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
              aria-label="Next page"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <span className="hidden sm:inline text-white/50">
            {isRtl && viewMode === "spread" ? "RTL Book Spread · " : ""}
            Press Space for Auto-Scroll · Esc to close
          </span>

          <a
            href={variant.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[hsl(42,56%,65%)] hover:underline"
          >
            Open Raw PDF
            <ExternalLink size={11} />
          </a>
        </footer>
      )}
    </motion.div>
  );
};

export default BookReaderModal;
