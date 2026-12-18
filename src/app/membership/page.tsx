import type { Metadata } from "next";
import { Quote, Scale } from "lucide-react";
import { MembershipSection } from "@/components/MembershipSection";
import { PageBanner } from "@/components/PageBanner";
import { PendingBanner } from "@/components/PendingBanner";
import { PressGallery } from "@/components/PressGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";

export const metadata: Metadata = {
  title: "Membership, Supreme Court Foreword & Press Coverage",
  description:
    "Become a Corporate, Patron, Associate (Life), Associate, or General Member of Legal Relief Society. Read the Supreme Court Foreword and Sanmarg press coverage.",
};

export default function MembershipPage() {
  const { foreword } = BOOK_DATA;

  return (
    <>
      <PageBanner
        eyebrow="Membership & Recognition"
        title="Join Legal Relief Society & Explore Press Coverage"
        description="Partner with LRS across five membership tiers to advance legal awareness, alongside our Supreme Court Foreword and Sanmarg media archive."
        breadcrumbLabel="Membership"
      />

      {/* 5 Membership Tiers + Interactive Application Form */}
      <section className="bg-ivory py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Membership Categories"
            title="Five Ways to Associate With LRS"
            description="Select any membership tier below to auto-fill your application in the membership registration form."
            align="center"
          />

          <div className="mt-12">
            <MembershipSection />
          </div>
        </div>
      </section>

      {/* Foreword from Supreme Court Justice */}
      <section
        id="foreword"
        className="bg-navy py-16 sm:py-20 text-white judicial-pattern border-b-2 border-gold/30"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gold/40 bg-navy-deep/85 p-8 sm:p-10 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                <Scale className="h-4 w-4" />
                <span>Supreme Court Foreword</span>
              </div>
              <span className="rounded-full border border-gold/40 px-3 py-1 text-[11px] font-medium text-gold-light">
                Wills &amp; Bequests: Vision to Action
              </span>
            </div>

            <h2 className="mt-4 font-editorial text-3xl font-semibold text-white sm:text-4xl">
              Foreword by {foreword.author}
            </h2>
            <p className="mt-1 text-sm font-medium text-gold-light">
              {foreword.designation}
            </p>

            <blockquote className="mt-6 rounded-xl border-l-4 border-gold bg-navy p-6">
              <Quote className="mb-2 h-6 w-6 text-gold/70" />
              <p className="font-editorial text-2xl italic leading-snug text-white">
                &ldquo;{foreword.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-6">
              <PendingBanner
                reference="Full Foreword Text"
                message={foreword.fullTextPlaceholder}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Photos of Sanmarg & Press Coverage */}
      <section
        id="press-coverage"
        className="bg-white py-16 sm:py-20 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Media & Publications"
            title="Sanmarg Ravivariya Articles & Book Review"
            description="Click any newspaper clipping below to inspect the full high-resolution article and English summary."
            align="center"
          />

          <div className="mt-12">
            <PressGallery />
          </div>
        </div>
      </section>
    </>
  );
}
