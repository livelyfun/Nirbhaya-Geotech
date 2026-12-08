import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#0B0D10] text-white py-28 bg-engineering-grid-dark">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-[#12151A] border border-white/15 mx-auto">
          <Compass className="h-7 w-7 text-[#D91E1E]" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D91E1E]">
          Error 404 // Survey Coordinate Not Found
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="text-stone-300 text-base max-w-lg mx-auto">
          The geotechnical report, service discipline, or project page you requested could not be located.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-sm border border-white/20 hover:border-white/50 px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
