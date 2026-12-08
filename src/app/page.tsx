import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getFeaturedProjects,
  getProcessSteps,
  getServices,
  getSiteSettings,
} from "@/lib/cms/repository";

export default async function HomePage() {
  const [settings, services, featuredProjects, processSteps] =
    await Promise.all([
      getSiteSettings(),
      getServices(),
      getFeaturedProjects(),
      getProcessSteps(),
    ]);

  const [leadProject, ...supportingProjects] = featuredProjects;

  return (
    <>
      {/* 1. MATTE-BLACK FACETED HERO (Derived Directly from Logo Canvas) */}
      <section className="logo-facets text-white border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D1D1D1]">
                Lalitpur, Nepal · NEC Registered Practice
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[0.025em] leading-[1.12] text-white">
                Geotechnical &amp; Foundation Engineering Across Nepal
              </h1>

              <p className="text-base sm:text-lg text-[#D1D1D1] leading-relaxed max-w-xl">
                {settings.companyName} delivers rotary borehole and diamond core
                drilling, IS/ASTM laboratory testing, slope stabilization, and
                deep foundation analysis across Himalayan and alluvial
                corridors.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  Request Site Investigation
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  Explore Case Studies
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212] border border-[#262626] border-t-2 border-t-[#E10600]">
                <Image
                  src="/images/hero-geotech.png"
                  alt="Rotary core drilling rig and geotechnical engineers inspecting rock cores at dusk"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E8E8E]">
                <span>
                  Rotary core logging &amp; river-pier subsurface exploration
                </span>
                <span className="font-mono text-[11px] text-[#D1D1D1]">
                  IS 1892 · ASTM D1586 · NBC 105
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Key Figures Bar */}
        <div className="border-t border-[#262626]">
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
        </div>
      </section>

      {/* 2. PRACTICE AREAS — CRISP ARCHITECTURAL WHITE */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
            <SectionHeading
              eyebrow="Practice Areas"
              title="Six Engineering Disciplines"
              description="From high-altitude diamond core rigs to calibrated triaxial shear testing, every investigation adheres to IS, ASTM, and Nepal Building Code standards."
            />

            <div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
              >
                View All Disciplines
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <figure className="hidden lg:block pt-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                <Image
                  src="/images/service-drilling.png"
                  alt="Hydraulic rotary drilling rig performing Standard Penetration Testing on site"
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#666666]">
                Hydraulic rotary drilling &amp; calibrated SPT logging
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

      {/* 3. SELECTED CASE STUDIES — LIGHT CONCRETE BAND */}
      <section className="bg-[#F3F3F3] py-20 lg:py-28 border-y border-[#E0E0E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Infrastructure Portfolio"
              title="Selected Case Studies"
              description="Representative bridge, commercial high-rise, and hydropower mandates delivered across Himalayan and alluvial formations."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors shrink-0"
            >
              All Case Studies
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

                <dl className="grid grid-cols-3 border-y border-[#C8C8C8] py-3.5 gap-3">
                  <div>
                    <dt className="text-[11px] text-[#666666]">Boreholes</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-[#0A0A0A] tabular-nums">
                      {leadProject.boreholes} Nos.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#666666]">Max Depth</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-[#0A0A0A] tabular-nums">
                      {leadProject.maxDepthMeters} m
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#666666]">Client</dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#0A0A0A] truncate">
                      {leadProject.client}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
                >
                  Read Technical Case Study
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
                    <span className="font-mono">
                      {project.boreholes} BH / {project.maxDepthMeters}m
                    </span>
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
                    Client: {project.client}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FIELD-TO-REPORT WORKFLOW — CRISP WHITE LINEAR TIMELINE */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Methodology"
            title="Field to Foundation Report"
            description="Every borehole log, undisturbed Shelby sample, and stress-strain curve moves through a traceable chain of custody prior to NEC engineer sign-off."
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

      {/* 5. CENTRAL LABORATORY & FLEET — MATTE-BLACK FACETED CONTRAST BAND */}
      <section className="logo-facets text-white py-20 lg:py-28 border-y border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212] border border-[#262626] border-t-2 border-t-[#E10600]">
              <Image
                src="/images/service-lab.png"
                alt="Nirbhaya Geotech Soil and Rock Mechanics Laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#8E8E8E]">
              Central Soil &amp; Rock Mechanics Laboratory — Jwagal, Lalitpur
            </figcaption>
          </figure>

          <div className="lg:col-span-6 space-y-8">
            <SectionHeading
              theme="dark"
              eyebrow="Laboratory & Fleet"
              title="Central Soil & Rock Laboratory"
              description="Our Lalitpur laboratory and seven wholly owned rotary rigs eliminate third-party scheduling bottlenecks—taking undisturbed Shelby tubes and HQ rock cores from borehole to verified Mohr-Coulomb parameters."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#262626]">
              {[
                {
                  title: "Triaxial & Oedometer Mechanics",
                  detail:
                    "UU/CU pore-pressure triaxial shear and 6-bank pneumatic consolidation cells.",
                },
                {
                  title: "2000 kN Rock Core UCS",
                  detail:
                    "Closed-loop compression frame for NX/NQ/HQ rock cores and Brazilian tensile checks.",
                },
                {
                  title: "Crawler & Hill-Slope Rigs",
                  detail:
                    "Three crawler rotary rigs (150 m) and four modular trail-access rigs (80 m).",
                },
                {
                  title: "Third-Party Sample Acceptance",
                  detail:
                    "Direct drop-off testing certificates for independent consultants and contractors.",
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
                href="/laboratory"
                className="inline-flex items-center gap-2 bg-[#E10600] hover:bg-[#B80400] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                Explore Lab Catalog
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#E10600] transition-colors"
              >
                Engineering Leadership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOVERNING STANDARDS & QUALITY ASSURANCE LEDGER */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <SectionHeading
              eyebrow="Standards & QA/QC"
              title="Governing Standards"
              description="Every field borelog, shear strength envelope, and foundation bearing report undergoes dual-engineer verification by NEC Class 'A' specialists before issue."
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
      <section className="bg-[#F3F3F3] border-t-2 border-[#0A0A0A] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A] leading-tight">
              Initiate a Site Investigation
            </h2>
            <p className="text-sm sm:text-base text-[#383838] leading-relaxed max-w-2xl">
              Send your project coordinates, structural scope, or tender BOQ. Our
              proposal desk returns drilling schedules and itemized test rates
              within 24 hours.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
            >
              Request a Geotechnical Proposal
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#383838] lg:justify-end">
              <a
                href={`tel:${settings.contact.phonePrimary.replace(/[^+\d]/g, "")}`}
                className="hover:text-[#0A0A0A] transition-colors"
              >
                {settings.contact.phonePrimary}
              </a>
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
