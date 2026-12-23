import type { Metadata } from "next";
import { Clock, Landmark, Mail, MapPin, Phone } from "lucide-react";
import { BankDetailsCard } from "@/components/BankDetailsCard";
import { LeadForm } from "@/components/LeadForm";
import { MapEmbedCard } from "@/components/MapEmbedCard";
import { PageBanner } from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us — Address, Map & Bank Details",
  description:
    "Contact Legal Relief Society (LRS): registered trust office at 2, India Exchange Place, Kolkata, helplines, official email, Google Map, BHIM UPI & bank details.",
};

export default function ContactPage() {
  const { contact } = SITE_INFO;

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Connect With Legal Relief Society"
        description="Reach our Kolkata Trust office for book dispatches, membership inquiries, Will consultation scheduling, and official banking & UPI remittance details."
        breadcrumbLabel="Contact Us"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Grid: Contact Cards + Map + Bank Details */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  <MapPin className="h-5 w-5 text-gold-dark" />
                  <h2 className="mt-3 font-editorial text-xl font-semibold text-navy">
                    Office Address
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-700">
                    {contact.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {contact.addressLandmark}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-gold-dark">
                    {contact.cityState}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  <Phone className="h-5 w-5 text-gold-dark" />
                  <h2 className="mt-3 font-editorial text-xl font-semibold text-navy">
                    Phone &amp; Mobile
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-navy">
                    Landline:{" "}
                    <a
                      href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`}
                      className="text-gold-dark hover:underline"
                    >
                      {contact.phone}
                    </a>
                  </p>
                  <div className="mt-2 space-y-0.5 text-sm text-slate-600">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Mobile Numbers:
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {contact.mobileNumbers.map((num) => (
                        <a
                          key={num}
                          href={`tel:+91${num}`}
                          className="font-medium text-navy hover:text-gold-dark hover:underline"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  <Mail className="h-5 w-5 text-gold-dark" />
                  <h2 className="mt-3 font-editorial text-xl font-semibold text-navy">
                    Official Email
                  </h2>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1.5 block break-all text-sm font-medium text-gold-dark hover:underline"
                  >
                    {contact.email}
                  </a>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Landmark className="h-3.5 w-3.5 text-gold-dark" />
                    <span>Trust PAN: {contact.panNumber}</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  <Clock className="h-5 w-5 text-gold-dark" />
                  <h2 className="mt-3 font-editorial text-xl font-semibold text-navy">
                    Office Hours
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {contact.officeHours}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Prior appointment recommended
                  </p>
                </div>
              </div>

              <MapEmbedCard />
            </div>

            <div className="space-y-8 lg:col-span-6">
              <BankDetailsCard />

              <LeadForm
                formType="contact"
                title="Send a General Inquiry"
                subtitle="Have a question about LRS programs, books, or events? Write to us directly."
                submitLabel="Send Message"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
