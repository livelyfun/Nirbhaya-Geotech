import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getServices, getSiteSettings } from "@/lib/cms/repository";

export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServices(),
  ]);

  return (
    <footer className="bg-[#0B0D10] text-stone-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="h-14 w-16 rounded-sm bg-[#12151A] border border-white/15 p-1 flex items-center justify-center">
                <Image
                  src="/brand/logo-transparent.png"
                  alt="Nirbhaya Geotech Engineering Logo"
                  width={64}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white tracking-tight">
                  NIRBHAYA GEOTECH
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-400">
                  Engineering Company Pvt. Ltd.
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-stone-400 max-w-sm">
              {settings.description}
            </p>

            <div className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#12151A] px-3 py-2 text-xs font-mono text-stone-300">
              <ShieldCheck className="h-4 w-4 text-[#D91E1E] shrink-0" />
              <span>{settings.registrationNote}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Geotechnical Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link href="/laboratory" className="hover:text-white transition-colors">
                  Soil &amp; Rock Laboratory
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Request Proposal
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Core Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span className="font-mono text-[11px] text-[#D91E1E]">
                      {service.index}
                    </span>
                    <span>{service.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Engineering Desk
            </h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                <span>
                  {settings.address.line1}, {settings.address.city},{" "}
                  {settings.address.country}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                <div className="flex flex-col">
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
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.contact.email}
                </a>
              </li>
            </ul>
            <p className="text-xs font-mono text-stone-500 pt-1">
              {settings.contact.officeHours}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. All rights reserved.
          </p>
          <p className="font-mono tracking-wider uppercase text-[11px]">
            Subsurface Investigation • Soil &amp; Rock Mechanics • Foundation Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
