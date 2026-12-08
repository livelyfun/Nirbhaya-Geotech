import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MapPin,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { getProjectBySlug, getProjects } from "@/lib/cms/repository";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      {/* Obsidian Header Banner */}
      <section className="bg-[#0B0D10] text-white py-14 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Project Portfolio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-[#D91E1E] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white font-semibold">
                  {project.sector}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-stone-300">
                  <MapPin className="h-3.5 w-3.5 text-[#D91E1E]" />
                  {project.location}
                </span>
                <span className="font-mono text-xs text-stone-400">
                  YEAR // {project.year}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden border border-white/15 bg-[#12151A]">
                <MediaImage
                  asset={project.image}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="bg-[#F8F7F4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Narrative */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                01 // Subsurface Challenge
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111418]">
                Geological &amp; Site Constraints
              </h2>
              <p className="text-sm sm:text-base text-[#2C3440] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                02 // Field &amp; Laboratory Execution
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111418]">
                Investigation Methodology
              </h2>
              <p className="text-sm sm:text-base text-[#2C3440] leading-relaxed">
                {project.methodology}
              </p>
            </div>

            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                03 // Engineering Impact
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111418]">
                Foundation &amp; Design Outcome
              </h2>
              <p className="text-sm sm:text-base text-[#2C3440] leading-relaxed">
                {project.outcome}
              </p>
            </div>

            {/* Key Findings Table */}
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#111418] mb-5">
                Key Geotechnical Findings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.keyFindings.map((finding) => (
                  <div
                    key={finding.parameter}
                    className="rounded-sm border border-[#F0EEE9] bg-[#F8F7F4] p-4"
                  >
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5A6472]">
                      {finding.parameter}
                    </span>
                    <span className="mt-1 block font-display text-base font-bold text-[#111418]">
                      {finding.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Specs Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-sm bg-[#0B0D10] text-white p-7 border border-white/10 space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                <Layers className="h-4 w-4" />
                <span>Technical Summary</span>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Client / Authority
                  </dt>
                  <dd className="mt-1 font-semibold text-white">
                    {project.client}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Boreholes &amp; Max Depth
                  </dt>
                  <dd className="mt-1 font-semibold text-white">
                    {project.boreholes} Boreholes • -{project.maxDepthMeters}m Max Depth
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Applicable Standards
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.standards.map((std) => (
                      <span
                        key={std}
                        className="rounded-sm bg-[#1B2028] border border-white/15 px-2 py-0.5 font-mono text-[11px] text-stone-200"
                      >
                        {std}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Plan a Similar Investigation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Related Case Studies */}
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#5A6472]">
                More Case Studies
              </h3>
              <div className="space-y-3">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/projects/${item.slug}`}
                    className="group block rounded-sm border border-[#F0EEE9] bg-[#F8F7F4] p-4 hover:border-[#0B0D10] transition-colors"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#D91E1E]">
                      <span>{item.sector}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-[#111418] group-hover:text-[#D91E1E] transition-colors">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-[#5A6472] inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-[#D91E1E]" />
                      {item.boreholes} BH • -{item.maxDepthMeters}m
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
