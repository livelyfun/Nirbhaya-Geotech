import type { Metadata } from "next";
import { Suspense } from "react";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { getServiceOptions, getSiteSettings } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGES,
  serializeJsonLd,
} from "@/lib/seo";

const TITLE = "Contact & Request a Project Consultation";
const DESCRIPTION =
  "Request a site visit, soil testing quotation, architectural design proposal, structural analysis or construction consultation from Nirbhaya Geotech Engineering Company in Birtamode-4, Jhapa.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServiceOptions(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <section className="logo-facets text-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#262626]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-3.5 border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10600] hero-subtext-shadow">
            Site Visit &amp; Project Proposal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.025em] leading-[1.1] text-white max-w-3xl hero-text-shadow">
            Start Your Project
          </h1>
          <p className="mt-4 text-base sm:text-[17px] text-[#D1D1D1] leading-relaxed max-w-2xl hero-subtext-shadow">
            Tell us about your plot, building type or testing requirement. We
            will confirm the scope, arrange a site visit and send a written
            proposal with a clear programme and fee.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Engineering Contact Directory */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F3F3F3] border border-[#E0E0E0] p-7 sm:p-8 space-y-6">
              <div>
                <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                  Engineering Desk
                </p>
                <h2 className="mt-3 font-sans text-xl font-semibold text-[#0A0A0A]">
                  {settings.shortName} — Birtamode Office
                </h2>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="border-t border-[#C8C8C8] pt-4">
                  <dt className="text-xs text-[#666666]">Office Address</dt>
                  <dd className="mt-1 text-[#0A0A0A]">
                    {settings.address.line1}
                    <br />
                    {settings.address.city}, {settings.address.country}
                  </dd>
                </div>

                {settings.contact.phonePrimary ? (
                  <div className="border-t border-[#C8C8C8] pt-4">
                    <dt className="text-xs text-[#666666]">
                      Telephone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1 flex flex-col space-y-1 text-[#0A0A0A]">
                      <a
                        href={`tel:${settings.contact.phonePrimary.replace(/[^+\d]/g, "")}`}
                        className="hover:text-[#CC0000] transition-colors"
                      >
                        {settings.contact.phonePrimary}
                      </a>
                      {settings.contact.phoneSecondary ? (
                        <a
                          href={`tel:${settings.contact.phoneSecondary.replace(/[^+\d]/g, "")}`}
                          className="hover:text-[#CC0000] transition-colors"
                        >
                          {settings.contact.phoneSecondary}
                        </a>
                      ) : null}
                    </dd>
                  </div>
                ) : null}

                <div className="border-t border-[#C8C8C8] pt-4">
                  <dt className="text-xs text-[#666666]">
                    Project &amp; Proposal Email
                  </dt>
                  <dd className="mt-1 text-[#0A0A0A]">
                    <a
                      href={`mailto:${settings.contact.email}`}
                      className="hover:text-[#CC0000] transition-colors break-all"
                    >
                      {settings.contact.email}
                    </a>
                  </dd>
                </div>

                <div className="border-t border-[#C8C8C8] pt-4">
                  <dt className="text-xs text-[#666666]">Operating Hours</dt>
                  <dd className="mt-1 text-[#0A0A0A]">
                    {settings.contact.officeHours}
                  </dd>
                </div>
              </dl>

              <p className="pt-4 border-t border-[#C8C8C8] text-xs text-[#383838] leading-relaxed">
                Site visits, soil sample drop-offs and design consultations are
                scheduled Sunday through Friday. Email us with your location and
                preferred time.
              </p>
            </div>
          </aside>

          {/* Right Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="border border-[#E0E0E0] bg-white p-10 text-sm text-[#666666]">
                  Loading proposal form...
                </div>
              }
            >
              <InquiryForm services={services} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
