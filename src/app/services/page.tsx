import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { getServices } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Engineering, Architecture & Construction Services",
  description:
    "Explore soil testing and reporting, structural analysis, architectural planning, interior and exterior 3D design, rural and urban planning with DPR, estimating, property valuation, surveying and construction consulting.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      {/* Matte-Black Faceted Page Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
            What We Do
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white max-w-3xl hero-text-shadow">
            Engineering &amp; Design Services
          </h1>
          <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
            Nine connected services covering the full life of a project — from
            field survey and soil testing through structural analysis,
            architecture, 3D visualization, costing, valuation and construction
            supervision.
          </p>

          {/* Horizontal Discipline Jump Bar */}
          <nav
            aria-label="Service disciplines"
            className="mt-10 pt-5 border-t border-[#262626] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs"
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-1.5 text-[#D1D1D1] hover:text-white transition-colors"
              >
                <span className="font-mono text-[#E10600]">{service.index}</span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Alternating Editorial Service Spreads */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {services.map((service, idx) => (
            <article
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 py-14 lg:py-20 border-b border-[#E0E0E0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                  <MediaImage
                    asset={service.image}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 space-y-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#CC0000] uppercase tracking-[0.12em]">
                      Discipline {service.index}
                    </span>
                    <span className="font-mono text-[11px] text-[#666666]">
                      {service.standards.join(" · ")}
                    </span>
                  </div>

                  <h2 className="font-sans text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.015em] leading-[1.18] text-[#0A0A0A]">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#383838] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E0E0E0]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-3">
                    Primary Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#0A0A0A]">
                    {service.deliverables.slice(0, 4).map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <span
                          className="h-1.5 w-1.5 bg-[#E10600] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-[#E10600] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                  >
                    Technical Scope
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] underline underline-offset-4 decoration-[#C8C8C8] hover:decoration-[#E10600] hover:text-[#CC0000] transition-colors"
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
