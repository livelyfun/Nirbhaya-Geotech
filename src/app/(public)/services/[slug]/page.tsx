import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { getServiceBySlug, getServiceSummaries } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  resolveOgImageUrl,
  serializeJsonLd,
} from "@/lib/seo";

export const instant = false;

export async function generateStaticParams() {
  const services = await getServiceSummaries();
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
  const url = `/services/${service.slug}`;
  const ogImage = resolveOgImageUrl(service.image);
  return {
    title: service.title,
    description: service.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: service.title,
      description: service.summary,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: service.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.summary,
      images: [ogImage],
    },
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
    getServiceSummaries(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const serviceJsonLd = buildServiceJsonLd(service);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(serviceJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      {/* Matte-Black Faceted Header */}
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 hero-subtext-shadow">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D1D1D1] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E10600]" />
              Services / Discipline {service.index}
            </Link>
            <span className="font-mono text-xs text-[#8E8E8E]">
              {service.standards.join(" · ")}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] leading-[1.1] text-white max-w-4xl hero-text-shadow">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#D1D1D1] leading-relaxed max-w-3xl hero-subtext-shadow">
            {service.description}
          </p>
        </div>
      </section>

      {/* Technical Scope Body */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <figure>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3] border border-[#E0E0E0]">
                <MediaImage
                  asset={service.image}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#666666]">
                {service.image.alt}
              </figcaption>
            </figure>

            {/* Field Methods */}
            <div className="border-t border-[#E0E0E0] pt-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[0.02em] text-[#0A0A0A] mb-5">
                Scope of Work &amp; Methodology
              </h2>
              <ul className="divide-y divide-[#E0E0E0] border-y border-[#E0E0E0]">
                {service.fieldMethods.map((method) => (
                  <li
                    key={method}
                    className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-[#383838]"
                  >
                    <span
                      className="h-1.5 w-1.5 bg-[#E10600] mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="border-t border-[#E0E0E0] pt-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[0.02em] text-[#0A0A0A] mb-5">
                Deliverables &amp; Report Outputs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {service.deliverables.map((del, idx) => (
                  <div
                    key={del}
                    className="border-t border-[#E0E0E0] pt-3.5 space-y-1"
                  >
                    <span className="font-mono text-[11px] font-medium text-[#CC0000]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-[#0A0A0A] leading-snug">{del}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Used */}
            <div className="border-t border-[#E0E0E0] pt-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[0.02em] text-[#0A0A0A] mb-5">
                Tools, Software &amp; Equipment
              </h2>
              <ul className="space-y-3">
                {service.equipmentUsed.map((eq) => (
                  <li
                    key={eq}
                    className="font-mono text-xs sm:text-sm text-[#0A0A0A] flex items-baseline gap-3"
                  >
                    <span className="text-[#CC0000]">—</span>
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Concrete Specification Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#F3F3F3] border border-[#E0E0E0] p-7 space-y-6">
              <div>
                <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                  Ideal Applications
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#0A0A0A]">
                  {service.idealFor.map((useCase) => (
                    <li key={useCase} className="flex items-start gap-2.5">
                      <span
                        className="h-1.5 w-1.5 bg-[#E10600] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#C8C8C8] space-y-4">
                <p className="text-xs text-[#383838] leading-relaxed">
                  Need a scope, programme or fee proposal for{" "}
                  {service.shortTitle}?
                </p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="flex items-center justify-center gap-2 w-full bg-[#E10600] hover:bg-[#B80400] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  Request Proposal
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
                Related Capabilities
              </h3>
              <div className="border-t border-[#E0E0E0]">
                {otherServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/services/${rel.slug}`}
                    className="group flex items-baseline justify-between gap-3 py-3.5 border-b border-[#E0E0E0]"
                  >
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[#CC0000] mr-2">
                        {rel.index}
                      </span>
                      <span className="font-sans text-sm font-semibold text-[#0A0A0A] group-hover:text-[#CC0000] transition-colors">
                        {rel.title}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#666666] group-hover:text-[#CC0000] shrink-0" />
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
