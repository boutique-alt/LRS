"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Newspaper, X, ZoomIn } from "lucide-react";
import { PRESS_CLIPPINGS, PressClipping } from "@/data/press";

export function PressGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem: PressClipping | null =
    activeIndex !== null ? PRESS_CLIPPINGS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % PRESS_CLIPPINGS.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + PRESS_CLIPPINGS.length) % PRESS_CLIPPINGS.length
        );
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PRESS_CLIPPINGS.map((clip, idx) => (
          <article
            key={clip.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative aspect-[3/4] w-full overflow-hidden bg-parchment/50 text-left focus:outline-none"
              aria-label={`Open full clipping: ${clip.title}`}
            >
              <Image
                src={clip.image}
                alt={`${clip.publication} — ${clip.date}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-80" />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                <ZoomIn className="h-3.5 w-3.5" />
                Read Full
              </span>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                  <Newspaper className="h-3 w-3" />
                  {clip.date}
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                {clip.section}
              </p>
              <h3 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-navy line-clamp-2">
                {clip.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-4">
                {clip.summary}
              </p>
              <p className="mt-3 border-t border-stone-100 pt-2.5 text-[11px] font-medium text-slate-500">
                {clip.authorOrReviewer}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-2xl lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close press clipping modal"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white hover:bg-gold"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex-1 overflow-y-auto bg-stone-100 p-3 sm:p-5 max-h-[60vh] lg:max-h-[90vh]">
              <div className="relative mx-auto max-w-xl">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  width={700}
                  height={1100}
                  className="h-auto w-full rounded-lg border border-stone-200 shadow-sm"
                />
              </div>
            </div>

            <div className="flex w-full flex-col justify-between bg-ivory p-6 lg:w-80">
              <div>
                <span className="inline-block rounded-full bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                  {activeItem.publication} • {activeItem.date}
                </span>
                <p className="mt-3 text-xs font-semibold text-gold-dark">
                  {activeItem.section}
                </p>
                <h4 className="mt-1.5 font-editorial text-2xl font-semibold text-navy">
                  {activeItem.title}
                </h4>
                <p className="mt-2 text-xs font-medium text-slate-600">
                  {activeItem.authorOrReviewer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {activeItem.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + PRESS_CLIPPINGS.length) %
                        PRESS_CLIPPINGS.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:border-gold"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="text-xs text-slate-500">
                  {activeIndex + 1} / {PRESS_CLIPPINGS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % PRESS_CLIPPINGS.length)
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:border-gold"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
