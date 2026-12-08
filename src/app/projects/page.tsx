import type { Metadata } from "next";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { getProjects } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Project Portfolio & Case Studies",
  description:
    "Geotechnical investigation case studies across bridges, highways, hydropower headworks, urban high-rise shoring, and landslide stabilization.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const totalBoreholes = projects.reduce((sum, p) => sum + p.boreholes, 0);
  const maxDepth = Math.max(...projects.map((p) => p.maxDepthMeters));

  return (
    <>
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
              Case Studies
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white hero-text-shadow">
              Infrastructure Portfolio
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
              Selected geotechnical exploration, diamond core drilling, and
              slope remediation mandates delivered for public infrastructure
              agencies and private developers.
            </p>
          </div>

          <dl className="lg:col-span-5 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-[#262626] pt-6 lg:pt-0 lg:pl-8 gap-4">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Case Studies
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {projects.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Boreholes Logged
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {totalBoreholes}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Max Core Depth
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#E10600] tabular-nums">
                {maxDepth} m
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProjectsFilterGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
