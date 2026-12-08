import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HardHat,
  Layers,
  Wrench,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getServiceBySlug, getServices } from "@/lib/cms/repository";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      {/* Obsidian Header */}
      <section className="bg-[#0B0D10] text-white py-14 lg:py-20 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-sm bg-[#12151A] border border-white/15 px-3 py-1.5">
                <ServiceIcon
                  name={service.iconName}
                  className="h-4 w-4 text-[#D91E1E]"
                />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-stone-200">
                  Service Discipline // {service.index}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {service.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-sm bg-[#1B2028] border border-white/15 px-3 py-1 font-mono text-xs text-stone-200"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden border border-white/15 bg-[#12151A]">
                <MediaImage
                  asset={service.image}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Scope Grid */}
      <section className="bg-[#F8F7F4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            {/* Field Methods */}
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <HardHat className="h-5 w-5 text-[#D91E1E]" />
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Field Investigation &amp; Testing Methodology
                </h2>
              </div>
              <ul className="space-y-3.5">
                {service.fieldMethods.map((method) => (
                  <li key={method} className="flex items-start gap-3 text-sm text-[#2C3440]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D91E1E] mt-2 shrink-0" />
                    <span className="leading-relaxed">{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Layers className="h-5 w-5 text-[#D91E1E]" />
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Engineering Deliverables &amp; Report Outputs
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((del) => (
                  <div
                    key={del}
                    className="rounded-sm border border-[#F0EEE9] bg-[#F8F7F4] p-4 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#111418] leading-snug">
                      {del}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Used */}
            <div className="rounded-sm border border-[#E2DFD7] bg-white p-7 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Wrench className="h-5 w-5 text-[#D91E1E]" />
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Dedicated Rigs &amp; Instrumentation
                </h2>
              </div>
              <ul className="space-y-2.5">
                {service.equipmentUsed.map((eq) => (
                  <li key={eq} className="font-mono text-xs sm:text-sm text-[#2C3440] flex items-center gap-2.5">
                    <span className="text-[#D91E1E]">→</span>
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-sm bg-[#0B0D10] text-white p-7 border border-white/10">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D91E1E]">
                Ideal Project Applications
              </span>
              <ul className="mt-4 space-y-3 text-sm text-stone-300">
                {service.idealFor.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-white/10">
                <p className="text-xs text-stone-400 mb-4">
                  Need rig availability or itemized BOQ rates for this service?
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="flex items-center justify-center gap-2 w-full rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Request Proposal for {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-[#E2DFD7] bg-white p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#5A6472]">
                Related Capabilities
              </h3>
              <div className="space-y-3">
                {otherServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/services/${rel.slug}`}
                    className="block rounded-sm border border-[#F0EEE9] bg-[#F8F7F4] p-3.5 hover:border-[#0B0D10] transition-colors"
                  >
                    <span className="font-mono text-[10px] text-[#D91E1E]">
                      {rel.index}
                    </span>
                    <p className="font-display text-sm font-bold text-[#111418]">
                      {rel.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
