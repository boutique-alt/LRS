import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { BookCoverShowcase } from "@/components/BookCoverShowcase";
import { LeadForm } from "@/components/LeadForm";
import { PageBanner } from "@/components/PageBanner";
import { PendingBanner } from "@/components/PendingBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";

export const metadata: Metadata = {
  title: "Publication — Wills & Bequests: Vision to Action",
  description:
    "Explore 'Wills & Bequests: Vision to Action' (₹900/-) published by Legal Relief Society — 405 FAQs across 18 Chapters + 36 Model Drafts in Chapter 19.",
};

export default function PublicationPage() {
  const { tableOfContentsNote } = BOOK_DATA.pendingBookSections;

  return (
    <>
      <PageBanner
        eyebrow={BOOK_DATA.publicationBadge}
        title={`${BOOK_DATA.title}: ${BOOK_DATA.subtitle}`}
        description={BOOK_DATA.tagline}
        breadcrumbLabel="Publication"
      />

      {/* Top Book Showcase + Key Features + Price */}
      <section className="bg-white py-16 sm:py-22 border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <BookCoverShowcase />
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-white shadow-sm">
                Book Price: {BOOK_DATA.price}
              </span>
              <span className="rounded-full border border-stone-300 bg-ivory px-4 py-1.5 text-xs font-semibold text-navy">
                ISBN: {BOOK_DATA.isbn}
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-3xl font-semibold text-navy sm:text-4xl">
              A Practical Guide for Citizens, Families &amp; Legal Professionals
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Authored &amp; edited by{" "}
              <strong className="text-navy">{BOOK_DATA.author.name}</strong>{" "}
              (assisted by{" "}
              <strong className="text-navy">{BOOK_DATA.coAuthor.name}</strong>),
              with a Foreword by{" "}
              <strong className="text-navy">{BOOK_DATA.foreword.author}</strong>,{" "}
              {BOOK_DATA.foreword.designation}.
            </p>

            {/* Quick Stats */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BOOK_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-stone-200 bg-ivory p-4 text-center"
                >
                  <p className="font-editorial text-2xl font-bold text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Features */}
            <div className="mt-8 rounded-2xl border border-stone-200 bg-ivory/70 p-6">
              <h3 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-navy">
                <Sparkles className="h-5 w-5 text-gold-dark" />
                <span>Key Highlights of the Book</span>
              </h3>
              <ul className="mt-4 space-y-3">
                {BOOK_DATA.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#order-book"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-gold-dark"
              >
                <BookOpen className="h-4 w-4" />
                <span>Request / Order Copy ({BOOK_DATA.price})</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 rounded-full border border-navy px-6 py-3.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                <span>Preview Chapter FAQs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents (Pages xix & xx + Verified 18+1 Chapters) */}
      <section className="bg-ivory py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={`Table of Contents • ${tableOfContentsNote.bookPages}`}
            title="18 Comprehensive Chapters + 36 Ready-to-Use Drafts"
            description="Browse the complete chapter architecture of Wills & Bequests: Vision to Action."
          />

          <div className="mt-6">
            <PendingBanner
              reference={`Book Reference: ${tableOfContentsNote.bookPages}`}
              message={tableOfContentsNote.note}
              compact
            />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BOOK_DATA.chapters.map((chapter) => (
              <Link
                key={chapter.number}
                href={`/faq#chapter-${chapter.number}`}
                className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/60"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-ivory px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                    Chapter {String(chapter.number).padStart(2, "0")}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:text-gold-dark" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-navy group-hover:text-gold-dark">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  {chapter.subtopicsPendingNote}
                </p>
              </Link>
            ))}
          </div>

          {/* 19th Chapter Highlight Card */}
          <div className="mt-8 rounded-2xl border border-gold/50 bg-navy p-7 text-white shadow-lg sm:flex sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                <FileText className="h-4 w-4" />
                <span>Chapter 19 • Practical Specimen Vault</span>
              </div>
              <h3 className="mt-2 font-editorial text-3xl font-semibold">
                {BOOK_DATA.chapter19.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {BOOK_DATA.chapter19.summary}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-0 sm:flex-col sm:items-end">
              <span className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                Ready to Use • Practical • Comprehensive
              </span>
              <a
                href="#order-book"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light hover:underline"
              >
                <span>Order Book to Access All 36 Drafts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Book Order / Contact Capture Form (Google Sheet Sync Ready) */}
      <section id="order-book" className="bg-white py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeader
              eyebrow="Get Your Copy"
              title={`Order Wills & Bequests (${BOOK_DATA.price})`}
              description="Submit your contact details to request copies of the publication. Submissions are captured cleanly for LRS dispatch & Google Sheet records."
            />
            <div className="rounded-2xl border border-stone-200 bg-ivory p-5 text-sm text-slate-700 space-y-2">
              <p>
                <strong className="text-navy">Title:</strong> {BOOK_DATA.title}:{" "}
                {BOOK_DATA.subtitle}
              </p>
              <p>
                <strong className="text-navy">Price:</strong> {BOOK_DATA.price}{" "}
                (INR Nine Hundred Only)
              </p>
              <p>
                <strong className="text-navy">Publisher:</strong>{" "}
                Legal Relief Society (LRS)
              </p>
              <p className="pt-2 text-xs text-slate-500">
                For bank transfer / NEFT details, please visit{" "}
                <Link
                  href="/contact#bank-details"
                  className="font-semibold text-gold-dark underline"
                >
                  Contact &amp; Bank Details
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm
              formType="book-order"
              title="Book Request & Reader Contact Form"
              subtitle="Leave your details below to reserve your copy of Wills & Bequests: Vision to Action (₹900/-)."
              submitLabel="Submit Book Request"
            />
          </div>
        </div>
      </section>
    </>
  );
}
