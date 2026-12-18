import type { Metadata } from "next";
import { CheckCircle2, Globe2, Scale, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { SERVICES_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services — Pan-India Will Drafting & Consultation",
  description:
    "Pan-India drafting of Will by experienced advocates and professionals, plus consultations for General Members and Paid Members of Legal Relief Society.",
};

export default function ServicesPage() {
  const { willDraftingHighlight, consultationTiers } = SERVICES_DATA;

  return (
    <>
      <PageBanner
        eyebrow={SERVICES_DATA.eyebrow}
        title={SERVICES_DATA.headline}
        description={SERVICES_DATA.leadCopy}
        breadcrumbLabel="Our Services"
      />

      {/* Pan-India Will Drafting Highlight + 3-Step Process */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Pan-India Outreach"
                title={willDraftingHighlight.title}
                description={willDraftingHighlight.description}
              />

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-stone-200 bg-ivory p-4">
                  <Globe2 className="h-5 w-5 text-gold-dark" />
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-navy">
                    Pan-India &amp; NRI Support
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Guidance tailored to Indian succession, property, and tax
                    frameworks across states.
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-ivory p-4">
                  <Scale className="h-5 w-5 text-gold-dark" />
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-navy">
                    Experienced Advocates
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Drafting facilitated by seasoned legal &amp; tax
                    professionals.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {willDraftingHighlight.steps.map((step) => (
                <div
                  key={step.step}
                  className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-ivory/70 p-5 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy font-editorial text-lg font-bold text-gold-light">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* General Members vs Paid Members Consultation Comparison */}
      <section className="bg-ivory py-16 sm:py-20 border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Member Consultations"
            title="Consultation Channels for General & Paid Members"
            description="Structured legal awareness and Will planning consultations tailored to your LRS membership category."
            align="center"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {consultationTiers.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-8 shadow-sm ${
                  tier.featured
                    ? "border-gold bg-navy text-white shadow-xl"
                    : "border-stone-200 bg-white text-navy"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      tier.featured
                        ? "bg-gold text-white"
                        : "bg-ivory text-gold-dark"
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3
                    className={`mt-4 font-editorial text-3xl font-semibold ${
                      tier.featured ? "text-white" : "text-navy"
                    }`}
                  >
                    {tier.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      tier.featured ? "text-gold-light" : "text-gold-dark"
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                  <p
                    className={`mt-3 text-xs ${
                      tier.featured ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {tier.audience}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                    {tier.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <span
                          className={
                            tier.featured ? "text-slate-200" : "text-slate-700"
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#consultation-form"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold transition ${
                    tier.featured
                      ? "bg-gold text-white hover:bg-gold-dark"
                      : "bg-navy text-white hover:bg-gold"
                  }`}
                >
                  Request {tier.title}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation & Will Drafting Lead Capture Web Form */}
      <section
        id="consultation-form"
        className="bg-white py-16 sm:py-20 scroll-mt-24"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeader
              eyebrow="Lead Capture"
              title="Book a Consultation or Will Drafting Inquiry"
              description="Fill out the form to connect with our Pan-India coordination desk for General Member or Paid Member consultation and Will drafting support."
            />
            <div className="rounded-2xl border border-stone-200 bg-ivory p-5 text-xs leading-relaxed text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-navy">
                <ShieldCheck className="h-4 w-4 text-gold-dark" />
                <span>Ethical &amp; Confidential Intake</span>
              </div>
              <p className="mt-2">
                All consultations and Will drafting requests are handled with
                strict confidentiality and guided by Indian succession laws and
                statutory safeguards.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm
              formType="consultation"
              title="Consultation & Will Drafting Request Form"
              subtitle="Select your membership status and service requirement below."
              submitLabel="Submit Consultation Request"
            />
          </div>
        </div>
      </section>
    </>
  );
}
