import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getServices } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Geotechnical Engineering Services",
  description:
    "Explore soil investigation, rotary & diamond core drilling, IS/ASTM soil & rock laboratory testing, slope stabilization, deep foundation shoring, and geophysical surveys.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      {/* Obsidian Page Banner */}
      <section className="bg-[#0B0D10] text-white py-16 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Engineering Disciplines"
            title="Specialized Geotechnical & Subsurface Services"
            description="End-to-end subsurface intelligence combining rotary borehole drilling, wireline rock coring, calibrated central laboratory mechanics, and finite-element foundation design."
            theme="dark"
          />
        </div>
      </section>

      {/* Detailed Service Cards List */}
      <section className="bg-[#F8F7F4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          {services.map((service, idx) => (
            <article
              key={service.id}
              className="rounded-sm border border-[#E2DFD7] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`relative min-h-[260px] lg:min-h-[360px] lg:col-span-5 bg-[#12151A] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <MediaImage
                  asset={service.image}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-sm bg-[#0B0D10]/90 border border-white/15 px-2.5 py-1 font-mono text-xs text-white">
                    DISCIPLINE // {service.index}
                  </span>
                  <div className="h-9 w-9 rounded-sm bg-[#D91E1E] text-white flex items-center justify-center">
                    <ServiceIcon name={service.iconName} className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div
                className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.standards.map((std) => (
                      <span
                        key={std}
                        className="rounded-sm bg-[#F8F7F4] border border-[#E2DFD7] px-2.5 py-1 font-mono text-[11px] text-[#2C3440]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111418]">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-[#5A6472] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.deliverables.slice(0, 4).map((del) => (
                      <div key={del} className="flex items-start gap-2 text-xs text-[#2C3440]">
                        <CheckCircle2 className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F0EEE9] flex flex-wrap items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#0B0D10] hover:bg-[#1B2028] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    Full Technical Scope
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#D91E1E] text-[#D91E1E] hover:bg-[#D91E1E] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                  >
                    Request Proposal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
