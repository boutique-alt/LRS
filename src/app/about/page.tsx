import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Quote, Scale } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { PendingBanner } from "@/components/PendingBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us & Chairman's Message",
  description:
    "About Legal Relief Society (Est. 2015), Message from Chairman Shri R. D. Kakra (Advocate, Calcutta High Court), and editorial leadership.",
};

export default function AboutPage() {
  const { chairmanMessage } = BOOK_DATA.pendingBookSections;
  const { author, coAuthor } = BOOK_DATA;

  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="Legal Relief Society & Leadership"
        description={`A Registered Trust established in ${SITE_INFO.establishedYear} to foster legal awareness, education, and practical succession empowerment across India.`}
        breadcrumbLabel="About Us"
      />

      {/* Founder & Author Profile (Exact Bio from Book Flap) */}
      <section className="bg-white py-16 sm:py-22 border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border-2 border-gold/50 bg-navy p-5 text-white shadow-xl">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border border-gold/40 bg-white">
                <Image
                  src="/images/author-rd-kakra-hq.jpg"
                  alt={author.name}
                  fill
                  sizes="(max-width: 1024px) 80vw, 320px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-5 text-center">
                <h2 className="font-editorial text-2xl font-semibold text-white">
                  {author.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-light">
                  {author.credentials}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-navy-deep px-3.5 py-1 text-[11px] font-medium text-slate-200">
                  <Scale className="h-3.5 w-3.5 text-gold" />
                  Practising Since {author.practisingSince}
                </p>
              </div>
            </div>

            {/* Co-Author Card */}
            <div className="mt-5 rounded-2xl border border-stone-200 bg-ivory p-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                {coAuthor.role}
              </p>
              <h3 className="mt-1 font-editorial text-xl font-semibold text-navy">
                {coAuthor.name}
              </h3>
              <p className="text-xs text-slate-600">{coAuthor.credentials}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow="Founder Trustee & Author"
              title="Four Decades Dedicated to Simplifying Law"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              {author.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-stone-200 bg-ivory/70 p-6">
              <h3 className="flex items-center gap-2 font-editorial text-xl font-semibold text-navy">
                <Award className="h-5 w-5 text-gold-dark" />
                <span>Key Credentials &amp; Institutional Roles</span>
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {author.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Message from Chairman (Book Pages xv & xvi) */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PendingBanner
            reference={`Book Reference: ${chairmanMessage.bookPages}`}
            message={chairmanMessage.summaryNote}
          />

          <div className="mt-8 rounded-2xl border border-gold/40 bg-white p-8 sm:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              <Quote className="h-4 w-4" />
              <span>Message from the Chairman ({chairmanMessage.bookPages})</span>
            </div>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-navy sm:text-4xl">
              {chairmanMessage.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700">
              {chairmanMessage.placeholderParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
              <div>
                <p className="font-editorial text-xl font-semibold text-navy">
                  {author.name}
                </p>
                <p className="text-xs text-slate-600">{author.role}</p>
              </div>
              <Link
                href="/services#consultation-form"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-semibold text-white hover:bg-gold"
              >
                <span>Schedule Will Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
