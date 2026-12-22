import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TeamSection } from "@/components/about/TeamSection";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings, getTeamMembers } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGES,
  serializeJsonLd,
} from "@/lib/seo";

const TITLE = "About the Practice & Engineering Leadership";
const DESCRIPTION =
  "Nirbhaya Geotech Engineering Company Pvt. Ltd. is an integrated engineering, architecture and construction consultancy established in Birtamode-4, Jhapa in 2020.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function AboutPage() {
  const [settings, team] = await Promise.all([
    getSiteSettings(),
    getTeamMembers(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      {/* Matte-Black Faceted Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-14 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
                Company Profile
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white max-w-3xl hero-text-shadow">
                Engineering with the ground in view.
              </h1>
              <p className="text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
                {settings.companyName} is an integrated engineering,
                architecture and construction consultancy in Birtamode-4,
                Jhapa — established in 2020 and built around one idea: measure
                the site first, then design for it.
              </p>
            </div>

            <dl className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-[#262626] border-y lg:border-y-0 border-[#262626]">
              {[
                { label: "Established", value: "2020" },
                { label: "Office", value: "Birtamode-4, Jhapa" },
                { label: "Disciplines", value: "09 Services" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="px-4 first:pl-0 last:pr-0 lg:px-0 lg:py-3.5 lg:first:pt-0 lg:last:pb-0"
                >
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-[#8E8E8E]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-10 pt-5 border-t border-[#262626] text-xs font-mono text-[#8E8E8E]">
            {settings.registrationNote}
          </p>
        </div>
      </section>

      {/* Who We Are — Editorial Statement & Practice Ledger */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="One practice, one set of drawings."
              description="Soil testing, structural analysis, architecture, 3D visualization, planning, estimating, valuation, surveying and construction support — delivered by one coordinated team instead of a chain of separate consultants."
            />

            <div className="space-y-4 text-sm sm:text-[15px] text-[#383838] leading-relaxed max-w-2xl">
              <p>
                Because the topographic survey, the soil report and the
                structural calculations come from the same practice, the
                assumptions on the drawings are the ones actually tested in the
                field. Owners work with a single point of contact, and
                contractors receive a coordinated package rather than
                overlapping sets of drawings.
              </p>
              <p>
                Our work across Jhapa and eastern Nepal ranges from individual
                residences and duplexes to commercial buildings, hospitality
                projects and institutional facilities. Every commission is
                documented — survey, investigation, design, BOQ and, where
                required, supervision and valuation.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
            >
              Explore the Nine Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <aside className="lg:col-span-5">
            <dl className="border-t-2 border-[#0A0A0A]">
              {[
                {
                  label: "Registered Name",
                  value: settings.companyName,
                },
                {
                  label: "Founded",
                  value: "2020 · Birtamode-4, Jhapa, Nepal",
                },
                {
                  label: "Practice",
                  value:
                    "Engineering · Architecture · Geotechnical Investigation · Construction",
                },
                {
                  label: "Design Standards",
                  value:
                    "NBC 105, IS codes and local municipal building requirements",
                },
                {
                  label: "Working Area",
                  value: "Jhapa and eastern Nepal",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-b border-[#E0E0E0]"
                >
                  <dt className="sm:col-span-4 text-[11px] uppercase tracking-[0.08em] text-[#666666] pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#0A0A0A] leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Field Practice Photograph */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <figure>
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0] border-t-2 border-t-[#0A0A0A]">
              <MediaImage
                asset={{
                  url: "/images/hero-geotech.png",
                  publicId: "nirbhaya/images/hero-geotech",
                  alt: "Geotechnical drilling rig and borehole core samples on a river valley site",
                  width: 1920,
                  height: 1080,
                }}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                cloudinaryOptions={{ width: 1440, crop: "limit" }}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666]">
              Field investigation — borehole logging and core sampling before
              foundation design begins.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Practice Pillars */}
      <section className="bg-[#F3F3F3] py-16 lg:py-24 border-y border-[#E0E0E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Practice Pillars"
            title="One Team from Ground to Handover"
            description="We keep survey, testing, design and construction knowledge inside the same practice — so decisions are made with the full project in view, not in isolated silos."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                index: "01",
                title: "One Coordinated Team",
                text: "Surveyors, soil testers, structural engineers, architects and 3D designers work from the same drawings. The result is fewer clashes, fewer assumptions and a smoother approval process.",
              },
              {
                index: "02",
                title: "Evidence Before Design",
                text: "Topographic surveys and soil testing establish the real site conditions before foundations and structural grids are fixed. Recommendations are written plainly for owners, engineers and contractors.",
              },
              {
                index: "03",
                title: "Clear Cost & Delivery",
                text: "Every design package is paired with measured quantities, a transparent BOQ and a realistic programme, so the client knows what the drawings will cost to build.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="border-t-2 border-[#0A0A0A] pt-5 space-y-2.5"
              >
                <span className="font-mono text-xs font-medium text-[#CC0000]">
                  {pillar.index}
                </span>
                <h3 className="font-sans text-lg font-semibold text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#383838] leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <TeamSection members={team} />

      {/* Closing Consultation Band */}
      <section className="bg-[#F3F3F3] border-t-2 border-[#0A0A0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
              Visit the Birtamode Office
            </h2>
            <p className="text-sm text-[#383838]">
              Schedule a site visit, soil sampling programme or design
              discussion at our Birtamode-4 office.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors shrink-0"
          >
            Contact Engineering Desk
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
