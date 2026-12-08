import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  FlaskConical,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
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

  return (
    <>
      {/* 1. OBSIDIAN ARCHITECTURAL HERO */}
      <section className="relative bg-[#0B0D10] text-white overflow-hidden">
        {/* Background Photography */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-geotech.png"
            alt="Rotary core drilling rig and geotechnical engineers inspecting rock cores at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-engineering-grid-dark opacity-70"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-white/15 bg-[#12151A]/90 px-3.5 py-1.5 mb-7">
              <span className="h-2 w-2 rounded-full bg-[#D91E1E]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-200">
                Geotechnical Investigation • Soil &amp; Rock Mechanics
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-white">
              Subsurface Precision for{" "}
              <span className="text-[#D91E1E]">Resilient</span> Civil
              Infrastructure.
            </h1>

            <p className="mt-6 text-base sm:text-xl text-stone-300 leading-relaxed max-w-2xl">
              {settings.companyName} delivers rotary borehole &amp; wireline
              diamond core drilling, IS/ASTM laboratory testing, slope
              stabilization, and deep foundation engineering across Nepal and
              Himalayan corridors.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors shadow-lg"
              >
                Request Site Investigation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-[#12151A]/80 hover:bg-[#1B2028] hover:border-white/50 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors"
              >
                Explore Case Studies
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Bottom Metrics Bar */}
          <div className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15 rounded-sm overflow-hidden">
            {settings.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0B0D10]/90 backdrop-blur-sm px-5 py-5 sm:px-6"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-stone-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORE GEOTECHNICAL SERVICES (Architectural Warm Stone) */}
      <section className="bg-[#F8F7F4] bg-engineering-grid py-20 lg:py-24 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="01 / Core Capabilities"
              title="Comprehensive Subsurface & Foundation Engineering"
              description="From high-altitude diamond core rigs to calibrated triaxial shear testing, every investigation is executed under strict IS, ASTM, and Nepal Building Code standards."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#111418] hover:text-[#D91E1E] transition-colors shrink-0"
            >
              View All 6 Disciplines
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="strata-card group flex flex-col rounded-sm border border-[#E2DFD7] bg-white p-7 hover:border-[#0B0D10] hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#D91E1E]">
                    SERVICE // {service.index}
                  </span>
                  <div className="h-10 w-10 rounded-sm bg-[#F0EEE9] border border-[#E2DFD7] flex items-center justify-center text-[#111418] group-hover:bg-[#0B0D10] group-hover:text-white group-hover:border-[#0B0D10] transition-colors">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[#111418] leading-snug group-hover:text-[#D91E1E] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-[#5A6472] leading-relaxed flex-1">
                  {service.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-[#F0EEE9] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {service.standards.slice(0, 2).map((std) => (
                      <span
                        key={std}
                        className="rounded-sm bg-[#F8F7F4] border border-[#E2DFD7] px-2 py-0.5 font-mono text-[10px] text-[#2C3440]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111418] group-hover:text-[#D91E1E] shrink-0">
                    Scope
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUBSURFACE INVESTIGATION WORKFLOW (Strata Band #F0EEE9) */}
      <section className="bg-[#F0EEE9] py-20 lg:py-24 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="02 / Field-to-Report Workflow"
            title="Four-Stage Engineering Rigor"
            description="Every borehole log, Shelby sample, and laboratory stress-strain curve moves through a traceable chain of custody before final NEC engineer sign-off."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-sm border border-[#CFCAC0] bg-white p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D91E1E] font-semibold">
                    {item.code}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#CFCAC0]">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#111418] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5A6472] leading-relaxed flex-1">
                  {item.summary}
                </p>
                <div className="mt-5 pt-3.5 border-t border-[#F0EEE9]">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#87919E]">
                    Deliverable
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-[#111418]">
                    {item.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED INFRASTRUCTURE CASE STUDIES */}
      <section className="bg-[#F8F7F4] py-20 lg:py-24 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="03 / Proven Ground Intelligence"
              title="Selected Infrastructure Case Studies"
              description="Representative bridge, commercial high-rise, and hydropower subsurface investigations executed across complex Himalayan and alluvial formations."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-sm border border-[#0B0D10] px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#111418] hover:bg-[#0B0D10] hover:text-white transition-colors shrink-0"
            >
              All Project Case Studies
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="strata-card group flex flex-col rounded-sm border border-[#E2DFD7] bg-white overflow-hidden hover:border-[#0B0D10] hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#12151A]">
                  <MediaImage
                    asset={project.image}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/75 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-sm bg-[#0B0D10]/90 border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                      {project.sector}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-stone-200">
                    <span className="inline-flex items-center gap-1.5">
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
                  <p className="mt-2.5 text-sm text-[#5A6472] leading-relaxed flex-1">
                    {project.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F0EEE9] flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#2C3440]">
                      {project.client}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#111418] group-hover:text-[#D91E1E] shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OBSIDIAN LABORATORY & DRILLING FLEET SPOTLIGHT */}
      <section className="bg-[#12151A] text-white py-20 lg:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-engineering-grid-dark opacity-45"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="04 / Central Soil & Rock Lab"
              title="Calibrated Testing & Heavy Rotary Fleet"
              description="Our Lalitpur central geotechnical laboratory and 7-rig drilling fleet eliminate third-party delays—taking undisturbed Shelby tubes and HQ rock cores from borehole to verified Mohr-Coulomb parameters."
              theme="dark"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  icon: FlaskConical,
                  title: "Triaxial & Consolidation",
                  text: "UU/CU pore-pressure triaxial shear & 6-bank oedometer settlement testing.",
                },
                {
                  icon: Compass,
                  title: "Wireline Rock Coring",
                  text: "Crawler & portable mountain rigs reaching 150 m HQ/NQ rock depth.",
                },
              ].map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-sm border border-white/10 bg-[#1B2028] p-4"
                >
                  <highlight.icon className="h-5 w-5 text-[#D91E1E] mb-2.5" />
                  <h3 className="font-display text-base font-semibold text-white">
                    {highlight.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-400 leading-relaxed">
                    {highlight.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/laboratory"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Explore Lab Matrix &amp; Equipment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 hover:border-white/50 px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Meet Engineering Leadership
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-sm border border-white/15 bg-[#0B0D10] p-2 shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/service-lab.png"
                  alt="Nirbhaya Geotech Soil and Rock Mechanics Laboratory"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D91E1E]" />
                  2000 kN Rock UCS Frame • Automated Triaxial • Soaked CBR
                </span>
                <span className="text-stone-400">JWAGAL, LALITPUR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STANDARDS & COMPLIANCE MATRIX */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D91E1E]">
                Codes &amp; Quality Compliance
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#111418]">
                Engineered to International &amp; National Standards
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-sm bg-[#F8F7F4] border border-[#E2DFD7] px-3.5 py-2 text-xs font-mono text-[#2C3440]">
              <ShieldCheck className="h-4 w-4 text-[#D91E1E]" />
              <span>Dual-Engineer Peer Review Protocol</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {settings.standards.map((std) => (
              <div
                key={std.code}
                className="rounded-sm border border-[#E2DFD7] bg-[#F8F7F4] p-5"
              >
                <p className="font-mono text-sm font-semibold text-[#D91E1E]">
                  {std.code}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#111418]">
                  {std.authority}
                </p>
                <p className="mt-2 text-xs text-[#5A6472] leading-relaxed">
                  {std.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNICAL PROPOSAL CTA BAND */}
      <section className="bg-[#0B0D10] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-sm border border-white/15 bg-[#12151A] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                <FileCheck2 className="h-4 w-4" />
                <span>Rapid Rig Mobilization</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Planning a Bridge, High-Rise, or Hydropower Investigation?
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Send us your project coordinates, structural scope, or tender BOQ. Our geotechnical proposal desk delivers drilling schedules and itemized test rates within 24 hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Request Geotechnical Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 hover:border-white/40 px-6 py-3 text-sm font-medium text-stone-200 transition-colors"
              >
                Browse Technical Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
