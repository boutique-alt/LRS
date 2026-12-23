"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileText,
  Quote,
  Search,
} from "lucide-react";
import { BOOK_DATA } from "@/data/book";
import { FAQ_CHAPTERS, type FaqEntry } from "@/data/faq";
import { SITE_INFO } from "@/data/site";

function buildInitialOpenState(): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  for (const ch of FAQ_CHAPTERS) {
    for (const faq of ch.faqs) {
      if (faq.defaultOpen) {
        initial[faq.id] = true;
      }
    }
  }
  return initial;
}

function entryMatchesQuery(faq: FaqEntry, q: string): boolean {
  if (faq.question.toLowerCase().includes(q)) return true;
  if (faq.answer.toLowerCase().includes(q)) return true;
  if (faq.paragraphs?.some((p) => p.toLowerCase().includes(q))) return true;
  if (faq.bullets?.some((b) => b.toLowerCase().includes(q))) return true;
  if (
    faq.numberedItems?.some(
      (item) =>
        item.body.toLowerCase().includes(q) ||
        item.title?.toLowerCase().includes(q)
    )
  ) {
    return true;
  }
  if (faq.noteTitle?.toLowerCase().includes(q)) return true;
  if (faq.noteBody?.toLowerCase().includes(q)) return true;
  if (faq.quote?.text.toLowerCase().includes(q)) return true;
  return false;
}

