import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Legal Relief Society (LRS) collects, uses, and safeguards contact, book order, consultation, and membership inquiries.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Compliance"
        title="Privacy Policy"
        description="Our commitment to safeguarding personal and inquiry information submitted through the Legal Relief Society website."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-stone-200 bg-ivory p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-navy">
              Collection &amp; Use of Submitted Information
            </h2>
            <p>
              When you submit a book request, consultation inquiry, membership
              application, or contact message on this portal, Legal Relief
              Society (LRS) collects your name, phone/WhatsApp number, email
              address, city/state, and inquiry notes solely to respond to your
              request, coordinate Will drafting or member consultations, or
              process membership and publication dispatches.
            </p>
            <p>
              LRS does not sell, rent, or trade visitor personal information to
              third parties. Access to inquiry records is restricted to
              authorized Trust coordinators and paneled professionals assisting
              with your request.
            </p>
            <p>
              To request updates or deletion of your submitted contact records,
              please write to our official Trust email at{" "}
              <a
                href={`mailto:${SITE_INFO.contact.email}`}
                className="font-semibold text-gold-dark underline"
              >
                {SITE_INFO.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
