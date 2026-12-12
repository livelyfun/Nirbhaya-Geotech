"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Project, ProjectSector } from "@/types/cms";

const SECTORS: Array<"All" | ProjectSector> = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Infrastructure",
];

interface ProjectsFilterGridProps {
  projects: Project[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedSector, setSelectedSector] = useState<"All" | ProjectSector>(
    "All"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSector =
        selectedSector === "All" || project.sector === selectedSector;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.scope.toLowerCase().includes(q) ||
        project.services.some((service) => service.toLowerCase().includes(q)) ||
        project.summary.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [projects, selectedSector, query]);

  return (
    <div className="space-y-10">
      {/* Underlined Editorial Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#E0E0E0] pb-3">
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
                onClick={() => setSelectedSector(sector)}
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location, client, scope..."
            aria-label="Search projects"
            className="w-full border-b border-[#C8C8C8] bg-transparent pl-6 pr-2 py-2 text-sm text-[#0A0A0A] placeholder:text-[#666666] focus:outline-none focus:border-[#0A0A0A]"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#666666]">
        <span>
          Showing {filtered.length} of {projects.length} case studies
        </span>
        {selectedSector !== "All" || query ? (
          <button
            type="button"
            onClick={() => {
              setSelectedSector("All");
              setQuery("");
            }}
            className="text-[#CC0000] font-semibold hover:underline"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* 2-Column Editorial Portfolio Grid */}
      {filtered.length === 0 ? (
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
          {filtered.map((project) => (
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
    </div>
  );
}
