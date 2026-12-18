"use client";

import { useState } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import { MEMBERSHIP_TIERS } from "@/data/membership";
import { LeadForm } from "@/components/LeadForm";

export function MembershipSection() {
  const [selectedTier, setSelectedTier] = useState<string>(
    MEMBERSHIP_TIERS[1].name
  );

  function handleSelectTier(tierName: string) {
    setSelectedTier(tierName);
    const formEl = document.getElementById("membership-application");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-14">
      {/* 5 Membership Tier Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MEMBERSHIP_TIERS.map((tier) => {
          const isSelected = selectedTier === tier.name;
          const isDarkCard = isSelected || tier.featured;

          return (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                isDarkCard
                  ? "border-gold bg-navy text-white shadow-lg"
                  : "border-stone-200 bg-white text-navy shadow-sm hover:border-gold/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      isDarkCard
                        ? "bg-gold/20 text-gold-light"
                        : "bg-ivory text-gold-dark"
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    {tier.shortTag}
                  </span>
                  {tier.featured && (
                    <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Distinguished
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-4 font-editorial text-2xl font-semibold ${
                    isDarkCard ? "text-white" : "text-navy"
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDarkCard ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tier.description}
                </p>

                <p
                  className={`mt-4 rounded-lg px-3 py-2 text-xs font-medium ${
                    isDarkCard
                      ? "bg-navy-deep/80 text-gold-light"
                      : "bg-ivory text-slate-600"
                  }`}
                >
                  {tier.feeNote}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span
                        className={
                          isDarkCard ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTier(tier.name)}
                className={`mt-6 w-full rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-gold text-white"
                    : isDarkCard
                    ? "border border-gold/60 text-gold-light hover:bg-gold hover:text-white"
                    : "bg-navy text-white hover:bg-gold"
                }`}
              >
                {isSelected
                  ? `Selected: ${tier.name}`
                  : `Apply as ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Membership Application Web Form */}
      <div id="membership-application" className="scroll-mt-28">
        <LeadForm
          formType="membership"
          selectedTier={selectedTier}
          onTierChange={setSelectedTier}
          title="LRS Membership Application Form"
          subtitle="Apply to join Legal Relief Society across Corporate, Patron, Associate (Life), Associate, or General Member categories."
          submitLabel="Submit Membership Application"
        />
      </div>
    </div>
  );
}
