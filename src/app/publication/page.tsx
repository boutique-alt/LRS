import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";
import { BookCoverShowcase } from "@/components/BookCoverShowcase";
import { LeadForm } from "@/components/LeadForm";
import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Publication — Wills & Bequests: Vision to Action",
  description:
    "Explore 'Wills & Bequests: Vision to Action' (₹900/-) published by Legal Relief Society — complete Contents at Glance (Pages xix–xx), 19 Chapters, Schedules & Appendices.",
};

export default function PublicationPage() {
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
              <span className="rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-navy shadow-sm">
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

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#order-book"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-sm hover:bg-gold-warm"
              >
                <BookOpen className="h-4 w-4" />
                <span>Request / Order Copy ({BOOK_DATA.price})</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.bookOrderFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-deep"
              >
                <span>Order via Google Form</span>
                <ExternalLink className="h-4 w-4 text-gold-light" />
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

      {/* Complete Contents at Glance (Pages xix & xx) */}
      <section className="bg-ivory py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Contents at Glance • Pages xix & xx"
            title="19 Chapters, Contributors, Schedules & Statutory Appendices"
            description="Complete chapter-by-chapter directory with subject scope, distinguished authors/contributors, and book page numbers."
          />

          {/* Preliminaries / Front Matter */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h3 className="font-editorial text-xl font-semibold text-navy">
              Preliminaries &amp; Front Matter
            </h3>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {BOOK_DATA.preliminaries.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-2 rounded-xl border border-stone-100 bg-ivory/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-navy">{item.title}</span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-gold-dark">
                    {item.pages}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Chapters 1 to 18 */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BOOK_DATA.chapters.map((chapter) => (
              <Link
                key={chapter.number}
                href={`/faq#chapter-${chapter.number}`}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-ivory px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      Chapter {String(chapter.number).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-stone-200 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                      Page {chapter.page}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-xl font-semibold text-navy group-hover:text-gold-dark">
                    {chapter.title}
                  </h3>
                  {chapter.subtitle && (
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {chapter.subtitle}
                    </p>
                  )}

                  {chapter.parts && (
                    <ul className="mt-3 space-y-1.5 border-t border-stone-100 pt-2.5">
                      {chapter.parts.map((part) => (
                        <li
                          key={part.part}
                          className="flex items-start justify-between gap-2 text-[11px] text-slate-600"
                        >
                          <span>
                            <strong className="text-navy">{part.part}:</strong>{" "}
                            {part.title}
                          </span>
                          <span className="shrink-0 font-mono text-slate-500">
                            p.{part.page}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                  <span className="text-xs italic text-slate-600">
                    — {chapter.contributor}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-gold-dark" />
                </div>
              </Link>
            ))}
          </div>

          {/* 19th Chapter Highlight Card */}
          <div className="rounded-2xl border border-gold/50 bg-navy p-7 text-white shadow-lg">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                  <FileText className="h-4 w-4" />
                  <span>
                    Chapter 19 • Page {BOOK_DATA.chapter19.page} • Practical
                    Specimen Vault
                  </span>
                </div>
                <h3 className="mt-2 font-editorial text-3xl font-semibold">
                  {BOOK_DATA.chapter19.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {BOOK_DATA.chapter19.summary}
                </p>

                <div className="mt-4 rounded-xl border border-white/10 bg-navy-deep/70 p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                    <Users className="h-3.5 w-3.5" />
                    <span>Contributing Advocates (Model Specimens)</span>
                  </p>
                  <ul className="mt-2 grid gap-1.5 text-xs text-slate-200 sm:grid-cols-2">
                    {BOOK_DATA.chapter19.contributors.map((name) => (
                      <li key={name}>• {name}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 lg:items-end">
                <span className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy">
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

          {/* Schedules I-V & Appendices 1-4 (Page xx) */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-navy">
              <Scale className="h-5 w-5 text-gold-dark" />
              <span>Schedules &amp; Statutory Appendices (Pages 262–300)</span>
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BOOK_DATA.schedulesAndAppendices.map((item) => (
                <div
                  key={item.code}
                  className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-ivory/60 p-4"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      {item.code}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {item.title}
                    </p>
                    {item.subtitle && (
                      <p className="mt-0.5 text-xs text-slate-600">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-navy border border-stone-200">
                    p.{item.page}
                  </span>
                </div>
              ))}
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
            <div className="rounded-2xl border border-stone-200 bg-ivory p-5 text-sm text-slate-700 space-y-2.5">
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

              <div className="mt-3 border-t border-stone-200 pt-3 text-xs space-y-1">
                <p className="font-semibold uppercase tracking-wider text-gold-dark">
                  Amount May Be Remitted To:
                </p>
                <p>
                  <strong className="text-navy">Bank:</strong> Union Bank of India, Ezra Street Branch, Kolkata
                </p>
                <p>
                  <strong className="text-navy">A/c No.:</strong>{" "}
                  <span className="font-mono font-semibold text-navy">007011010000099</span>{" "}
                  | <strong className="text-navy">IFSC:</strong>{" "}
                  <span className="font-mono font-semibold text-navy">UBIN0800708</span>
                </p>
                <p>
                  <strong className="text-navy">UPI ID:</strong>{" "}
                  <span className="font-mono text-navy break-all">{SITE_INFO.contact.upiId}</span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.bookOrderFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-deep"
                >
                  <span>Fill Official Google Order Form</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gold-light" />
                </a>
                <Link
                  href="/contact#bank-details"
                  className="text-xs font-semibold text-gold-dark underline"
                >
                  View UPI QR &amp; Full Bank Details
                </Link>
              </div>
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
