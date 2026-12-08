import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings, getTeamMembers } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "About & Engineering Leadership",
  description:
    "Learn about Nirbhaya Geotech Engineering Company Pvt. Ltd., our NEC-registered geotechnical engineers, QHSE safety protocols, and South Asian project heritage.",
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
            Founded by geotechnical and engineering geology specialists,{" "}
            {settings.companyName} bridges deep field exploration with
            actionable structural foundation parameters.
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
                src="/images/about-team.png"
                alt="Senior geotechnical engineers reviewing borehole logs and rock core samples"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#666666]">
              Senior geotechnical engineers reviewing borehole logs and rock
              core samples
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Practice Pillars */}
      <section className="bg-[#F3F3F3] py-16 lg:py-24 border-y border-[#E0E0E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Practice Pillars"
            title="Technical Accountability & Safety"
            description="Himalayan geology demands verified measurements. Our field crews and lab analysts operate under traceable quality assurance and strict site safety."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                index: "01",
                title: "Dual-Signatory Engineering Review",
                text: "Every borehole log, triaxial curve, and bearing capacity recommendation undergoes independent verification by a senior NEC Class 'A' geotechnical engineer prior to issue.",
              },
              {
                index: "02",
                title: "Zero-Incident Field Mobilization",
                text: "Strict PPE compliance, river-jetty life safety harnesses, slope rockfall spotters, and daily rig hydraulic inspections across remote mountain and urban sites.",
              },
              {
                index: "03",
                title: "Transparent Chain of Custody",
                text: "GPS-tagged borehole coordinates, photographed core boxes, wax-sealed Shelby UDS tubes, and calibrated load-cell logs accompany every project deliverable.",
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
            title="Principal Geologists & Directors"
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
              Partner with Nirbhaya Geotech
            </h2>
            <p className="text-sm text-[#383838]">
              Schedule a pre-tender technical discussion or visit our Lalitpur
              central testing laboratory.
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
