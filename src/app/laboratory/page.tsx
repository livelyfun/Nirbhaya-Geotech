import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LabTestMatrix } from "@/components/laboratory/LabTestMatrix";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getEquipment, getLabTests } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Soil & Rock Testing Laboratory & Drilling Fleet",
  description:
    "IS 2720, IS 9143, and ASTM calibrated soil & rock mechanics laboratory in Lalitpur plus hydraulic rotary core rigs and geophysical profiling equipment.",
};

export default async function LaboratoryPage() {
  const [labTests, equipment] = await Promise.all([
    getLabTests(),
    getEquipment(),
  ]);

  return (
    <>
      {/* Matte-Black Faceted Banner */}
      <section className="logo-facets text-white pt-12 pb-12 lg:pt-16 lg:pb-16 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
                Central Laboratory &amp; Fleet
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white hero-text-shadow">
                Soil &amp; Rock Laboratory
              </h1>
              <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed hero-subtext-shadow">
                Our Lalitpur testing facility executes full index, triaxial
                shear, oedometer consolidation, CBR, and rock core UCS testing
                alongside seven wholly owned hydraulic drilling rigs.
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#D1D1D1]">
              <span>IS 2720 &amp; ASTM D2850 / D7012 Compliant</span>
              <span>Third-Party Sample Intake (Sun – Fri)</span>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212] border border-[#262626] border-t-2 border-t-[#E10600]">
              <Image
                src="/images/service-lab.png"
                alt="Geotechnical soil and rock mechanics testing laboratory"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#8E8E8E]">
              Central Soil &amp; Rock Mechanics Laboratory — Jwagal, Lalitpur
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Interactive Laboratory Test Matrix */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E0E0E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <SectionHeading
            eyebrow="Testing Directory"
            title="Standardized Laboratory & In-Situ Tests"
            description="Search or filter our testing catalog by engineering discipline or IS/ASTM standard code."
          />
          <LabTestMatrix tests={labTests} />
        </div>
      </section>

      {/* Equipment & Rig Fleet Specification Ledger */}
      <section className="bg-[#F3F3F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Owned Assets"
              title="Drilling Rigs & Instrumentation Fleet"
              description="In-house ownership of hydraulic rotary rigs, portable hill-slope core rigs, and automated lab frames ensures schedule certainty."
            />
            <Link
              href="/contact?service=geotechnical-laboratory-testing"
              className="inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors shrink-0"
            >
              Book Lab Testing / Rig Dispatch
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#C8C8C8]">
            {equipment.map((item) => (
              <div
                key={item.id}
                className="py-6 border-b border-[#C8C8C8] flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#CC0000]">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#0A0A0A] tabular-nums">
                      {item.quantity}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-[#0A0A0A]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#383838]">{item.modelSpec}</p>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#666666]">
                  <span>{item.application}</span>
                  <span className="font-mono text-[#0A0A0A] shrink-0">
                    {item.capacity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
