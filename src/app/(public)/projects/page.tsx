import type { Metadata } from "next";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { getProjectSummaries } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGES,
  serializeJsonLd,
} from "@/lib/seo";

const TITLE = "Selected Projects & Case Studies";
const DESCRIPTION =
  "Selected architecture, structural engineering, hospitality and mixed-use projects delivered by Nirbhaya Geotech Engineering Company in Birtamode, Jhapa and across eastern Nepal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjectSummaries();
  const totalServices = new Set(projects.flatMap((p) => p.services)).size;
  const sectorCount = new Set(projects.map((p) => p.sector)).size;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
              Selected Work
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white hero-text-shadow">
              Projects &amp; Case Studies
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
              Residential, commercial, hospitality and mixed-use projects
              designed and coordinated by our Birtamode studio — from site
              survey and soil testing through architecture, structure and 3D
              visualization.
            </p>
          </div>

          <dl className="lg:col-span-5 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-[#262626] pt-6 lg:pt-0 lg:pl-8 gap-4">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Featured Projects
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {projects.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Project Sectors
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {sectorCount}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8E8E8E]">
                Services Coordinated
              </dt>
              <dd className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#E10600] tabular-nums">
                {totalServices}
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
