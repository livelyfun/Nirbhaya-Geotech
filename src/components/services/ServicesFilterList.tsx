"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { ServiceListItem } from "@/types/cms";

interface ServicesFilterListProps {
  services: ServiceListItem[];
}

export function ServicesFilterList({ services }: ServicesFilterListProps) {
  const [query, setQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      if (featuredOnly && !service.featured) return false;
      if (!q) return true;
      const hay = [
        service.index,
        service.title,
        service.shortTitle,
        service.summary,
        service.description,
        ...service.standards,
        ...service.deliverables,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [services, query, featuredOnly]);

  // If user clicks a discipline hash link (#slug) from the header jump bar,
  // ensure the page switches to whichever page contains that discipline.
  useEffect(() => {
    const syncToHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const idx = filtered.findIndex((s) => s.slug === hash);
      if (idx >= 0) {
        const targetPage = Math.floor(idx / pageSize) + 1;
        setPage(targetPage);
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        });
      }
    };
    syncToHash();
    window.addEventListener("hashchange", syncToHash);
    return () => window.removeEventListener("hashchange", syncToHash);
  }, [filtered, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginated = filtered.slice(startIdx, startIdx + pageSize);

  return (
    <div className="space-y-6">
      {/* Filter & Pagination Toolbar */}
      <div className="pt-10 pb-4 border-b border-[#E0E0E0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs text-[#666666]">
            {filtered.length === 0
              ? "Showing 0 of 0 disciplines"
              : `Showing ${startIdx + 1}–${Math.min(
                  startIdx + pageSize,
                  filtered.length
                )} of ${filtered.length} disciplines`}
          </span>

          <button
            type="button"
            onClick={() => {
              setFeaturedOnly((prev) => !prev);
              setPage(1);
            }}
            aria-pressed={featuredOnly}
            className={`border px-3 py-1 text-xs font-semibold transition-colors ${
              featuredOnly
                ? "border-[#E10600] bg-[#E10600] text-white"
                : "border-[#C8C8C8] bg-white text-[#383838] hover:border-[#0A0A0A]"
            }`}
          >
            Core Practice Only
          </button>

          {query || featuredOnly ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFeaturedOnly(false);
                setPage(1);
              }}
              className="text-xs font-semibold text-[#CC0000] hover:underline"
            >
              Reset
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-[#666666] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Filter services, standards..."
              aria-label="Filter services"
              className="w-full border-b border-[#C8C8C8] bg-transparent pl-6 pr-2 py-1.5 text-sm text-[#0A0A0A] placeholder:text-[#666666] focus:outline-none focus:border-[#0A0A0A]"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#666666]">
            <span>Per page</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Services per page"
              className="border border-[#C8C8C8] bg-white px-2 py-1 text-xs font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            >
              <option value={3}>3</option>
              <option value={6}>6</option>
              <option value={9}>9</option>
            </select>
          </label>
        </div>
      </div>

      {/* Alternating Editorial Service Spreads */}
      {paginated.length === 0 ? (
        <div className="py-14 text-center border-b border-[#E0E0E0]">
          <p className="font-sans text-xl font-semibold text-[#0A0A0A]">
            No service disciplines match your search.
          </p>
          <p className="mt-2 text-sm text-[#383838]">
            Clear your filter keyword to view all nine engineering and design
            disciplines.
          </p>
        </div>
      ) : (
        <div>
          {paginated.map((service, idx) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 py-14 lg:py-20 border-b border-[#E0E0E0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                  <MediaImage
                    asset={service.image}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    {...(idx === 0 && safePage === 1
                      ? { loading: "eager" as const, fetchPriority: "high" as const }
                      : {})}
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 space-y-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#CC0000] uppercase tracking-[0.12em]">
                      Discipline {service.index}
                    </span>
                    <span className="font-mono text-[11px] text-[#666666]">
                      {service.standards.join(" · ")}
                    </span>
                  </div>

                  <h2 className="font-sans text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0A0A0A]">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E0E0E0]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-3">
                    Primary Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#0A0A0A]">
                    {service.deliverables.slice(0, 4).map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <span
                          className="h-1.5 w-1.5 bg-[#E10600] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-[#E10600] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                  >
                    Technical Scope
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
                  >
                    Request Proposal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {filtered.length > 0 ? (
        <nav
          aria-label="Services pagination"
          className="flex flex-wrap items-center justify-between gap-4 py-8"
        >
          <p className="font-mono text-xs text-[#666666]">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 border border-[#C8C8C8] px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                aria-current={num === safePage ? "page" : undefined}
                className={`min-w-[2.25rem] border px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  num === safePage
                    ? "border-[#E10600] bg-[#E10600] text-white"
                    : "border-[#C8C8C8] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 border border-[#C8C8C8] px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
