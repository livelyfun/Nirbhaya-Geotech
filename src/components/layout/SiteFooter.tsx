import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { getServices, getSiteSettings } from "@/lib/cms/repository";

export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServices(),
  ]);

  return (
    <footer className="logo-facets text-[#D1D1D1] border-t-2 border-[#E10600]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-4 group">
              <span className="relative flex items-center justify-center px-1 shrink-0">
                <span
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,rgba(225,6,0,0.05)_48%,transparent_75%)]"
                  aria-hidden="true"
                />
                <Image
                  src="/brand/logo-mark.png"
                  alt="Nirbhaya Geotech Engineering Logo"
                  width={512}
                  height={432}
                  unoptimized
                  className="relative h-14 w-auto object-contain [filter:drop-shadow(0_0_1px_rgba(255,255,255,0.45))_drop-shadow(0_2px_6px_rgba(0,0,0,0.95))_drop-shadow(0_0_12px_rgba(225,6,0,0.22))]"
                />
              </span>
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
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/laboratory"
                  className="hover:text-white transition-colors"
                >
                  Soil &amp; Rock Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About &amp; Leadership
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Request Proposal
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
              <div className="flex flex-col space-y-1">
                <a
                  href={`tel:${settings.contact.phonePrimary.replace(/[^+\d]/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.contact.phonePrimary}
                </a>
                <a
                  href={`tel:${settings.contact.phoneSecondary.replace(/[^+\d]/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.contact.phoneSecondary}
                </a>
              </div>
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
            Subsurface Investigation · Soil &amp; Rock Mechanics · Foundation
            Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
