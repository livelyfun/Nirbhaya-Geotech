import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings, getTeamMembers } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "About the Practice & Engineering Leadership",
  description:
    "Nirbhaya Geotech Engineering Company Pvt. Ltd. is an integrated engineering, architecture and construction consultancy established in Birtamode-4, Jhapa in 2020.",
};

export default async function AboutPage() {
  const [settings, team] = await Promise.all([
    getSiteSettings(),
    getTeamMembers(),
  ]);

  return (
    <>
      {/* Matte-Black Faceted Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-4">
          <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
            Company Profile
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white max-w-3xl hero-text-shadow">
            About Nirbhaya Geotech
          </h1>
          <p className="text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
            Established in Birtamode in 2020, {settings.companyName} brings
            engineering, architecture, soil testing, 3D visualization and
            construction services into one coordinated practice.
          </p>
          <p className="pt-2 text-xs font-mono text-[#8E8E8E]">
            {settings.registrationNote}
          </p>
        </div>
      </section>

      {/* Editorial Team Photograph */}
      <section className="bg-white pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <figure>
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
              <Image
                src="/images/projects/resort-courtyard.jpg"
                alt="Garden courtyard hospitality project designed in Birtamode, Jhapa"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666]">
              Selected work — garden courtyard hospitality project, Birtamode,
              Jhapa.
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

      {/* Leadership Directory */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <SectionHeading
            eyebrow="Engineering Leadership"
            title="Principal Engineer & Director"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E0E0E0]">
            {team.map((member) => (
              <div
                key={member.id}
                className="py-8 border-b border-[#E0E0E0] space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-[#0A0A0A]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#CC0000]">
                      {member.role}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#666666] shrink-0 pt-1 tabular-nums">
                    {member.experienceYears}+ Yrs
                  </span>
                </div>

                <p className="font-mono text-xs text-[#666666]">
                  {member.credentials}
                </p>

                <p className="text-sm text-[#383838] leading-relaxed">
                  {member.bio}
                </p>

                <p className="pt-1 text-xs text-[#0A0A0A]">
                  <span className="text-[#666666]">Specialization: </span>
                  {member.specialization}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