export function FaqExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<number | "all">("all");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>(
    buildInitialOpenState
  );

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return FAQ_CHAPTERS.filter((topic) => {
      if (selectedTopic !== "all" && topic.chapterNumber !== selectedTopic) {
        return false;
      }
      if (!q) return true;

      const titleMatches =
        topic.chapterTitle.toLowerCase().includes(q) ||
        Boolean(topic.subtitle?.toLowerCase().includes(q));
      const faqMatches = topic.faqs.some((f) => entryMatchesQuery(f, q));
      const draftMatches = topic.draftTopics?.some((t) =>
        t.toLowerCase().includes(q)
      );
      return titleMatches || faqMatches || Boolean(draftMatches);
    });
  }, [searchQuery, selectedTopic]);

  function toggleFaq(id: string) {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function expandAllVisible() {
    const next: Record<string, boolean> = { ...openFaqIds };
    for (const topic of filteredTopics) {
      for (const f of topic.faqs) {
        next[f.id] = true;
      }
    }
    setOpenFaqIds(next);
  }

  function collapseAllVisible() {
    const next: Record<string, boolean> = { ...openFaqIds };
    for (const topic of filteredTopics) {
      for (const f of topic.faqs) {
        next[f.id] = false;
      }
    }
    setOpenFaqIds(next);
  }

  return (
    <div className="space-y-8">
      {/* Top Search + Topic Select */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Sixth Rule, Ek Samadhan, Probate, Section 213, NRI, HUF, Wasiyat, SC Judgements..."
              className="w-full rounded-xl border border-stone-200 bg-ivory/60 py-3 pl-11 pr-4 text-sm text-navy placeholder:text-slate-400 focus:border-gold focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedTopic}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedTopic(val === "all" ? "all" : Number(val));
            }}
            aria-label="Filter by Topic"
            className="rounded-xl border border-stone-200 bg-ivory/60 px-4 py-3 text-sm font-medium text-navy focus:border-gold focus:bg-white focus:outline-none"
          >
            <option value="all">All Topics ({FAQ_CHAPTERS.length})</option>
            {FAQ_CHAPTERS.map((topic) => (
              <option key={topic.chapterNumber} value={topic.chapterNumber}>
                {topic.chapterTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="text-navy">{filteredTopics.length}</strong> of{" "}
            {FAQ_CHAPTERS.length} legal topics
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={expandAllVisible}
              className="font-semibold text-gold-dark hover:underline"
            >
              Expand All
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={collapseAllVisible}
              className="font-semibold text-slate-600 hover:text-navy hover:underline"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Sticky Left Topic Index + Right Content */}
      <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start">
        {/* Sticky Topic Navigator */}
        <aside className="hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm lg:sticky lg:top-28 lg:block">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Browse by Topic
          </p>
          <div className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                selectedTopic === "all"
                  ? "bg-navy text-white"
                  : "text-slate-700 hover:bg-ivory"
              }`}
            >
              Show All Topics
            </button>
            {FAQ_CHAPTERS.map((topic) => (
              <button
                key={topic.chapterNumber}
                type="button"
                onClick={() => setSelectedTopic(topic.chapterNumber)}
                className={`flex w-full items-start rounded-lg px-3 py-2 text-left text-xs transition ${
                  selectedTopic === topic.chapterNumber
                    ? "bg-navy text-white font-semibold"
                    : "text-slate-600 hover:bg-ivory hover:text-navy"
                }`}
              >
                <span className="line-clamp-2">{topic.chapterTitle}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Topics & FAQs List */}
        <div className="space-y-6">
          {filteredTopics.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <p className="font-editorial text-2xl font-semibold text-navy">
                No matching topics or FAQs found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search filter or selecting another topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTopic("all");
                }}
                className="mt-4 rounded-full bg-navy px-5 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <section
                key={topic.chapterNumber}
                id={`chapter-${topic.chapterNumber}`}
                className="scroll-mt-28 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
              >
                <div className="border-b border-stone-100 bg-ivory/70 px-6 py-4">
                  <h3 className="font-editorial text-xl font-semibold text-navy sm:text-2xl">
                    {topic.chapterTitle}
                  </h3>
                  {topic.subtitle && (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {topic.subtitle}
                    </p>
                  )}
                </div>

                {/* Model Drafts Directory + Buy Book Links */}
                {topic.displayRule === "listing-only" ? (
                  <div className="p-6">
                    <div className="rounded-xl border border-gold/40 bg-navy p-6 text-white">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                            <FileText className="h-4 w-4" />
                            <span>Model Specimen Collection</span>
                          </div>
                          <h4 className="font-editorial text-2xl font-semibold">
                            36 Model Will &amp; Bequest Drafts — Ready to Use
                          </h4>
                          <p className="text-sm text-slate-300">
                            Practical, ready-to-use model Will &amp; bequest
                            specimen drafts tailored for varied family,
                            property, HUF, trust, and NRI scenarios.
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-2.5 sm:items-end">
                          <Link
                            href="/publication#order-book"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition hover:bg-gold-warm"
                          >
                            <BookOpen className="h-4 w-4" />
                            <span>Buy Book ({BOOK_DATA.price})</span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          <a
                            href={SITE_INFO.bookOrderFormUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/50 px-5 py-2 text-xs font-semibold text-gold-light transition hover:bg-white/10"
                          >
                            <span>Order via Google Form</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-slate-200">
                        {topic.draftTopics?.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-stone-100">
                    {topic.faqs.map((faq) => {
                      const isOpen = Boolean(openFaqIds[faq.id]);
                      const paragraphs = faq.paragraphs ?? [faq.answer];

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
                            <div className="space-y-4 bg-ivory/40 px-6 pb-6 pt-2 text-sm leading-relaxed text-slate-700">
                              <div className="space-y-2.5">
                                {paragraphs.map((p, idx) => (
                                  <p key={idx}>{p}</p>
                                ))}
                              </div>

                              {faq.numberedItems && faq.numberedItems.length > 0 && (
                                <ol className="space-y-2.5 rounded-xl border border-stone-200/80 bg-white p-4">
                                  {faq.numberedItems.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-gold-light">
                                        {idx + 1}
                                      </span>
                                      <div>
                                        {item.title && (
                                          <strong className="block text-navy">
                                            {item.title}
                                          </strong>
                                        )}
                                        <span>{item.body}</span>
                                      </div>
                                    </li>
                                  ))}
                                </ol>
                              )}

                              {faq.bullets && faq.bullets.length > 0 && (
                                <ul className="space-y-2 rounded-xl border border-stone-200/80 bg-white p-4">
                                  {faq.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5">
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                              {faq.noteBody && (
                                <div className="rounded-xl border-l-4 border-gold bg-parchment/70 p-4 text-slate-800">
                                  {faq.noteTitle && (
                                    <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                                      {faq.noteTitle}
                                    </p>
                                  )}
                                  <p className="mt-1 text-sm leading-relaxed">
                                    {faq.noteBody}
                                  </p>
                                </div>
                              )}

                              {faq.quote && (
                                <blockquote className="rounded-xl border border-gold/40 bg-navy p-4 text-ivory">
                                  <div className="flex items-start gap-2.5">
                                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                                    <div>
                                      <p className="font-editorial text-base italic text-white">
                                        &ldquo;{faq.quote.text}&rdquo;
                                      </p>
                                      {faq.quote.attribution && (
                                        <p className="mt-1 text-xs font-medium text-gold-light">
                                          — {faq.quote.attribution}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </blockquote>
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
