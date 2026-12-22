import type { Metadata } from "next";
import { ServicesFilterList } from "@/components/services/ServicesFilterList";
import { getServiceSummaries } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGES,
  serializeJsonLd,
} from "@/lib/seo";

const TITLE = "Engineering, Architecture & Construction Services";
const DESCRIPTION =
  "Explore soil testing and reporting, structural analysis, architectural planning, interior and exterior 3D design, rural and urban planning with DPR, estimating, property valuation, surveying and construction consulting.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function ServicesPage() {
  const services = await getServiceSummaries();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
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

      {/* Filterable & Paginated Editorial Service Spreads */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ServicesFilterList services={services} />
        </div>
      </section>
    </>
  );
}
