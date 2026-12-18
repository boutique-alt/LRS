"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen } from "lucide-react";

const BOOK_VIEWS = [
  {
    id: "front",
    label: "Front Cover",
    src: "/images/book-front.jpg",
    alt: "Wills & Bequests: Vision to Action — Front Cover",
  },
  {
    id: "back",
    label: "Back Cover & Contents",
    src: "/images/book-back.jpg",
    alt: "Wills & Bequests: Vision to Action — Back Cover",
  },
  {
    id: "physical",
    label: "Print Edition",
    src: "/images/book-physical.jpg",
    alt: "Wills & Bequests: Vision to Action — Print Hardcover Edition",
  },
];

export function BookCoverShowcase() {
  const [activeId, setActiveId] = useState("front");
  const activeView = BOOK_VIEWS.find((v) => v.id === activeId) ?? BOOK_VIEWS[0];

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border-2 border-gold/40 bg-navy p-5 shadow-xl">
        <div className="relative mx-auto aspect-[3/4.2] w-full max-w-sm overflow-hidden rounded-xl bg-ivory shadow-2xl">
          <Image
            src={activeView.src}
            alt={activeView.alt}
            fill
            sizes="(max-width: 768px) 90vw, 380px"
            className="object-cover"
            priority
          />
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5 text-gold-light">
            <BookOpen className="h-3.5 w-3.5 text-gold" />
            {activeView.label}
          </span>
          <span className="rounded-full bg-gold px-3 py-1 font-semibold text-white">
            Price: ₹900/-
          </span>
        </div>
      </div>

      {/* View Switcher Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {BOOK_VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            onClick={() => setActiveId(view.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              view.id === activeId
                ? "bg-navy text-white shadow-sm"
                : "border border-stone-300 bg-white text-slate-700 hover:border-gold hover:text-navy"
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
}
