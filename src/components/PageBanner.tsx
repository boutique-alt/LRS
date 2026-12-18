import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white judicial-pattern border-b-2 border-gold/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs text-slate-300"
        >
          <Link href="/" className="hover:text-gold-light">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold" />
          <span className="font-medium text-gold-light">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
