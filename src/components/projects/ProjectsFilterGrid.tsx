"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { ProjectSector, ProjectSummary } from "@/types/cms";

const SECTORS: Array<"All" | ProjectSector> = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Infrastructure",
];

interface ProjectsFilterGridProps {
  projects: ProjectSummary[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedSector, setSelectedSector] = useState<"All" | ProjectSector>(
    "All"
  );
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const years = useMemo(
    () =>
      Array.from(new Set(projects.map((p) => p.year))).sort((a, b) =>
        b.localeCompare(a)
      ),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSector =
        selectedSector === "All" || project.sector === selectedSector;
      const matchesYear =
        selectedYear === "All" || project.year === selectedYear;
      const matchesFeatured = !featuredOnly || project.featured;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.scope.toLowerCase().includes(q) ||
        project.services.some((service) => service.toLowerCase().includes(q)) ||
        project.summary.toLowerCase().includes(q);
      return matchesSector && matchesYear && matchesFeatured && matchesQuery;
    });
  }, [projects, selectedSector, selectedYear, featuredOnly, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginated = filtered.slice(startIdx, startIdx + pageSize);

  const hasActiveFilter =
    selectedSector !== "All" ||
    selectedYear !== "All" ||
    featuredOnly ||
    query.trim() !== "";

  const resetFilters = () => {
    setSelectedSector("All");
    setSelectedYear("All");
    setFeaturedOnly(false);
    setQuery("");
    setPage(1);
  };

  return (
    <div className="space-y-10">
      {/* Underlined Editorial Filter Toolbar */}
      <div className="space-y-4 border-b border-[#E0E0E0] pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Filter projects by sector"
          >
            {SECTORS.map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedSector(sector);
                    setPage(1);
                  }}
                  className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors ${
                    active
                      ? "border-[#E10600] text-[#0A0A0A]"
                      : "border-transparent text-[#666666] hover:text-[#0A0A0A]"
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="h-4 w-4 text-[#666666] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search location, client, scope..."
              aria-label="Search projects"
              className="w-full border-b border-[#C8C8C8] bg-transparent pl-6 pr-2 py-2 text-sm text-[#0A0A0A] placeholder:text-[#666666] focus:outline-none focus:border-[#0A0A0A]"
            />
          </div>
        </div>

        {/* Secondary Year / Featured / Per-Page Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-[#666666]">
              <span>Year</span>
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter projects by year"
                className="border border-[#C8C8C8] bg-white px-2.5 py-1 text-xs font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              >
                <option value="All">All Years</option>
                {years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </label>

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
              Featured Only
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#666666]">
            <span>Per page</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Projects per page"
              className="border border-[#C8C8C8] bg-white px-2 py-1 text-xs font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            >
              <option value={6}>6</option>
              <option value={9}>9</option>
              <option value={12}>12</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#666666]">
        <span>
          {filtered.length === 0
            ? "Showing 0 of 0 case studies"
            : `Showing ${startIdx + 1}–${Math.min(
                startIdx + pageSize,
                filtered.length
              )} of ${filtered.length} case studies`}
        </span>
        {hasActiveFilter ? (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#CC0000] font-semibold hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* 2-Column Editorial Portfolio Grid */}
      {paginated.length === 0 ? (
        <div className="border-y border-[#E0E0E0] py-14 text-center">
          <p className="font-sans text-xl font-semibold text-[#0A0A0A]">
            No projects match the current filter.
          </p>
          <p className="mt-2 text-sm text-[#383838]">
            Clear your search keyword or select All to view the full geotechnical
            portfolio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {paginated.map((project, idx) => (
            <article key={project.id} className="group flex flex-col">
              <Link
                href={`/projects/${project.slug}`}
                className="block overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]"
              >
                <div className="relative aspect-[16/10] w-full">
                  <MediaImage
                    asset={project.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    {...(idx === 0 && safePage === 1
                      ? { loading: "eager" as const, fetchPriority: "high" as const }
                      : {})}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="mt-5 flex-1 flex flex-col space-y-2.5">
                <p className="text-xs text-[#666666]">
                  <span className="font-semibold text-[#CC0000]">
                    {project.sector}
                  </span>
                  {" · "}
                  {project.year}
                  {" · "}
                  {project.scope}
                </p>

                <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#0A0A0A] leading-snug">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[#CC0000] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-xs text-[#666666]">
                  {project.location} · {project.client}
                </p>

                <p className="text-sm text-[#383838] leading-relaxed flex-1 pt-1">
                  {project.summary}
                </p>

                <div className="pt-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
                  >
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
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
          aria-label="Projects pagination"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E0E0E0] pt-6"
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
