import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { MediaImage } from "@/components/ui/MediaImage";
import { getServiceSummaries, getSiteSettings } from "@/lib/cms/repository";

const LOGO_ASSET = {
  url: "/brand/logo-mark.png",
  publicId: "nirbhaya/brand/logo-mark",
  alt: "Nirbhaya Geotech Engineering Company Pvt. Ltd.",
  width: 512,
  height: 432,
};

export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  cacheTag("site", "services");

  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServiceSummaries(),
  ]);

  return (
    <footer className="logo-facets text-[#D1D1D1] border-t-2 border-[#E10600]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-4 group">
              <MediaImage
                asset={LOGO_ASSET}
                sizes="160px"
                cloudinaryOptions={{ width: 256, crop: "limit" }}
                className="h-16 w-auto object-contain transition-opacity group-hover:opacity-90"
              />
              <div className="leading-none">
                <p className="font-display text-base sm:text-lg font-semibold text-white tracking-[0.06em]">
                  NIRBHAYA GEOTECH
                </p>
                <p className="mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8E8E8E]">
                  Engineering Company Pvt. Ltd.
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#D1D1D1] max-w-sm">
              {settings.description}
            </p>

            <p className="pt-3 text-xs text-[#8E8E8E] border-t border-[#262626] max-w-sm">
              {settings.registrationNote}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Practice
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D1D1D1]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/journal"
                  className="hover:text-white transition-colors"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About the Practice
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D1D1D1]">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Engineering Desk
            </h3>
            <address className="not-italic space-y-3 text-sm text-[#D1D1D1]">
              <p>
                {settings.address.line1}
                <br />
                {settings.address.city}, {settings.address.country}
              </p>
              {settings.contact.phonePrimary ? (
                <div className="flex flex-col space-y-1">
                  <a
                    href={`tel:${settings.contact.phonePrimary.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.contact.phonePrimary}
                  </a>
                  {settings.contact.phoneSecondary ? (
                    <a
                      href={`tel:${settings.contact.phoneSecondary.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white transition-colors"
                    >
                      {settings.contact.phoneSecondary}
                    </a>
                  ) : null}
                </div>
              ) : null}
              <p>
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.contact.email}
                </a>
              </p>
              <p className="text-xs text-[#8E8E8E] pt-1">
                {settings.contact.officeHours}
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8E8E]">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. All rights
            reserved.
          </p>
          <p>
            Architecture · Structural Engineering · Soil Testing · Construction
            · Valuation
          </p>
        </div>
      </div>
    </footer>
  );
}
