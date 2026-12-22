"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const NAV_ITEMS = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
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

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden absolute left-0 right-0 top-full border-t border-[#262626] bg-[#0A0A0A]">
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
    </>
  );
}
