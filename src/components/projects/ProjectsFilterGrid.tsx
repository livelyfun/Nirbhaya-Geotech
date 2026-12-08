"use client";

import Link from "next/link";
import { ArrowUpRight, Layers, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Project, ProjectSector } from "@/types/cms";

const SECTORS: Array<"All" | ProjectSector> = [
  "All",
  "Bridge & Highway",
  "Hydropower",
  "High-Rise & Commercial",
  "Slope & Landslide",
];

interface ProjectsFilterGridProps {
  projects: Project[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedSector, setSelectedSector] = useState<"All" | ProjectSector>("All");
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
        project.summary.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [projects, selectedSector, query]);

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2DFD7]">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by sector">
          {SECTORS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSector(sector)}
                className={`px-3.5 py-2 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#0B0D10] text-white border border-[#0B0D10]"
                    : "bg-white text-[#2C3440] border border-[#E2DFD7] hover:border-[#0B0D10]"
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-[#5A6472] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location, client, scope..."
            aria-label="Search projects"
            className="w-full rounded-sm border border-[#E2DFD7] bg-white pl-9 pr-3 py-2 text-sm text-[#111418] placeholder:text-[#87919E] focus:outline-none focus:border-[#0B0D10]"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#5A6472]">
        <span>
          Showing {filtered.length} of {projects.length} Case Studies
        </span>
        {selectedSector !== "All" || query ? (
          <button
            type="button"
            onClick={() => {
              setSelectedSector("All");
              setQuery("");
            }}
            className="text-[#D91E1E] hover:underline"
          >
            Reset Filters
          </button>
        ) : null}
      </div>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#E2DFD7] bg-white p-12 text-center">
          <p className="font-display text-lg font-semibold text-[#111418]">
            No projects match the current filter.
          </p>
          <p className="mt-2 text-sm text-[#5A6472]">
            Clear your search keyword or select All sectors to view the full geotechnical portfolio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="strata-card group flex flex-col rounded-sm border border-[#E2DFD7] bg-white overflow-hidden hover:border-[#0B0D10] hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#12151A]">
                <MediaImage
                  asset={project.image}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center rounded-sm bg-[#0B0D10]/90 backdrop-blur-sm border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                    {project.sector}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-stone-200">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5 text-[#D91E1E]" />
                    {project.boreholes} BH • -{project.maxDepthMeters}m Max
                  </span>
                  <span>{project.year}</span>
                </div>
              </div>

              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs text-[#5A6472] mb-2">
                  <MapPin className="h-3.5 w-3.5 text-[#D91E1E] shrink-0" />
                  <span>{project.location}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#111418] leading-snug group-hover:text-[#D91E1E] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#5A6472] leading-relaxed line-clamp-3 flex-1">
                  {project.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F0EEE9] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#2C3440]">
                    {project.standards.slice(0, 2).join(" • ")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111418] group-hover:text-[#D91E1E] transition-colors">
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
