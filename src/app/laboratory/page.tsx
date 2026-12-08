import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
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
      {/* Obsidian Banner */}
      <section className="bg-[#0B0D10] text-white py-16 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Central Laboratory & Fleet"
              title="Calibrated Soil, Rock & Geophysical Capabilities"
              description="Our Lalitpur testing facility executes full index, triaxial shear, oedometer consolidation, CBR, and rock core UCS testing alongside 7 owned hydraulic drilling rigs."
              theme="dark"
            />
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-mono text-stone-300">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#12151A] border border-white/15 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D91E1E]" />
                IS 2720 &amp; ASTM D2850 / D7012
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#12151A] border border-white/15 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D91E1E]" />
                Third-Party Sample Acceptance
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-white/15 bg-[#12151A]">
              <Image
                src="/images/service-lab.png"
                alt="Geotechnical soil and rock mechanics testing laboratory"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Laboratory Test Matrix */}
      <section className="bg-[#F8F7F4] py-16 lg:py-20 border-b border-[#E2DFD7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <SectionHeading
            eyebrow="01 / Testing Directory"
            title="Standardized Laboratory & In-Situ Tests"
            description="Search or filter our complete testing catalog by discipline or IS/ASTM standard code."
          />
          <LabTestMatrix tests={labTests} />
        </div>
      </section>

      {/* Equipment & Rig Fleet */}
      <section className="bg-[#F0EEE9] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="02 / Owned Assets"
              title="Drilling Rigs & Instrumentation Fleet"
              description="In-house ownership of hydraulic rotary rigs, portable hill-slope core rigs, and automated lab frames guarantees schedule reliability."
            />
            <Link
              href="/contact?service=geotechnical-laboratory-testing"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-5 py-3 text-sm font-semibold text-white transition-colors shrink-0"
            >
              Book Lab Testing / Rig Dispatch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {equipment.map((item) => (
              <div
                key={item.id}
                className="rounded-sm border border-[#CFCAC0] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#D91E1E] font-semibold">
                      {item.category}
                    </span>
                    <Wrench className="h-4 w-4 text-[#5A6472]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111418] leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#5A6472] leading-relaxed">
                    {item.modelSpec}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F0EEE9] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="font-mono text-[#87919E]">Capacity</span>
                    <span className="font-semibold text-[#111418]">
                      {item.capacity}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono text-[#87919E]">Fleet Qty</span>
                    <span className="font-mono font-semibold text-[#D91E1E]">
                      {item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
