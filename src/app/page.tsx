import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  FileText,
  HelpCircle,
  Landmark,
  MapPin,
  Newspaper,
  Scale,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import { MapEmbedCard } from "@/components/MapEmbedCard";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";
import { PRESS_CLIPPINGS } from "@/data/press";
import { SERVICES_DATA } from "@/data/services";
import { SITE_INFO } from "@/data/site";

export default function HomePage() {
  const serviceCards = [
    {
      icon: BookOpen,
      title: "Wills & Bequests Book",
      description:
        "Comprehensive 19-chapter practical guide with 405 FAQs and 36 Model Drafts — ₹900/-.",
      href: "/publication",
      cta: "Explore Publication",
      dark: false,
    },
    {
      icon: Scale,
      title: "Pan-India Will Drafting",
      description:
        "Drafting of Wills by experienced advocates and professionals across India with structured guidance.",
      href: "/services",
      cta: "Request Consultation",
      dark: true, // Signature contrasting dark card from design reference
    },
    {
      icon: HelpCircle,
      title: "19-Chapter Legal FAQs",
      description:
        "Browse chapter-wise FAQs covering Probate, Digital Legacy, NRI Succession, HUF, Trusts & more.",
      href: "/faq",
      cta: "Browse FAQs",
      dark: false,
    },
    {
      icon: Users,
      title: "LRS Membership",
      description:
        "Join as Corporate, Patron, Associate (Life), Associate, or General Member to support legal literacy.",
      href: "/membership",
      cta: "Join LRS",
      dark: false,
    },
  ];

  return (
    <>
      {/* 1. HERO BANNER (Mobile Warm Cream Editorial + Desktop Deep Navy Judicial Composition) */}
      <section className="relative overflow-hidden bg-[#F8F0E3] text-[#172333] border-b border-[#E8D5B0] lg:bg-[#07172E] lg:text-[#F8F5ED] lg:border-[#D5A84F]/35">
        {/* ================= MOBILE HERO (< 1024px) ================= */}
        <div className="relative lg:hidden">
          {/* Upper Hero Editorial & Lady Justice Composition */}
          <div className="relative overflow-hidden px-4 pt-5 pb-2 sm:px-5">
            {/* Right-Side Cream-Blended Lady Justice Artwork */}
            <div className="lrs-mobile-hero-art">
              <Image
                src="/images/hero-justice-cream.jpg"
                alt="Bronze Lady Justice statue holding scales with classical courthouse columns and law books"
                fill
                priority
                sizes="(max-width: 1024px) 66vw, 1px"
                className="object-cover"
                style={{ objectPosition: "92% 22%" }}
              />
              {/* Soft Cream Gradient Blending Image Seamlessly Into #F8F0E3 */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, #F8F0E3 0%, rgba(248, 240, 227, 0.84) 30%, rgba(248, 240, 227, 0) 75%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(248, 240, 227, 0.78) 0%, rgba(248, 240, 227, 0) 18%, rgba(248, 240, 227, 0) 72%, #F8F0E3 100%)",
                }}
              />
            </div>

            {/* Left Editorial Content Column */}
            <div className="lrs-mobile-hero-copy">
              {/* Top Short Gold Divider */}
              <div className="mb-3 h-0.5 w-14 bg-[#D5A43F]" aria-hidden="true" />

              {/* Editorial Serif Heading (Preserving Exact Wording & Reference Line Hierarchy) */}
              <h1 className="lrs-mobile-hero-title">
                Ethos of
                <br />
                Justice,
                <br />
                <span className="text-[#D5A43F]">Education &amp;</span>
                <br />
                Citizen
                <br />
                Empowerment
              </h1>

              {/* Short Gold Divider Below Heading */}
              <div className="mt-3.5 h-0.5 w-14 bg-[#D5A43F]" aria-hidden="true" />

              {/* Preserved Hero Description */}
              <p className="mt-3.5 max-w-[94%] font-sans text-[13px] leading-[1.58] text-[#172333]">
                {SITE_INFO.fullName} ({SITE_INFO.shortName}) champions{" "}
                <strong className="font-semibold text-[#101F32]">
                  Access to Justice for All
                </strong>{" "}
                through clear legal education, Pan-India Will drafting guidance,
                and our flagship publication{" "}
                <em className="italic font-medium text-[#9A6F1E]">
                  Wills &amp; Bequests: Vision to Action
                </em>
                .
              </p>
            </div>

            {/* Stacked Full-Width Mobile CTAs */}
            <div className="relative z-10 mt-5 flex flex-col gap-2.5">
              <Link
                href="/publication"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D5A43F] via-[#E2B55A] to-[#C8942E] px-5 py-3.5 text-center font-sans text-[15px] font-semibold text-[#172333] shadow-[0_8px_20px_rgba(181,134,42,0.28)] transition hover:brightness-105"
              >
                <span>Explore the Book ({BOOK_DATA.price})</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <Link
                href="/services#consultation-form"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#E8D5B0] bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-[#101F32] shadow-xs transition hover:border-[#D5A43F]"
              >
                <Users className="h-4 w-4 shrink-0 text-[#D5A43F]" />
                <span>Will Consultation</span>
              </Link>
            </div>
          </div>

          {/* Lower Mobile Section: 3 Swipeable Navy Feature Cards + Floating Cream Publication Card */}
          <div className="relative z-10 px-4 pt-4 pb-8 sm:px-5">
            {/* Three Deep Navy Cards — Horizontal Swipeable with Scroll Snap */}
            <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar md:grid md:grid-cols-3 md:overflow-visible">
              {SITE_INFO.pillars.map((pillar, idx) => {
                const icons = [Scale, Users, ShieldCheck];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={pillar.title}
                    className="lrs-mobile-pillar-card flex flex-col rounded-2xl border border-[#1E334F] bg-[#101F32] p-4 shadow-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 shrink-0 text-[#D5A43F]" />
                      <h2 className="font-sans text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#D5A43F]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="mt-2 font-sans text-[12px] leading-[1.55] text-[#F8F5ED]/90">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Cream Publication Card with Overlapping Gold Badges */}
            <div className="mt-7">
              <Link
                href="/publication"
                className="relative block rounded-2xl border border-[#E8D5B0] bg-[#FAF3E8] px-5 pb-5 pt-7 text-[#172333] shadow-[0_10px_28px_rgba(23,35,51,0.08)]"
              >
                <span className="absolute -top-3.5 left-4 rounded-full bg-gradient-to-r from-[#D5A43F] to-[#E2B55A] px-4 py-1 font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#172333] shadow-xs">
                  {BOOK_DATA.publicationBadge}
                </span>

                <span className="absolute -top-3.5 right-4 rounded-full bg-gradient-to-r from-[#D5A43F] to-[#C8942E] px-4 py-1 font-sans text-[12.5px] font-bold text-white shadow-xs">
                  {BOOK_DATA.price}
                </span>

                <h2 className="font-editorial text-[26px] font-bold leading-tight text-[#172333]">
                  {BOOK_DATA.title}
                </h2>

                <p className="mt-1.5 font-editorial italic text-[14.5px] leading-snug text-[#172333]/90">
                  &ldquo;{BOOK_DATA.foreword.quote}&rdquo;
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP HERO (>= 1024px — Untouched) ================= */}
        <div className="hidden lg:block">
          {/* Full-Bleed Architectural Legal Background (Desktop) */}
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/hero-justice-bg.jpg"
              alt="Antique bronze Lady Justice statue with scales, judge gavel, law books, and classical courthouse columns"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[76%_35%] brightness-[1.22] contrast-[1.04]"
            />
            {/* Smooth Left-Only Navy Blend Keeping Right-Side Artwork Bright & Clear */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, #07172E 0%, rgba(7, 23, 46, 0.92) 34%, rgba(7, 23, 46, 0.42) 50%, rgba(7, 23, 46, 0) 64%)",
              }}
            />
            {/* Gentle Bottom Edge Blend Preserving Bright Gavel & Law Books */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(6, 19, 38, 0.42) 0%, rgba(6, 19, 38, 0) 18%)",
              }}
            />
            {/* Warm Golden Rim & Column Illumination on Right */}
            <div
              className="absolute inset-y-0 right-0 w-1/2 opacity-70"
              style={{
                background:
                  "radial-gradient(circle at 78% 48%, rgba(233, 189, 104, 0.24) 0%, rgba(213, 168, 79, 0.08) 45%, transparent 75%)",
              }}
            />
          </div>

          {/* Hero Foreground Grid */}
          <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:px-10 lg:pt-16 lg:pb-11">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* LEFT COLUMN (~58% / 55-58% Width) */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D5A84F]/70 bg-[#0A1D3A]/85 px-4 py-1.5 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E9BD68]">
                  <Scale className="h-3.5 w-3.5 text-[#D5A84F]" />
                  <span>
                    {SITE_INFO.entityType} • Est. {SITE_INFO.establishedYear}
                  </span>
                </div>

                <h1 className="mt-6 font-editorial text-4xl font-medium leading-[1.1] tracking-[-0.01em] text-[#F8F5ED] sm:text-5xl lg:text-[3.15rem] xl:text-[3.45rem]">
                  <span className="sm:whitespace-nowrap">
                    Ethos of Justice,{" "}
                    <span className="text-[#D5A84F]">Education</span> &amp;
                  </span>
                  <br className="hidden sm:inline" /> Citizen Empowerment
                </h1>

                <p className="mt-5 max-w-[36rem] font-sans text-[15px] leading-[1.7] text-[#D5DCE7] sm:text-[16px]">
                  {SITE_INFO.fullName} ({SITE_INFO.shortName}) champions{" "}
                  <strong className="font-semibold text-[#F8F5ED]">
                    Access to Justice for All
                  </strong>{" "}
                  through clear legal education, Pan-India Will drafting guidance,
                  and our flagship publication{" "}
                  <em className="italic text-[#F8F5ED]">
                    Wills &amp; Bequests: Vision to Action
                  </em>
                  .
                </p>

                {/* Two Horizontal Pill CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/publication"
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D5A84F] to-[#E9BD68] px-7 py-3.5 font-nav text-sm font-semibold text-[#07172E] shadow-lg transition-all hover:brightness-105 hover:-translate-y-0.5"
                  >
                    <span>Explore the Book ({BOOK_DATA.price})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services#consultation-form"
                    className="inline-flex items-center justify-center rounded-full border border-[#D5A84F]/75 bg-[#07172E]/50 px-7 py-3.5 font-nav text-sm font-medium text-[#F8F5ED] transition-all hover:border-[#E9BD68] hover:bg-[#102542]"
                  >
                    <span>Will Consultation</span>
                  </Link>
                </div>
              </div>

              {/* RIGHT COLUMN (~42-45% Width — Desktop Transparent Window to Lady Justice) */}
              <div className="lg:col-span-5">
                <div className="lg:min-h-[340px]" aria-hidden="true" />
              </div>
            </div>

            {/* BOTTOM ROW: Three Equal Service Cards + Floating Cream Publication Card */}
            <div className="mt-10 grid items-end gap-5 lg:mt-16 lg:grid-cols-12">
              {/* Three Horizontal Service Highlight Cards */}
              <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-8">
                {SITE_INFO.pillars.map((pillar, idx) => {
                  const icons = [Scale, Users, ShieldCheck];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={pillar.title}
                      className="flex h-full items-start gap-3 rounded-xl border border-[#D5A84F]/30 bg-[#0A1A32]/85 p-3.5 sm:p-4 backdrop-blur-md shadow-lg transition-colors hover:border-[#D5A84F]/60"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#D5A84F]" />
                      <div className="min-w-0">
                        <h2 className="font-nav text-[11px] font-bold uppercase tracking-[0.07em] text-[#E9BD68]">
                          {pillar.title}
                        </h2>
                        <p className="mt-1 font-sans text-[11.5px] leading-[1.5] text-[#D5DCE7]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Cream Publication Card (Lower-Right) */}
              <div className="lg:col-span-4 lg:pl-4">
                <Link
                  href="/publication"
                  className="group relative block rounded-2xl border border-[#D5A84F]/55 bg-[#F4E6CA] px-6 pb-4 pt-5 text-[#07172E] shadow-2xl transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Top Label & Upper-Right Price Pill */}
                  <span className="inline-block rounded-md bg-[#D5A84F]/35 px-3 py-1 font-nav text-[10px] font-bold uppercase tracking-[0.15em] text-[#4E3810]">
                    {BOOK_DATA.publicationBadge}
                  </span>

                  <span className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-[#B7882D] to-[#D5A84F] px-4 py-1 font-nav text-[13px] font-bold text-[#F8F5ED] shadow-md">
                    {BOOK_DATA.price}
                  </span>

                  <h2 className="mt-2 font-editorial text-[25px] font-semibold leading-tight text-[#07172E] group-hover:text-[#A67B20] transition-colors">
                    {BOOK_DATA.title}
                  </h2>

                  <p className="mt-1.5 font-sans text-[12px] italic leading-relaxed text-[#1E293B]">
                    &ldquo;{BOOK_DATA.foreword.quote}&rdquo;
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIGHT HERITAGE ABOUT SECTION (Champagne Ivory, Arch Composition, Columns & Navy-Gold Waves) */}
      <section
        aria-label="About Chairman and Legal Relief Society"
        className="relative overflow-hidden bg-gradient-to-br from-[#FFF5E6] via-[#F8EBDD] to-[#FFF5E6] pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-20 lg:pb-28 border-b border-[#E9C779]/40"
      >
        {/* Subtle Classical Courthouse Columns Backdrop (Right Side) */}
        <div className="pointer-events-none absolute inset-0 opacity-85">
          <Image
            src="/images/columns-champagne-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #FFF5E6 0%, rgba(255, 245, 230, 0.92) 48%, rgba(248, 235, 221, 0.35) 100%)",
            }}
          />
        </div>

        {/* Top-Left Subtle Curved Decorative Gold Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 150"
          className="pointer-events-none absolute left-0 top-0 h-28 w-64 opacity-75 sm:h-36 sm:w-88"
        >
          <path
            d="M0 132 Q 130 24 350 0"
            fill="none"
            stroke="#D6A542"
            strokeWidth="1.25"
          />
        </svg>

        {/* Bottom Flowing Navy & Gold Decorative Waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 135"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 lg:h-28"
        >
          <defs>
            <linearGradient id="lrsWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E9C779" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#D6A542" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E9C779" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="lrsWaveNavy" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#08182B" />
              <stop offset="55%" stopColor="#10243D" />
              <stop offset="100%" stopColor="#08182B" />
            </linearGradient>
          </defs>
          {/* Soft Gold Flowing Ribbon */}
          <path
            d="M0 18 C 220 82, 420 128, 720 128 C 1020 128, 1250 78, 1440 18 L 1440 135 L 0 135 Z"
            fill="url(#lrsWaveGold)"
          />
          {/* Deep Navy Foreground Wave with Metallic Gold Top Stroke */}
          <path
            d="M0 56 C 240 105, 440 132, 740 132 C 1060 132, 1260 94, 1440 36 L 1440 135 L 0 135 Z"
            fill="url(#lrsWaveNavy)"
          />
          <path
            d="M0 56 C 240 105, 440 132, 740 132 C 1060 132, 1260 94, 1440 36"
            fill="none"
            stroke="#D6A542"
            strokeWidth="2.2"
          />
        </svg>

        {/* Main Two-Column Content Grid (~46% Left / ~54% Right) */}
        <div className="lrs-about-grid relative z-10 mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          {/* LEFT COLUMN: Book Showcase on Navy Arch & Pedestal + Chairman Arch Portrait + LRS Seal */}
          <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
            <div className="relative flex items-end justify-center gap-3 sm:gap-5">
              {/* Left Visual: Wills & Bequests Book Cover over Navy Arch + Navy-Gold Pedestal */}
              <div className="relative w-[46%] pt-6 pb-3">
                {/* Subtle Navy Arch Backdrop Behind Book */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 top-0 bottom-5 rounded-t-full border border-[#D6A542]/80 bg-gradient-to-b from-[#10243D] to-[#08182B] shadow-xl"
                />

                {/* Actual Book Cover in Elevated Hardcover Frame */}
                <div className="lrs-book-tilt relative z-10 mx-auto w-[86%]">
                  <div className="relative aspect-[3/4.2] w-full overflow-hidden rounded-sm border border-[#D6A542]/80 border-r-[5px] border-r-[#E9C779] bg-[#FFF5E6] shadow-[10px_18px_30px_rgba(8,24,43,0.45)]">
                    <Image
                      src="/images/book-front.jpg"
                      alt="Wills & Bequests: Vision to Action Book Cover"
                      fill
                      sizes="(max-width: 768px) 40vw, 230px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Layered Dark Navy & Metallic Gold Display Pedestal */}
                <div className="relative z-20 mx-auto -mt-1.5 w-[96%]">
                  <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-[#B88424] via-[#E9C779] to-[#B88424] shadow-md" />
                  <div className="mx-auto -mt-1 h-4 w-[92%] rounded-b-full border-b-2 border-[#D6A542] bg-gradient-to-r from-[#08182B] via-[#1B3352] to-[#08182B] shadow-[0_10px_22px_rgba(8,24,43,0.4)]" />
                </div>
              </div>

              {/* Right Visual: Existing Chairman Portrait in Tall Gold-Bordered Arch + Overlapping LRS Seal */}
              <div className="relative w-[52%] pb-3">
                <div className="relative aspect-[3/3.95] w-full overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#D6A542] bg-[#FFF5E6] p-1 shadow-[0_18px_38px_rgba(8,24,43,0.18)]">
                  <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-xl bg-white">
                    <Image
                      src="/images/author-rd-kakra-hq.jpg"
                      alt="Shri R. D. Kakra — Advocate, Calcutta High Court"
                      fill
                      sizes="(max-width: 768px) 46vw, 270px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Overlapping Circular LRS Emblem */}
                <div className="absolute -bottom-3 -right-1 z-30 h-20 w-20 rounded-full border-[3px] border-[#D6A542] bg-[#FFF5E6] p-1 shadow-[0_12px_28px_rgba(8,24,43,0.28)] sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24 lg:h-[104px] lg:w-[104px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/images/lrs-logo.png"
                      alt="Legal Relief Society Emblem"
                      fill
                      sizes="104px"
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Eyebrow, Editorial Heading, Preserved Bio, 4 Achievements & Pill CTAs */}
          <div>
            {/* Top Eyebrow with Decorative Gold Hairlines */}
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-7 bg-[#D6A542] sm:w-10" aria-hidden="true" />
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6E1B] sm:text-xs">
                A Legacy of Legal Awareness
              </span>
              <span className="h-px w-7 bg-[#D6A542] sm:w-10" aria-hidden="true" />
            </div>

            {/* Editorial Heading with Metallic Gold "2015" */}
            <h2 className="mt-3.5 font-editorial text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-[#10243D] sm:text-[38px] xl:text-[44px]">
              Simplifying Succession,
              <br className="hidden sm:inline" /> Trusts &amp; Will Planning Since
              <br />
              <span className="text-[#D6A542]">2015</span>
            </h2>

            {/* Existing Chairman Biography (Preserved Verbatim) */}
            <p className="mt-5 font-sans text-[15px] leading-[1.72] text-[#263447] sm:text-[15.5px]">
              {BOOK_DATA.author.bioParagraphs[0]}
            </p>

            {/* Existing Four Achievement Points (Preserved Verbatim) */}
            <ul className="mt-6 space-y-3">
              {[
                "Founded in 2015 as a Registered Trust promoting legal literacy",
                "Authored & edited by Shri R. D. Kakra (Practising Advocate since 1977)",
                "405 FAQs across 18 Chapters + 36 Ready-to-Use Model Drafts",
                "Foreword by Hon'ble Mr. Justice Rajesh Bindal (Former Judge, Supreme Court)",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-sans text-[14px] font-medium leading-snug text-[#10243D]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E9C779] to-[#D6A542] text-white shadow-xs">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Pill CTA Buttons (Preserved Labels & Routes) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D6A542] to-[#E9C779] px-7 py-3.5 font-nav text-sm font-semibold text-[#08182B] shadow-[0_8px_20px_rgba(214,165,66,0.3)] transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>About Chairman &amp; LRS</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/vision"
                className="inline-flex items-center justify-center rounded-full border border-[#D6A542]/80 bg-[#FFF5E6]/85 px-7 py-3.5 font-nav text-sm font-semibold text-[#10243D] transition-all hover:border-[#10243D] hover:bg-[#F8EBDD]"
              >
                <span>Our Vision</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK PROCESS / ABOUT THE BOOK SECTION (Mirrors Reference Work Process Band) */}
      <section className="bg-navy text-white py-16 sm:py-22 judicial-pattern border-b-2 border-gold/30">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Vision to Action"
              title="Navigating Wills & Estate Planning: Peace for Every Family"
              description={SERVICES_DATA.leadCopy}
              dark
            />

            <div className="mt-8 space-y-5">
              {SERVICES_DATA.willDraftingHighlight.steps.map((step) => (
                <div
                  key={step.step}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-navy-deep/60 p-4 transition hover:border-gold/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold font-editorial text-lg font-bold text-white shadow">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/publication"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
              >
                <span>Inspect All 19 Chapters</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold-light"
              >
                <span>Read Book FAQs</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-gold/40 bg-navy-deep p-4 shadow-2xl">
              <div className="relative aspect-[3/4.5] w-full overflow-hidden rounded-xl bg-ivory">
                <Image
                  src="/images/book-back.jpg"
                  alt="Wills & Bequests Back Cover — Key Features & 18 Chapters"
                  fill
                  sizes="(max-width: 1024px) 95vw, 520px"
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-slate-300">
                ISBN {BOOK_DATA.isbn} • {BOOK_DATA.stats[0].value}{" "}
                {BOOK_DATA.stats[0].label} • {BOOK_DATA.price}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIGHT 4-CARD SERVICES & PORTAL HIGHLIGHTS (With Signature Dark Card) */}
      <section className="bg-ivory py-16 sm:py-22 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Offer"
            title="Knowledge, Drafting & Civic Legal Empowerment"
            description="Explore LRS's core initiatives—from our flagship publication to Pan-India Will drafting consultations and membership outreach."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                    card.dark
                      ? "border-gold bg-navy text-white shadow-xl"
                      : "border-stone-200 bg-white text-navy shadow-sm hover:border-gold/60"
                  }`}
                >
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                        card.dark
                          ? "bg-gold/20 text-gold-light"
                          : "bg-ivory text-gold-dark"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className={`mt-5 font-editorial text-2xl font-semibold ${
                        card.dark ? "text-white" : "text-navy"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        card.dark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                      card.dark
                        ? "text-gold-light hover:text-white"
                        : "text-gold-dark hover:text-navy"
                    }`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MEDIA & PRESS HIGHLIGHT STRIP (Sanmarg Clippings Preview) */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="In The Press"
              title="Featured in Sanmarg Ravivariya"
              description="Recent book reviews and legal awareness columns on 'Wirasat, Vidhan & Legal Protection' authored by Shri R. D. Kakra."
            />
            <Link
              href="/membership#press-coverage"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy px-5 py-2.5 text-xs font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              <Newspaper className="h-4 w-4 text-gold-dark" />
              <span>View All Press Clippings</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PRESS_CLIPPINGS.slice(0, 2).map((clip) => (
              <Link
                key={clip.id}
                href="/membership#press-coverage"
                className="group flex flex-col gap-4 rounded-2xl border border-stone-200 bg-ivory/60 p-4 transition hover:border-gold/60 hover:bg-white sm:flex-row"
              >
                <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl border border-stone-200 sm:w-36">
                  <Image
                    src={clip.image}
                    alt={clip.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 150px"
                    className="object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {clip.publication} • {clip.date}
                    </span>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-navy group-hover:text-gold-dark">
                      {clip.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {clip.summary}
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-medium text-slate-500">
                    {clip.authorOrReviewer}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOMEPAGE LOCATION, GOOGLE MAP & QUICK ACTIONS (Exact Champagne Ivory, Info Card & Map Hub) */}
      <section
        aria-label="Legal Relief Society Office and Trust Hub"
        className="relative overflow-hidden bg-gradient-to-br from-[#FFF5E5] via-[#FAF0DF] to-[#FFF5E5] pt-16 pb-24 sm:pt-20 sm:pb-28 lg:py-24"
      >
        {/* Subtle Architectural Courthouse Columns on Right */}
        <div className="pointer-events-none absolute inset-0 opacity-85">
          <Image
            src="/images/columns-champagne-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #FFF5E5 0%, rgba(255, 245, 229, 0.92) 45%, rgba(255, 245, 229, 0.35) 100%)",
            }}
          />
        </div>

        {/* Top-Left Curved Navy & Gold Corner Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 120"
          className="pointer-events-none absolute left-0 top-0 h-20 w-56 sm:h-24 sm:w-72"
        >
          <path
            d="M0 0 L280 0 C 180 28, 75 68, 0 112 Z"
            fill="#E9C77D"
            fillOpacity="0.45"
          />
          <path
            d="M0 0 L225 0 C 145 24, 60 56, 0 92 Z"
            fill="#071C32"
          />
          <path
            d="M0 92 C 60 56, 145 24, 225 0"
            fill="none"
            stroke="#D5A441"
            strokeWidth="2.2"
          />
        </svg>

        {/* Bottom Flowing Navy & Gold Waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 125"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 lg:h-28"
        >
          <defs>
            <linearGradient id="contactWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E9C77D" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#D5A441" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E9C77D" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 C 240 96, 460 120, 740 120 C 1030 120, 1260 80, 1440 20 L 1440 125 L 0 125 Z"
            fill="url(#contactWaveGold)"
          />
          <path
            d="M0 84 C 250 114, 480 123, 760 123 C 1050 123, 1260 92, 1440 38 L 1440 125 L 0 125 Z"
            fill="#071C32"
          />
          <path
            d="M0 84 C 250 114, 480 123, 760 123 C 1050 123, 1260 92, 1440 38"
            fill="none"
            stroke="#D5A441"
            strokeWidth="2.2"
          />
        </svg>

        {/* Two-Column Content Grid (~43% Left / ~55% Right) */}
        <div className="lrs-contact-grid relative z-10 mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          {/* LEFT COLUMN */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-6 bg-[#D5A441]" aria-hidden="true" />
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E711D] sm:text-xs">
                Visit &amp; Connect
              </span>
            </div>

            {/* Editorial Serif Heading */}
            <h2 className="mt-3 font-editorial text-[34px] font-bold leading-[1.1] tracking-[-0.01em] text-[#071C32] sm:text-[40px] xl:text-[44px]">
              Legal Relief Society
              <br />
              Office &amp; Trust Hub
            </h2>

            {/* Supporting Paragraph */}
            <p className="mt-4 max-w-[440px] font-sans text-[14.5px] leading-[1.65] text-[#536071] sm:text-[15px]">
              Reach out for book orders, Will drafting consultations across
              India, or membership inquiries.
            </p>

            {/* Grouped Two-Row Office Information Card */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E9C77D] bg-[#FFFDF9] shadow-[0_10px_28px_rgba(7,28,50,0.06)]">
              <div className="flex items-start gap-4 border-b border-[#E9C77D]/45 px-5 py-4">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[#D5A441]" />
                <div>
                  <p className="font-sans text-[14.5px] font-bold text-[#14263A]">
                    Trust Office
                  </p>
                  <p className="mt-0.5 font-sans text-[13px] text-[#536071]">
                    {SITE_INFO.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 px-5 py-4">
                <Landmark className="mt-0.5 h-6 w-6 shrink-0 text-[#D5A441]" />
                <div>
                  <p className="font-sans text-[14.5px] font-bold text-[#14263A]">
                    Banking &amp; Book Orders ({BOOK_DATA.price})
                  </p>
                  <p className="mt-0.5 font-sans text-[13px] text-[#536071]">
                    View official Trust banking details &amp; contact form.
                  </p>
                </div>
              </div>
            </div>

            {/* Two-Row Pill CTA Arrangement (Preserving All Links & Labels) */}
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071C32] px-6 py-3 font-nav text-[13px] font-semibold text-white shadow-md transition-colors hover:bg-[#102E4F]"
                >
                  <span>Contact &amp; Bank Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/publication#order-book"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D5A441] bg-[#FFFDF8] px-5 py-3 font-nav text-[13px] font-semibold text-[#14263A] shadow-xs transition-colors hover:bg-[#FFF5E5]"
                >
                  <FileText className="h-4 w-4 text-[#D5A441]" />
                  <span>Order Book</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9C77D] bg-[#FFFDF9] px-5 py-2.5 font-nav text-[12.5px] font-medium text-[#14263A] shadow-xs transition-colors hover:border-[#D5A441] hover:bg-[#FFF5E5]"
                >
                  <Award className="h-4 w-4 text-[#D5A441]" />
                  <span>Membership</span>
                </Link>
                <Link
                  href="/disclaimer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9C77D] bg-[#FFFDF9] px-5 py-2.5 font-nav text-[12.5px] font-medium text-[#14263A] shadow-xs transition-colors hover:border-[#D5A441] hover:bg-[#FFF5E5]"
                >
                  <Shield className="h-4 w-4 text-[#D5A441]" />
                  <span>Disclaimer</span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (~55% Width — Map Integration Card) */}
          <div>
            <MapEmbedCard compact />
          </div>
        </div>
      </section>
    </>
  );
}
