"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Copy, Landmark, QrCode } from "lucide-react";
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
            Remittance &amp; BHIM UPI Details
          </h3>
          <p className="mt-1 text-xs text-slate-300">
            For publication orders (₹900/-), membership contributions, and
            official Trust remittances to Legal Relief Society.
          </p>
        </div>
      </div>

      <dl className="mt-6 space-y-3">
        {SITE_INFO.bankDetails.map((field) => (
          <div
            key={field.label}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-deep/70 px-4 py-3"
          >
            <div className="min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                {field.label}
              </dt>
              <dd className="mt-0.5 break-all text-sm font-medium text-white">
                {field.value}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(field.label, field.value)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs font-medium text-gold-light transition hover:bg-gold hover:text-navy"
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

      {/* Official Union Bank of India BHIM UPI QR Card */}
      <div className="mt-6 rounded-xl border border-gold/30 bg-white p-4 text-navy sm:p-5">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="relative h-56 w-36 shrink-0 overflow-hidden rounded-lg border border-stone-200 bg-white p-1.5 shadow-xs">
            <Image
              src={SITE_INFO.contact.upiQrImage}
              alt="Legal Relief Society Union Bank BHIM UPI QR Code"
              fill
              sizes="144px"
              className="object-contain"
            />
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gold-dark">
              <QrCode className="h-4 w-4" />
              <span>Scan &amp; Pay via BHIM / UPI</span>
            </div>
            <p className="font-editorial text-lg font-bold text-navy">
              {SITE_INFO.fullName}
            </p>
            <p className="break-all font-mono text-xs font-semibold text-slate-700">
              {SITE_INFO.contact.upiId}
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              Scan using any UPI app (GPay, PhonePe, Paytm, BHIM) for Union
              Bank of India remittance. After payment, kindly share the UTR /
              transaction reference with{" "}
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
      </div>
    </div>
  );
}
