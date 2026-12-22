import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getFeaturedProjectSummaries,
  getProcessSteps,
  getServiceSummaries,
  getSiteSettings,
} from "@/lib/cms/repository";

import { DEFAULT_OG_IMAGES } from "@/lib/seo";

const HOME_TITLE =
  "Nirbhaya Geotech Engineering Company Pvt. Ltd. | Engineering, Architecture & Construction";
const HOME_DESCRIPTION =
  "Integrated engineering, architecture and construction consultancy in Birtamode-4, Jhapa. Soil testing, structural analysis, architectural planning, 3D visualization, planning with DPR, estimating, valuation, surveying and construction supervision.";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: "Nirbhaya Geotech Engineering",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: DEFAULT_OG_IMAGES,
  },
};

export default async function HomePage() {
  const [settings, services, featuredProjects, processSteps] =
    await Promise.all([
      getSiteSettings(),
      getServiceSummaries(),
      getFeaturedProjectSummaries(),
      getProcessSteps(),
    ]);

  const [leadProject, ...supportingProjects] = featuredProjects;

  return (
    <>
      {/* 1. HERO — REAL PROJECT IMAGERY WITH EDITORIAL TYPOGRAPHY */}
      <section className="relative w-full min-h-[560px] sm:min-h-[620px] lg:h-[calc(100vh-5.125rem)] lg:max-h-[860px] overflow-hidden bg-[#0A0A0A] border-b border-[#262626] flex items-center">
        <MediaImage
          asset={{
            url: "/images/hero-birtamode-duplex.jpg",
            publicId: "nirbhaya/images/hero-birtamode-duplex",
            alt: "Modern duplex residence designed by Nirbhaya Geotech in Birtamode, Jhapa",
            width: 1920,
            height: 1080,
          }}
          fill
          preload
          sizes="100vw"
          cloudinaryOptions={{ width: 1600, crop: "limit" }}
          className="object-cover object-center"
        />

        {/* Directional legibility scrim for the project render */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/55 to-[#0A0A0A]/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 via-transparent to-[#0A0A0A]/20"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
          <div className="max-w-2xl space-y-6">
            <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5E5E5] hero-subtext-shadow">
              Birtamode-4, Jhapa · Established 2020
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[0.025em] leading-[1.1] text-white hero-text-shadow">
              From the ground up, engineered under one roof.
            </h1>

            <p className="text-base sm:text-lg text-[#E5E5E5] leading-relaxed max-w-xl hero-subtext-shadow">
              {settings.companyName} brings soil testing, structural analysis,
              architecture, 3D visualization, planning, valuation and surveying
              together in one Birtamode practice — so your project moves from
              survey to structure without handover gaps.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
              >
                Start Your Project
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 border border-white/40 bg-[#0A0A0A]/55 lg:bg-[#0A0A0A]/35 lg:backdrop-blur-xs hover:bg-white hover:text-[#0A0A0A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
              >
                Explore Our Work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Figures Strip */}
      <section className="bg-[#0A0A0A] text-white border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#262626]">
          {settings.heroStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-7 sm:py-8 ${
                idx % 2 === 1 ? "pl-6 lg:pl-8" : "pr-6"
              } ${idx > 0 ? "lg:px-8" : "lg:pr-8"}`}
            >
              <p className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-[0.02em] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-[#8E8E8E]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. SERVICES — NINE INTEGRATED PRACTICE AREAS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
            <SectionHeading
              eyebrow="Practice Areas"
              title="Nine Integrated Services"
              description="One practice for the whole project: soil and materials testing, structural design, architecture, 3D visualization, planning, costing, valuation, surveying and construction support."
            />

            <div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <figure className="hidden lg:block pt-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                <MediaImage
                  asset={{
                    url: "/images/projects/contemporary-villa.jpg",
                    publicId: "nirbhaya/projects/contemporary-villa",
                    alt: "Contemporary villa with timber screens and planted balconies",
                    width: 1920,
                    height: 1080,
                  }}
                  fill
                  sizes="33vw"
                  cloudinaryOptions={{ width: 800, crop: "limit" }}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#666666]">
                Architecture, structure and 3D visualization coordinated as one
                design.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#E0E0E0]">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-5 border-b border-[#E0E0E0] py-6 sm:py-7 px-3 -mx-3 hover:bg-[#F3F3F3] transition-colors"
                >
                  <div className="flex items-start gap-5 sm:gap-7">
                    <span className="font-mono text-xs font-medium text-[#CC0000] tabular-nums pt-1 shrink-0">
                      {service.index}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-sans text-xl sm:text-[1.35rem] font-semibold tracking-[-0.015em] text-[#0A0A0A] group-hover:text-[#CC0000] transition-colors leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#383838] leading-relaxed max-w-xl">
                        {service.summary}
                      </p>
                      <p className="font-mono text-[11px] text-[#666666] pt-0.5">
                        {service.standards.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#666666] group-hover:text-[#CC0000] shrink-0 mt-1.5 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED PROJECTS — LIGHT CONCRETE BAND */}
      <section className="cv-auto bg-[#F3F3F3] py-20 lg:py-28 border-y border-[#E0E0E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects We Have Designed"
              description="Residential, commercial and hospitality projects across Jhapa — documented from the first site visit through architectural design, structure and 3D visualization."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors shrink-0"
            >
              All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {leadProject ? (
            <article className="pb-14 mb-14 border-b border-[#C8C8C8] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Link
                href={`/projects/${leadProject.slug}`}
                className="lg:col-span-7 block overflow-hidden bg-white border border-[#E0E0E0] group"
              >
                <div className="relative aspect-[16/10] w-full">
                  <MediaImage
                    asset={leadProject.image}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#CC0000]">
                    {leadProject.sector} · {leadProject.year}
                  </p>
                  <h3 className="font-sans text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] leading-[1.2] text-[#0A0A0A]">
                    <Link
                      href={`/projects/${leadProject.slug}`}
                      className="hover:text-[#CC0000] transition-colors"
                    >
                      {leadProject.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#666666]">{leadProject.location}</p>
                </div>

                <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                  {leadProject.summary}
                </p>

                <p className="font-mono text-[11px] text-[#666666]">
                  {leadProject.scope}
                </p>

                <dl className="grid grid-cols-2 border-y border-[#C8C8C8] py-3.5 gap-3">
                  <div>
                    <dt className="text-[11px] text-[#666666]">Client</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#0A0A0A]">
                      {leadProject.client}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#666666]">Sector</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#0A0A0A]">
                      {leadProject.sector}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
                >
                  Read Project Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {supportingProjects.slice(0, 2).map((project) => (
              <article key={project.id} className="group flex flex-col">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block overflow-hidden bg-white border border-[#E0E0E0]"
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

                <div className="mt-5 space-y-2 flex-1 flex flex-col">
                  <p className="text-xs text-[#666666]">
                    <span className="font-semibold text-[#CC0000]">
                      {project.sector}
                    </span>
                    {" · "}
                    {project.location}
                    {" · "}
                    <span className="font-mono">{project.year}</span>
                  </p>

                  <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#0A0A0A] leading-snug">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-[#CC0000] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#383838] leading-relaxed flex-1">
                    {project.summary}
                  </p>

                  <p className="pt-2 text-xs text-[#666666]">
                    Scope: {project.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WORKFLOW — CRISP WHITE LINEAR TIMELINE */}
      <section className="cv-auto bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="How We Work"
            title="From First Visit to Final Handover"
            description="A single project team carries the work from site measurement and soil testing through design, approval, costing and construction support."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[#0A0A0A] pt-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#CC0000]">
                    Stage {item.step}
                  </span>
                  <h3 className="mt-3 font-sans text-lg font-semibold text-[#0A0A0A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#383838] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-[#E0E0E0]">
                  <span className="block text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                    Deliverable
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-[#0A0A0A]">
                    {item.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOIL TESTING & MATERIALS — MATTE-BLACK CONTRAST BAND */}
      <section className="cv-auto logo-facets text-white py-20 lg:py-28 border-y border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212] border border-[#262626] border-t-2 border-t-[#E10600]">
              <MediaImage
                asset={{
                  url: "/images/service-lab.png",
                  publicId: "nirbhaya/images/service-lab",
                  alt: "Soil testing laboratory with triaxial apparatus and prepared specimens",
                  width: 1200,
                  height: 896,
                }}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                cloudinaryOptions={{ width: 1080, crop: "limit" }}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#8E8E8E]">
              Soil testing and reporting — field sampling, laboratory testing
              and foundation recommendations.
            </figcaption>
          </figure>

          <div className="lg:col-span-6 space-y-8">
            <SectionHeading
              theme="dark"
              eyebrow="Soil Testing & Materials"
              title="Soil Testing & Reporting"
              description="Every structure starts below ground. We investigate the soil, test the materials and translate the results into safe bearing capacity, settlement estimates and foundation recommendations that your structural engineer can use."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#262626]">
              {[
                {
                  title: "Field Sampling & SPT",
                  detail:
                    "Boreholes, standard penetration testing, undisturbed sampling and groundwater monitoring.",
                },
                {
                  title: "Index, Shear & Consolidation",
                  detail:
                    "Grain size, Atterberg limits, triaxial shear, direct shear and oedometer settlement testing.",
                },
                {
                  title: "CBR, Proctor & Materials",
                  detail:
                    "Compaction, soaked CBR, concrete cube and steel reinforcement testing for construction quality.",
                },
                {
                  title: "Foundation Recommendations",
                  detail:
                    "Safe bearing capacity, footing sizing, settlement checks and liquefaction screening for NBC 105.",
                },
              ].map((spec, idx) => (
                <div
                  key={spec.title}
                  className={`py-5 border-b border-[#262626] ${
                    idx % 2 === 0 ? "sm:pr-6" : "sm:pl-6 sm:border-l"
                  }`}
                >
                  <h3 className="text-sm font-semibold text-white">
                    {spec.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#D1D1D1] leading-relaxed">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/services/soil-testing-reporting"
                className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#B80400] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                Soil Testing Service
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#E10600] transition-colors"
              >
                About the Practice
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STANDARDS & QUALITY ASSURANCE LEDGER */}
      <section className="cv-auto bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <SectionHeading
              eyebrow="Standards & QA/QC"
              title="Codes We Design To"
              description="Design, testing and reporting follow the applicable Nepal Building Code, Indian Standards and municipal requirements — with clear assumptions stated in every report."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#E0E0E0]">
              {settings.standards.map((std) => (
                <div
                  key={std.code}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-[#E0E0E0] items-baseline"
                >
                  <div className="sm:col-span-4 font-mono text-sm font-medium text-[#CC0000]">
                    {std.code}
                  </div>
                  <div className="sm:col-span-4 text-sm font-semibold text-[#0A0A0A]">
                    {std.authority}
                  </div>
                  <div className="sm:col-span-4 text-sm text-[#383838]">
                    {std.scope}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONSULTATION BAND */}
      <section className="cv-auto bg-[#F3F3F3] border-t-2 border-[#0A0A0A] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A] leading-tight">
              Start with a Site Visit
            </h2>
            <p className="text-sm sm:text-base text-[#383838] leading-relaxed max-w-2xl">
              Share your plot location, building type and the services you need.
              We will review the site, confirm the scope and send a written
              proposal with a realistic programme.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
            >
              Request a Consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#383838] lg:justify-end">
              <span>
                {settings.address.line1}, {settings.address.city}
              </span>
              <a
                href={`mailto:${settings.contact.email}`}
                className="hover:text-[#0A0A0A] transition-colors"
              >
                {settings.contact.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
