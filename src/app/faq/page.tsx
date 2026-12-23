import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { FaqExplorer } from "@/components/FaqExplorer";
import { PageBanner } from "@/components/PageBanner";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Legal Knowledge & Frequently Asked Questions",
  description:
    "Explore practical legal insights and FAQs on Wills, Bequests, Probate, Succession, Digital Legacy, HUF, Trusts, NRI Inheritance & Landmark Judgements.",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Knowledge & FAQs"
        title="Frequently Asked Questions"
        description="Practical insights on Wills, Bequests, Probate, Succession, Digital Assets, Taxation, HUF, Trusts, NRI Inheritance, and Landmark Judgements from Wills & Bequests: Vision to Action."
        breadcrumbLabel="FAQ"
      />

      {/* Buy Full Book Strip + FAQ Explorer */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/40 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
            <div className="space-y-1">
              <p className="font-editorial text-lg font-semibold text-navy sm:text-xl">
                Complete Reference: {BOOK_DATA.title}: {BOOK_DATA.subtitle}
              </p>
              <p className="text-xs text-slate-600">
                Includes all 405 Frequently Asked Questions &amp; 36 Ready-to-Use
                Model Will and Bequest Specimen Drafts ({BOOK_DATA.price}).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/publication#order-book"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-navy hover:bg-gold-warm"
              >
                <BookOpen className="h-4 w-4" />
                <span>Buy Full Book ({BOOK_DATA.price})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SITE_INFO.bookOrderFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-navy px-4 py-2.5 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
              >
                <span>Order via Google Form</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <FaqExplorer />
        </div>
      </section>
    </>
  );
}
