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
          <Image
            src="/brand/logo-transparent.png"
            alt="Nirbhaya Geotech Engineering Logo"
            width={60}
            height={48}
            className="h-12 w-auto object-contain shrink-0"
            priority
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.06em] text-white group-hover:text-[#E10600] transition-colors">
              NIRBHAYA GEOTECH
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8E8E8E]">
              Engineering Company Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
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

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center bg-[#E10600] hover:bg-[#B80400] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
          >
            Request Proposal
          </Link>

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
                  className={`flex items-center justify-between py-3.5 text-sm transition-colors ${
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
            <div className="pt-4 pb-2">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full bg-[#E10600] hover:bg-[#B80400] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
              >
                Request Proposal
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
