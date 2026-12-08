import type { Metadata } from "next";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
      <section className="bg-[#0B0D10] text-white py-16 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Infrastructure Portfolio"
            title="Subsurface Investigation Case Studies"
            description="Selected geotechnical exploration, diamond core drilling, and slope remediation mandates delivered for public infrastructure agencies and private developers."
            theme="dark"
          />

          <div className="grid grid-cols-3 gap-4 shrink-0">
            <div className="rounded-sm border border-white/15 bg-[#12151A] px-4 py-3">
              <p className="font-display text-2xl font-bold text-white">
                {projects.length}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                Featured Cases
              </p>
            </div>
            <div className="rounded-sm border border-white/15 bg-[#12151A] px-4 py-3">
              <p className="font-display text-2xl font-bold text-white">
                {totalBoreholes}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                Case Boreholes
              </p>
            </div>
            <div className="rounded-sm border border-white/15 bg-[#12151A] px-4 py-3">
              <p className="font-display text-2xl font-bold text-[#D91E1E]">
                -{maxDepth}m
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                Max Core Depth
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProjectsFilterGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
