"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Mail, MapPin, Menu, Phone, Scale, X } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* A. Top Information Bar */}
      <div className="bg-[#101F32] lg:bg-[#061326] text-[#D5DCE7] border-b border-white/10">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2 font-nav text-[9.5px] min-[375px]:text-[10.5px] min-[390px]:text-[11px] sm:px-6 lg:px-10 lg:text-xs">
          <div className="flex flex-nowrap items-center gap-x-2 min-[375px]:gap-x-3 md:gap-x-8">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[#F8F5ED]">
              <Scale className="h-3 w-3 shrink-0 text-[#D5A43F] min-[375px]:h-3.5 min-[375px]:w-3.5 lg:text-[#D5A84F]" />
              <span className="font-medium tracking-wide">
                {SITE_INFO.entityType} • Est. {SITE_INFO.establishedYear}
              </span>
            </span>
            <span className="h-3 w-px shrink-0 bg-white/20 md:hidden" aria-hidden="true" />
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[#D5DCE7]">
              <MapPin className="h-3 w-3 shrink-0 text-[#D5A43F] min-[375px]:h-3.5 min-[375px]:w-3.5 lg:text-[#D5A84F]" />
              <span>
                Kolkata, West Bengal
                <span className="hidden md:inline"> • Pan-India Outreach</span>
              </span>
            </span>
          </div>

          <div className="hidden items-center gap-x-8 sm:flex">
            <span className="inline-flex items-center gap-2 text-[#D5DCE7]">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#D5A84F]" />
              <span>{SITE_INFO.contact.phone}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[#D5DCE7]">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#D5A84F]" />
              <span>{SITE_INFO.contact.email}</span>
            </span>
          </div>
        </div>
      </div>

      {/* B. Main Sticky Header (Warm Cream on Mobile, Warm Ivory on Desktop) */}
      <div className="bg-[#F8F0E3] lg:bg-[#F8F5ED]/98 backdrop-blur-md border-b border-[#E8D5B0] lg:border-[#E5DEC9]">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          {/* Left: Actual LRS Logo + Organization Name & Tagline */}
          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 xl:flex-initial group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-11 w-11 shrink-0 rounded-full border border-[#D5A43F]/60 bg-[#F8F0E3] p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12">
              <Image
                src="/images/lrs-logo.png"
                alt="Legal Relief Society Crest Logo"
                fill
                sizes="48px"
                className="rounded-full object-cover"
                priority
              />
            </div>
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-editorial text-[15px] min-[375px]:text-[16px] font-bold tracking-[0.03em] text-[#172333] lg:text-[#07172E] sm:text-[22px]">
                LEGAL RELIEF SOCIETY
              </span>
              <span className="mt-0.5 block truncate font-nav text-[7px] min-[375px]:text-[7.5px] font-semibold uppercase tracking-[0.04em] min-[375px]:tracking-[0.08em] text-[#334155] sm:text-[9.5px] sm:tracking-[0.15em]">
                {SITE_INFO.mottoPrimary.replaceAll(" - ", " • ")}
              </span>
            </div>
          </Link>

          {/* Center: Horizontal Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 font-nav xl:flex 2xl:gap-2"
          >
            {SITE_INFO.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] transition-colors ${
                    isActive
                      ? "bg-[#07172E] px-5 font-semibold text-[#F8F5ED] shadow-sm"
                      : "font-medium text-[#1E293B] hover:bg-[#EFE8D8]/80 hover:text-[#07172E]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Gold Rounded CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/services#consultation-form"
              className="hidden whitespace-nowrap items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3F] to-[#D5A84F] px-6 py-2.5 font-nav text-[13.5px] font-semibold text-white shadow-sm transition-all hover:from-[#D5A84F] hover:to-[#E9BD68] hover:shadow-md sm:inline-flex"
            >
              <span>Consult Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D5A43F] to-[#C2902E] text-white shadow-sm transition hover:brightness-105 xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E5DEC9] bg-[#F8F5ED] px-4 pb-5 pt-3 font-nav xl:hidden animate-fade-in">
            <nav
              aria-label="Mobile Navigation"
              className="grid gap-1 sm:grid-cols-2"
            >
              {SITE_INFO.navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#07172E] text-[#F8F5ED]"
                        : "text-[#07172E] hover:bg-[#EFE8D8]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/services#consultation-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D5A84F] px-5 py-2.5 text-sm font-semibold text-[#07172E] hover:bg-[#E9BD68]"
              >
                <span>Consult Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/publication#order-book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#07172E] px-5 py-2.5 text-sm font-semibold text-[#07172E] hover:bg-[#07172E] hover:text-white"
              >
                <span>Order Book (₹900/-)</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
