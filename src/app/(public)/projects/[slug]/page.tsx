import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { getProjectBySlug, getProjectSummaries } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  buildProjectJsonLd,
  resolveOgImageUrl,
  serializeJsonLd,
} from "@/lib/seo";

export const instant = false;

export async function generateStaticParams() {
  const projects = await getProjectSummaries();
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
  const url = `/projects/${project.slug}`;
  const ogImage = resolveOgImageUrl(project.image);
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: project.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [ogImage],
    },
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
    getProjectSummaries(),
  ]);

  if (!project) {
    notFound();
  }

  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  const projectJsonLd = buildProjectJsonLd(project);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(projectJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      {/* Matte-Black Faceted Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 hero-subtext-shadow">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D1D1D1] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E10600]" />
              Projects / {project.sector}
            </Link>
            <span className="text-xs text-[#8E8E8E]">
              {project.location} · {project.year}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] leading-[1.1] text-white max-w-4xl hero-text-shadow">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#D1D1D1] leading-relaxed max-w-3xl hero-subtext-shadow">
            {project.summary}
          </p>
        </div>
      </section>

      {/* Hero Site Photograph & Key Findings Data Bar */}
      <section className="bg-white pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <figure>
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
              <MediaImage
                asset={project.image}
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666]">
              {project.image.alt}
            </figcaption>
          </figure>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#E0E0E0] divide-y sm:divide-y-0 lg:divide-x divide-[#E0E0E0]">
            {project.keyFindings.map((finding, idx) => (
              <div
                key={finding.parameter}
                className={`py-5 ${idx > 0 ? "lg:pl-6" : ""} ${
                  idx < project.keyFindings.length - 1 ? "lg:pr-6" : ""
                }`}
              >
                <dt className="text-xs text-[#666666]">{finding.parameter}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-[#0A0A0A]">
                  {finding.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Case Study Narrative & Project Facts Ledger */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Design Brief
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
                Site Context &amp; Project Brief
              </h2>
              <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="border-t border-[#E0E0E0] pt-8 space-y-3">
              <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Design &amp; Engineering Process
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
                Planning, Coordination &amp; 3D Visualization
              </h2>
              <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                {project.methodology}
              </p>
            </div>

            <div className="border-t border-[#E0E0E0] pt-8 space-y-3">
              <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Project Outcome
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
                Delivered Design &amp; Built Result
              </h2>
              <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#F3F3F3] border border-[#E0E0E0] p-7 space-y-6">
              <h3 className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Project Facts
              </h3>

              <dl className="space-y-4 text-sm">
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Client / Authority</dt>
                  <dd className="mt-1 font-semibold text-[#0A0A0A]">
                    {project.client}
                  </dd>
                </div>
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Location</dt>
                  <dd className="mt-1 font-semibold text-[#0A0A0A]">
                    {project.location}
                  </dd>
                </div>
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Scope of Work</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    {project.scope}
                  </dd>
                </div>
                <div className="border-b border-[#C8C8C8] pb-3.5">
                  <dt className="text-xs text-[#666666]">Services</dt>
                  <dd className="mt-1 text-xs text-[#0A0A0A]">
                    {project.services.join(" · ")}
                  </dd>
                </div>
                <div className="pb-1">
                  <dt className="text-xs text-[#666666]">
                    Applicable Standards
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs text-[#0A0A0A]">
                    {project.standards.join(" · ")}
                  </dd>
                </div>
              </dl>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
              >
                Discuss a Similar Project
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
                More Case Studies
              </h3>
              <div className="border-t border-[#E0E0E0]">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/projects/${item.slug}`}
                    className="group block py-4 border-b border-[#E0E0E0] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#CC0000]">
                      <span>{item.sector}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#666666] group-hover:text-[#CC0000]" />
                    </div>
                    <p className="font-sans text-sm font-semibold text-[#0A0A0A] group-hover:text-[#CC0000] transition-colors leading-snug">
                      {item.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#666666]">
                      {item.year} · {item.scope}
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
