import Image from "next/image";
import Link from "next/link";
import { BookOpen, Mail, MapPin, Phone, Scale } from "lucide-react";
import { BOOK_DATA } from "@/data/book";
import { SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300 border-t-2 border-gold/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 rounded-full border border-gold/60 bg-ivory p-0.5">
                <Image
                  src="/images/lrs-logo.png"
                  alt="Legal Relief Society Crest"
                  fill
                  sizes="56px"
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold text-white">
                  {SITE_INFO.fullName}
                </h3>
                <p className="text-xs uppercase tracking-widest text-gold">
                  Registered Trust • Est. {SITE_INFO.establishedYear}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Dedicated to promoting legal awareness, access to justice, and
              cyber security guidance through publications and advocate-led
              outreach across India.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy px-3.5 py-1.5 text-xs font-medium text-gold-light">
              <Scale className="h-3.5 w-3.5 text-gold" />
              <span>{SITE_INFO.mottoSecondary}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-editorial text-lg font-semibold text-white">
              Explore LRS
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_INFO.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Publication & Services */}
          <div>
            <h4 className="font-editorial text-lg font-semibold text-white">
              Flagship Publication & Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/publication"
                  className="group flex items-start gap-2.5 text-slate-300 hover:text-gold-light"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="block text-white group-hover:text-gold-light">
                      {BOOK_DATA.title}: {BOOK_DATA.subtitle}
                    </strong>
                    <span className="text-xs text-slate-400">
                      {BOOK_DATA.price} • ISBN {BOOK_DATA.isbn}
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-slate-300 transition-colors hover:text-gold-light"
                >
                  19-Chapter Book FAQs &amp; 36 Model Drafts
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-300 transition-colors hover:text-gold-light"
                >
                  Pan-India Will Drafting by Advocates
                </Link>
              </li>
              <li>
                <Link
                  href="/membership"
                  className="text-slate-300 transition-colors hover:text-gold-light"
                >
                  5-Tier LRS Membership Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Office */}
          <div>
            <h4 className="font-editorial text-lg font-semibold text-white">
              Trust Office &amp; Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {SITE_INFO.contact.address}
                  <span className="mt-0.5 block text-xs text-slate-400">
                    {SITE_INFO.contact.addressLandmark}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div className="space-y-1">
                  <a
                    href={`tel:${SITE_INFO.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="block transition-colors hover:text-gold-light"
                  >
                    {SITE_INFO.contact.phone}
                  </a>
                  <p className="text-xs text-slate-400">
                    Mob: {SITE_INFO.contact.mobileNumbers.join(" / ")}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${SITE_INFO.contact.email}`}
                  className="transition-colors hover:text-gold-light break-all"
                >
                  {SITE_INFO.contact.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact#bank-details"
              className="mt-5 inline-flex items-center rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold hover:text-white"
            >
              View Bank Details &amp; Map
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © 2026 {SITE_INFO.fullName} (LRS). All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/disclaimer" className="hover:text-gold-light">
              Legal Disclaimer
            </Link>
            <Link href="/privacy-policy" className="hover:text-gold-light">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
