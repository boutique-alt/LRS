"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  Search,
} from "lucide-react";
import { BOOK_DATA } from "@/data/book";
import { FAQ_CHAPTERS } from "@/data/faq";

export function FaqExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChapter, setSelectedChapter] = useState<number | "all">("all");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    "ch1-q1": true,
    "ch4-q1": true,
  });

  function toggleFaq(id: string) {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return FAQ_CHAPTERS.filter((chapter) => {
      if (selectedChapter !== "all" && chapter.chapterNumber !== selectedChapter) {
        return false;
      }
      if (!q) return true;

      const titleMatches = chapter.chapterTitle.toLowerCase().includes(q);
      const faqMatches = chapter.faqs.some(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      );
      const draftMatches = chapter.draftTopics?.some((t) =>
        t.toLowerCase().includes(q)
      );
      return titleMatches || faqMatches || Boolean(draftMatches);
    });
  }, [searchQuery, selectedChapter]);

  return (
    <div className="space-y-8">
      {/* Top Search + Mobile Chapter Select */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters, Probate, NRI, Digital Legacy, Trust, HUF, Wasiyat..."
              className="w-full rounded-xl border border-stone-200 bg-ivory/60 py-3 pl-11 pr-4 text-sm text-navy placeholder:text-slate-400 focus:border-gold focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedChapter}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedChapter(val === "all" ? "all" : Number(val));
            }}
            aria-label="Filter by Chapter"
            className="rounded-xl border border-stone-200 bg-ivory/60 px-4 py-3 text-sm font-medium text-navy focus:border-gold focus:bg-white focus:outline-none"
          >
            <option value="all">All 19 Chapters</option>
            {FAQ_CHAPTERS.map((ch) => (
              <option key={ch.chapterNumber} value={ch.chapterNumber}>
                Chapter {ch.chapterNumber}: {ch.chapterTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split: Sticky Left Chapter Index + Right Accordions */}
      <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start">
        {/* Sticky Chapter Navigator */}
        <aside className="hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm lg:sticky lg:top-28 lg:block">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Jump to Chapter
          </p>
          <div className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => setSelectedChapter("all")}
              className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                selectedChapter === "all"
                  ? "bg-navy text-white"
                  : "text-slate-700 hover:bg-ivory"
              }`}
            >
              Show All 19 Chapters
            </button>
            {FAQ_CHAPTERS.map((ch) => (
              <button
                key={ch.chapterNumber}
                type="button"
                onClick={() => setSelectedChapter(ch.chapterNumber)}
                className={`flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                  selectedChapter === ch.chapterNumber
                    ? "bg-navy text-white font-semibold"
                    : "text-slate-600 hover:bg-ivory hover:text-navy"
                }`}
              >
                <span className="shrink-0 font-mono text-[11px] opacity-80">
                  {String(ch.chapterNumber).padStart(2, "0")}.
                </span>
                <span className="line-clamp-2">{ch.chapterTitle}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Chapters & FAQs List */}
        <div className="space-y-6">
          {filteredChapters.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <p className="font-editorial text-2xl font-semibold text-navy">
                No matching chapters or FAQs found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search filter or selecting another chapter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedChapter("all");
                }}
                className="mt-4 rounded-full bg-navy px-5 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredChapters.map((chapter) => (
              <section
                key={chapter.chapterNumber}
                id={`chapter-${chapter.chapterNumber}`}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-ivory/70 px-6 py-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                      Chapter {chapter.chapterNumber}
                    </span>
                    <h3 className="font-editorial text-xl font-semibold text-navy sm:text-2xl">
                      {chapter.chapterTitle}
                    </h3>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      chapter.displayRule === "listing-only"
                        ? "bg-navy text-gold-light"
                        : chapter.displayRule === "full"
                        ? "bg-gold/15 text-gold-dark"
                        : "bg-stone-100 text-slate-700"
                    }`}
                  >
                    {chapter.ruleLabel}
                  </span>
                </div>

                {/* Chapter 19 Special Listing + Buy Book CTA */}
                {chapter.displayRule === "listing-only" ? (
                  <div className="p-6">
                    <div className="rounded-xl border border-gold/40 bg-navy p-6 text-white">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                            <FileText className="h-4 w-4" />
                            <span>Chapter 19 • Specimen Drafts Directory</span>
                          </div>
                          <h4 className="font-editorial text-2xl font-semibold">
                            {BOOK_DATA.chapter19.title} — Ready to Use
                          </h4>
                          <p className="text-sm text-slate-300">
                            {BOOK_DATA.chapter19.summary}
                          </p>
                        </div>

                        <Link
                          href="/publication#order-book"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold-dark"
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>Buy Book ({BOOK_DATA.price})</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <ul className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-slate-200">
                        {chapter.draftTopics?.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-stone-100">
                    {chapter.faqs.map((faq) => {
                      const isOpen = Boolean(openFaqIds[faq.id]);
                      return (
                        <div key={faq.id}>
                          <button
                            type="button"
                            onClick={() => toggleFaq(faq.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-ivory/50"
                          >
                            <span className="text-sm font-semibold text-navy sm:text-base">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-gold-dark transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="bg-ivory/40 px-6 pb-5 pt-1 text-sm leading-relaxed text-slate-700">
                              <p>{faq.answer}</p>
                              {faq.isPlaceholder && (
                                <span className="mt-2 inline-block rounded bg-parchment px-2 py-0.5 text-[11px] font-medium text-gold-dark">
                                  Slot ready for exact book FAQ text
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
