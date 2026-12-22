import Link from "next/link";
import { Menu } from "lucide-react";
import { Suspense } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { SiteNav } from "./SiteNav";

const LOGO_ASSET = {
  url: "/brand/logo-mark.png",
  publicId: "nirbhaya/brand/logo-mark",
  alt: "Nirbhaya Geotech Engineering Company Pvt. Ltd.",
  width: 512,
  height: 432,
};

const NAV_ITEMS = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function SiteNavFallback() {
  return (
    <div className="flex items-center gap-7 ml-auto">
      <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="relative py-2 text-sm font-medium text-[#D1D1D1] hover:text-white transition-colors hero-subtext-shadow"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <span
        className="lg:hidden inline-flex items-center justify-center h-10 w-10 border border-[#262626] bg-[#121212] text-white"
        aria-hidden="true"
      >
        <Menu className="h-5 w-5" />
      </span>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/98 lg:bg-[#0A0A0A]/95 lg:backdrop-blur-md border-b border-[#262626] text-white">
      <div className="h-[2px] w-full bg-[#E10600]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3.5 group">
          <MediaImage
            asset={LOGO_ASSET}
            sizes="128px"
            cloudinaryOptions={{ width: 256, crop: "limit" }}
            className="h-14 w-auto object-contain transition-opacity group-hover:opacity-90"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.06em] text-white group-hover:text-[#E10600] transition-colors hero-subtext-shadow">
              NIRBHAYA GEOTECH
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8E8E8E] hero-subtext-shadow">
              Engineering Company Pvt. Ltd.
            </span>
          </div>
        </Link>

        <Suspense fallback={<SiteNavFallback />}>
          <SiteNav />
        </Suspense>
      </div>
    </header>
  );
}
