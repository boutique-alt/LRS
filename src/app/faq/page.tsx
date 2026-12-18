import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { FaqExplorer } from "@/components/FaqExplorer";
import { PageBanner } from "@/components/PageBanner";
import { BOOK_DATA } from "@/data/book";

export const metadata: Metadata = {
  title: "Book FAQs — 19 Chapters Guide",
  description:
    "Explore selected FAQs across Chapters 1 to 18 and Chapter 19 Model Drafts listing from Wills & Bequests: Vision to Action.",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        eyebrow="Knowledge Directory"
        title="Frequently Asked Questions (19 Chapters)"
        description="Structured according to our book showcase guidelines: full FAQs for Chapters 1–3, 4 selected FAQs for Chapter 4, 2 selected FAQs each for Chapters 5–18, and Chapter 19 specimen listing."
        breadcrumbLabel="FAQ"
      />

      {/* Quick Chapter Rule Legend + Buy Book Banner */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/40 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-gold/15 px-3 py-1.5 text-gold-dark font-semibold">
                Ch. 1–3: Full FAQs
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1.5 text-navy">
                Ch. 4: 4 Selected FAQs
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1.5 text-navy">
                Ch. 5–18: 2 Selected FAQs Each
              </span>
              <span className="rounded-full bg-navy px-3 py-1.5 text-gold-light">
                Ch. 19: 36 Drafts Listing
              </span>
            </div>

            <Link
              href="/publication#order-book"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-white hover:bg-gold-dark"
            >
              <BookOpen className="h-4 w-4" />
              <span>Buy Full 405-FAQ Book ({BOOK_DATA.price})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <FaqExplorer />
        </div>
      </section>
    </>
  );
}
