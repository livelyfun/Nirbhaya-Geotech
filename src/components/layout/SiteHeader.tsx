"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/laboratory", label: "Laboratory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#262626] text-white">
      <div className="h-[2px] w-full bg-[#E10600]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative flex items-center justify-center px-1 shrink-0">
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.09)_0%,rgba(225,6,0,0.06)_48%,transparent_75%)]"
              aria-hidden="true"
            />
            <Image
              src="/brand/logo-mark.png"
              alt="Nirbhaya Geotech Engineering Logo"
              width={512}
              height={432}
              unoptimized
              className="relative h-13 sm:h-14 w-auto object-contain [filter:drop-shadow(0_0_1px_rgba(255,255,255,0.45))_drop-shadow(0_2px_6px_rgba(0,0,0,0.95))_drop-shadow(0_0_12px_rgba(225,6,0,0.22))] transition-[filter] duration-200 group-hover:[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.65))_drop-shadow(0_2px_8px_rgba(0,0,0,0.95))_drop-shadow(0_0_16px_rgba(225,6,0,0.38))]"
              priority
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.06em] text-white group-hover:text-[#E10600] transition-colors hero-subtext-shadow">
              NIRBHAYA GEOTECH
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8E8E8E] hero-subtext-shadow">
              Engineering Company Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Right-Aligned Desktop Nav & Mobile Menu Toggle */}
        <div className="flex items-center gap-7 ml-auto">
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-sm font-medium transition-colors hero-subtext-shadow ${
                    active
                      ? "text-white border-b-2 border-[#E10600]"
                      : "text-[#D1D1D1] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 border border-[#262626] bg-[#121212] text-white hover:border-white/40 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#262626] bg-[#0A0A0A]">
          <nav
            className="mx-auto max-w-7xl px-4 py-3 flex flex-col divide-y divide-[#1C1C1C]"
            aria-label="Mobile"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-sm transition-colors hero-subtext-shadow ${
                    active
                      ? "text-white font-semibold"
                      : "text-[#D1D1D1] font-medium hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      className="h-1.5 w-1.5 bg-[#E10600]"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
