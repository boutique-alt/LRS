import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Globe,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Vision",
  description:
    "Official Vision Statement of Legal Relief Society (LRS) from Wills & Bequests: Vision to Action (Pages xiii & xiv) — Ethos of Justice, Education, and Empowerment.",
};

export default function VisionPage() {
  const { visionStatement } = BOOK_DATA;

  return (
    <>
      <PageBanner
        eyebrow="Our Vision"
        title="Ethos of Justice • Education • Empowerment"
        description="Established on 5th February, 2015 by practicing Advocates of the Calcutta High Court to bridge complex jurisprudence and citizen legal awareness across India."
        breadcrumbLabel="Vision"
      />

      {/* Official Vision Statement (Pages xiii & xiv) */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl border border-stone-200 bg-ivory/70 p-8 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                <Compass className="h-4 w-4" />
                <span>Vision Statement ({visionStatement.bookPages})</span>
              </div>
              <span className="rounded-full border border-gold/40 bg-white px-3 py-1 text-[11px] font-semibold text-navy">
                DARPAN Registered • Sec. 133 (2025) / 80G (1961)
              </span>
            </div>

            <h2 className="mt-3 font-editorial text-3xl font-semibold text-navy sm:text-4xl">
              {visionStatement.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
              {visionStatement.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Our Maiden Publication Highlight */}
            <div className="mt-8 rounded-2xl border border-gold/40 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-navy">
                <Sparkles className="h-5 w-5 text-gold-dark" />
                <span>{visionStatement.maidenPublication.heading}</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {visionStatement.maidenPublication.body}
              </p>
            </div>

            {/* Supreme Court Pull Quote */}
            <blockquote className="mt-8 rounded-xl border-l-4 border-gold bg-navy p-6 text-white shadow-sm">
              <p className="font-editorial text-xl italic font-medium">
                &ldquo;{BOOK_DATA.foreword.quote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-light">
                — {BOOK_DATA.foreword.author}, {BOOK_DATA.foreword.designation}
              </footer>
            </blockquote>
          </div>

          {/* The Road Ahead: Our Future Horizons (Page xiv) */}
          <div className="rounded-2xl border border-stone-200 bg-navy p-8 text-white sm:p-10 shadow-lg">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <Globe className="h-4 w-4" />
              <span>Page xiv • Institutional Roadmap</span>
            </div>
            <h2 className="mt-3 font-editorial text-3xl font-semibold sm:text-4xl">
              {visionStatement.futureHorizons.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {visionStatement.futureHorizons.intro}
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {visionStatement.futureHorizons.items.map((item, idx) => {
                const icons = [Award, BookOpen, Globe];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gold/30 bg-navy-deep/80 p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-editorial text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* A Collective Mission */}
            <div className="mt-8 rounded-xl border border-white/15 bg-navy-deep/60 p-6">
              <h3 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-gold-light">
                <Users className="h-5 w-5 text-gold" />
                <span>{visionStatement.collectiveMission.heading}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {visionStatement.collectiveMission.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Pillars */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Foundational Pillars"
            title="Three Commitments Guiding Every Initiative"
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SITE_INFO.pillars.map((pillar, idx) => {
              const icons = [BookOpen, Scale, ShieldCheck];
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/publication"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-sm hover:bg-gold-warm"
            >
              <span>Explore Our First Publication</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
