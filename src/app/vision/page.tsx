import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, ShieldCheck, Scale } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { PendingBanner } from "@/components/PendingBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Vision",
  description:
    "The vision and mission of Legal Relief Society (LRS) — Ethos of Justice, Education, and Empowerment (Book Pages xiii & xiv).",
};

export default function VisionPage() {
  const { vision } = BOOK_DATA.pendingBookSections;

  return (
    <>
      <PageBanner
        eyebrow="Our Vision"
        title="Ethos of Justice • Education • Empowerment"
        description="Promoting legal awareness, access to justice, and cyber security guidance to empower citizens and safeguard families across India."
        breadcrumbLabel="Vision"
      />

      {/* Vision Content Section (Pages xiii & xiv) */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PendingBanner
            reference={`Book Reference: ${vision.bookPages}`}
            message={vision.summaryNote}
          />

          <div className="mt-10 rounded-2xl border border-stone-200 bg-ivory/70 p-8 sm:p-10 shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              <Compass className="h-4 w-4" />
              <span>Vision Statement ({vision.bookPages})</span>
            </div>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-navy sm:text-4xl">
              {vision.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
              {vision.placeholderParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-xl border-l-4 border-gold bg-white p-6 shadow-sm">
              <p className="font-editorial text-xl italic font-medium text-navy">
                &ldquo;{BOOK_DATA.foreword.quote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                — {BOOK_DATA.foreword.author}, {BOOK_DATA.foreword.designation}
              </footer>
            </blockquote>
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
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-gold-dark"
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
