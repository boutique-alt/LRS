"use client";

import { useState } from "react";
import { Check, Copy, Landmark } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function BankDetailsCard() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div
      id="bank-details"
      className="rounded-2xl border border-gold/40 bg-navy p-6 text-white shadow-sm sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
            <Landmark className="h-4 w-4" />
            <span>Official Trust Banking</span>
          </div>
          <h3 className="mt-2 font-editorial text-2xl font-semibold sm:text-3xl">
            Bank Account Details
          </h3>
          <p className="mt-1 text-xs text-slate-300">
            For publication orders (₹900/-), membership contributions, and trust
            remittances.
          </p>
        </div>
      </div>

      <dl className="mt-6 space-y-4">
        {SITE_INFO.bankDetails.map((field) => (
          <div
            key={field.label}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-deep/70 px-4 py-3"
          >
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                {field.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-white">
                {field.value}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(field.label, field.value)}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs font-medium text-gold-light transition hover:bg-gold hover:text-white"
            >
              {copiedField === field.label ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-xs text-slate-300">
        * Please verify final account number and IFSC once updated by Legal
        Relief Society prior to initiating any NEFT/IMPS/UPI transfer.
      </p>
    </div>
  );
}
