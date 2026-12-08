import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, HardHat, ShieldCheck } from "lucide-react";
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
      {/* Obsidian Intro Banner */}
      <section className="bg-[#0B0D10] text-white py-16 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Company Profile"
              title="Engineering Certainty Beneath Every Structure"
              description="Founded by geotechnical and engineering geology specialists, Nirbhaya Geotech Engineering Company Pvt. Ltd. bridges deep field exploration with actionable structural foundation parameters."
              theme="dark"
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-sm bg-[#12151A] border border-white/15 px-3.5 py-2 font-mono text-xs text-stone-200">
                <ShieldCheck className="h-4 w-4 text-[#D91E1E]" />
                {settings.registrationNote}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-white/15 bg-[#12151A]">
              <Image
                src="/images/about-team.png"
                alt="Senior geotechnical engineers reviewing geological logs and rock core boxes"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QHSE & Engineering Pillars */}
      <section className="bg-[#F8F7F4] py-16 lg:py-20 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="01 / Practice Pillars"
            title="Quality, Health, Safety & Technical Accountability"
            description="Himalayan geology demands zero guesswork. Our field crews and lab analysts operate under traceable quality assurance and zero-compromise site safety."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "Dual-Signatory Engineering Review",
                text: "Every borehole log, triaxial curve, and bearing capacity recommendation undergoes independent verification by a senior NEC Class 'A' geotechnical engineer prior to issue.",
              },
              {
                icon: HardHat,
                title: "Zero-Incident Field Mobilization",
                text: "Strict PPE compliance, river-jetty life safety harnesses, slope rockfall spotters, and daily rig hydraulic inspections across remote mountain and urban sites.",
              },
              {
                icon: CheckCircle2,
                title: "Transparent Chain of Custody",
                text: "GPS-tagged borehole coordinates, photographed core boxes, wax-sealed Shelby UDS tubes, and calibrated load-cell logs accompany every project deliverable.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-[#E2DFD7] bg-white p-7 space-y-3"
              >
                <div className="h-10 w-10 rounded-sm bg-[#0B0D10] text-white flex items-center justify-center">
                  <pillar.icon className="h-5 w-5 text-[#D91E1E]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#111418]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5A6472] leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F0EEE9] py-16 lg:py-20 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <SectionHeading
            eyebrow="02 / Engineering Leadership"
            title="Principal Geologists & Geotechnical Directors"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="rounded-sm border border-[#CFCAC0] bg-white p-7 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111418]">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#D91E1E]">
                      {member.role}
                    </p>
                  </div>
                  <span className="rounded-sm bg-[#0B0D10] px-2.5 py-1 font-mono text-xs text-white shrink-0">
                    {member.experienceYears}+ Yrs
                  </span>
                </div>

                <p className="font-mono text-xs text-[#5A6472]">
                  {member.credentials}
                </p>

                <p className="text-sm text-[#2C3440] leading-relaxed">
                  {member.bio}
                </p>

                <div className="pt-3 border-t border-[#F0EEE9]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#87919E] block">
                    Specialization
                  </span>
                  <span className="text-xs font-semibold text-[#111418]">
                    {member.specialization}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B0D10] text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Partner with Nirbhaya Geotech on Your Next Mandate
            </h2>
            <p className="mt-2 text-sm text-stone-300">
              Schedule a pre-tender technical discussion or visit our Lalitpur central testing laboratory.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-6 py-3.5 text-sm font-semibold text-white transition-colors shrink-0"
          >
            Contact Engineering Desk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
