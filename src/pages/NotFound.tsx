import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page Not Found — Syed Imon Rizvi";
  }, []);

  return (
    <main className="min-h-[75vh] bg-background pt-32 pb-24 flex items-center justify-center px-6">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <p className="eyebrow">404 · Page Not Found</p>
        <h1 className="text-5xl md:text-6xl font-serif font-semibold text-foreground">
          This Page Could Not Be Found
        </h1>
        <p className="text-base text-muted-foreground font-sans leading-relaxed">
          The page you are looking for may have moved or no longer exists. Return home or explore the digital library below.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[hsl(222,28%,8%)] text-white text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[hsl(38,62%,32%)] transition-colors"
          >
            <ArrowLeft size={14} />
            Return Home
          </Link>
          <Link
            to="/books"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border bg-white text-foreground text-xs font-semibold uppercase tracking-[0.15em] hover:border-[hsl(40,54%,40%)] hover:text-gold-dark transition-colors"
          >
            <BookOpen size={14} />
            Browse Books
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
