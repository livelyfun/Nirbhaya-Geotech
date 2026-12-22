import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="logo-facets text-white py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <p className="border-l-2 border-[#E10600] pl-3 font-mono text-xs uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
          404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.025em] text-white hero-text-shadow">
          Page Not Found
        </h1>
        <p className="text-base text-[#D1D1D1] max-w-lg leading-relaxed hero-subtext-shadow">
          The geotechnical report, service discipline, or project page you
          requested could not be located.
        </p>
        <div className="pt-4 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#E10600] transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
