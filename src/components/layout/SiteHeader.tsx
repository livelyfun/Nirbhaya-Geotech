"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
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
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B0D10]/95 backdrop-blur-md border-b border-white/10 text-white">
      {/* Subtle top engineering telemetry strip */}
      <div className="hidden lg:block border-b border-white/10 bg-[#07090B]">
        <div className="mx-auto max-w-7xl px-6 h-8 flex items-center justify-between text-[11px] font-mono tracking-wider text-stone-400">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D91E1E]" />
              IS 1892 • IS 2720 • ASTM D1586 • NBC 105 COMPLIANT
            </span>
            <span>LALITPUR CENTRAL SOIL &amp; ROCK LAB</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+97715542890"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3 w-3 text-[#D91E1E]" />
              +977-1-5542890
            </a>
            <a
              href="mailto:engineering@nirbhayageotech.com.np"
              className="hover:text-white transition-colors"
            >
              engineering@nirbhayageotech.com.np
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-12 w-14 sm:h-13 sm:w-16 rounded-sm bg-[#12151A] border border-white/15 p-1 flex items-center justify-center overflow-hidden group-hover:border-[#D91E1E]/60 transition-colors">
            <Image
              src="/brand/logo-transparent.png"
              alt="Nirbhaya Geotech Engineering Logo"
              width={64}
              height={52}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
              NIRBHAYA GEOTECH
            </span>
            <span className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-stone-400">
              Engineering Company Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-stone-300 hover:text-white"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] bg-[#D91E1E]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-4 py-2.5 text-sm font-semibold text-white transition-colors shadow-sm"
          >
            Request Proposal
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-sm border border-white/15 bg-[#12151A] text-white hover:border-white/30 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0D10]">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 rounded-sm text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#1B2028] text-white border-l-2 border-[#D91E1E]"
                      : "text-stone-300 hover:bg-[#12151A] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#D91E1E]">
                      Active
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded-sm bg-[#D91E1E] hover:bg-[#B81818] px-4 py-3 text-sm font-semibold text-white transition-colors"
              >
                Request Site Investigation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
