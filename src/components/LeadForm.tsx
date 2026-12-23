"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { MEMBERSHIP_TIERS } from "@/data/membership";

export type LeadFormType =
  | "book-order"
  | "consultation"
  | "membership"
  | "contact";

interface LeadFormProps {
  formType: LeadFormType;
  title: string;
  subtitle: string;
  submitLabel: string;
  selectedTier?: string;
  onTierChange?: (tier: string) => void;
  dark?: boolean;
}

const INPUT_BASE =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 transition";

export function LeadForm({
  formType,
  title,
  subtitle,
  submitLabel,
  selectedTier,
  onTierChange,
  dark = false,
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [copies, setCopies] = useState("1");
  const [consultationType, setConsultationType] = useState("General Member Consultation");
  const [serviceTopic, setServiceTopic] = useState("Drafting of Will (Pan India)");
  const [membershipTier, setMembershipTier] = useState(
    selectedTier || MEMBERSHIP_TIERS[4].name
  );
  const effectiveMembershipTier =
    onTierChange && selectedTier ? selectedTier : membershipTier;
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        formType,
        name,
        email,
        phone,
        city,
        message,
        ...(formType === "book-order" ? { copies } : {}),
        ...(formType === "consultation"
          ? { consultationType, serviceTopic }
          : {}),
        ...(formType === "membership"
          ? { membershipTier: effectiveMembershipTier, organization }
          : {}),
      };

      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setReferenceId(data.referenceId);
      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setOrganization("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please retry."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-8 shadow-sm ${
        dark
          ? "border-gold/30 bg-navy text-white"
          : "border-stone-200 bg-white text-navy"
      }`}
    >
      <div className="mb-6">
        <h3
          className={`font-editorial text-2xl font-semibold sm:text-3xl ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {referenceId ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/90 p-6 text-emerald-950 animate-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
            <div>
              <h4 className="font-editorial text-xl font-semibold">
                Request Recorded Successfully
              </h4>
              <p className="mt-1 text-sm text-emerald-900">
                Reference ID: <span className="font-mono font-semibold">{referenceId}</span>
              </p>
              <p className="mt-2 text-sm text-emerald-800">
                Thank you for contacting Legal Relief Society. Our team will
                connect with you shortly—or reach us directly at{" "}
                <a
                  href={`tel:${SITE_INFO.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="font-semibold underline"
                >
                  {SITE_INFO.contact.phone}
                </a>{" "}
                or{" "}
                <a
                  href={`mailto:${SITE_INFO.contact.email}`}
                  className="font-semibold underline"
                >
                  {SITE_INFO.contact.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setReferenceId(null)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-deep"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                  dark ? "text-gold-light" : "text-navy"
                }`}
              >
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className={INPUT_BASE}
              />
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                  dark ? "text-gold-light" : "text-navy"
                }`}
              >
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className={INPUT_BASE}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                  dark ? "text-gold-light" : "text-navy"
                }`}
              >
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={INPUT_BASE}
              />
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                  dark ? "text-gold-light" : "text-navy"
                }`}
              >
                City &amp; State (Pan India) *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Kolkata, West Bengal"
                className={INPUT_BASE}
              />
            </div>
          </div>

          {formType === "book-order" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                    dark ? "text-gold-light" : "text-navy"
                  }`}
                >
                  Number of Copies (₹900/- each)
                </label>
                <select
                  value={copies}
                  onChange={(e) => setCopies(e.target.value)}
                  className={INPUT_BASE}
                >
                  <option value="1">1 Copy — ₹900/-</option>
                  <option value="2">2 Copies — ₹1,800/-</option>
                  <option value="5">5 Copies — ₹4,500/-</option>
                  <option value="10+">10+ Copies (Institutional / Bulk)</option>
                </select>
              </div>
              <div className="flex items-end">
                <div className="w-full rounded-xl border border-gold/30 bg-ivory px-4 py-2.5 text-xs text-slate-700">
                  <strong className="block text-navy">
                    Wills &amp; Bequests: Vision to Action
                  </strong>
                  Contacts collected here sync directly to LRS book dispatch records.
                </div>
              </div>
            </div>
          )}

          {formType === "consultation" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                    dark ? "text-gold-light" : "text-navy"
                  }`}
                >
                  Consultation Category
                </label>
                <select
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  className={INPUT_BASE}
                >
                  <option value="General Member Consultation">
                    Consultation to General Members
                  </option>
                  <option value="Paid Member Consultation">
                    Consultation to Paid Members (Priority)
                  </option>
                  <option value="New Member Inquiry">
                    New Inquiry (Join + Consult)
                  </option>
                </select>
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                    dark ? "text-gold-light" : "text-navy"
                  }`}
                >
                  Service Requirement
                </label>
                <select
                  value={serviceTopic}
                  onChange={(e) => setServiceTopic(e.target.value)}
                  className={INPUT_BASE}
                >
                  <option value="Drafting of Will (Pan India)">
                    Drafting of Will (Pan India)
                  </option>
                  <option value="Trust / HUF Through Will">
                    Trust / HUF Through Will
                  </option>
                  <option value="NRI Succession & Estate Planning">
                    NRI Succession &amp; Estate Planning
                  </option>
                  <option value="Probate & Legal Awareness Guidance">
                    Probate &amp; Legal Awareness Guidance
                  </option>
                </select>
              </div>
            </div>
          )}

          {formType === "membership" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                    dark ? "text-gold-light" : "text-navy"
                  }`}
                >
                  Membership Category *
                </label>
                <select
                  value={effectiveMembershipTier}
                  onChange={(e) => {
                    if (onTierChange) {
                      onTierChange(e.target.value);
                    } else {
                      setMembershipTier(e.target.value);
                    }
                  }}
                  className={INPUT_BASE}
                >
                  {MEMBERSHIP_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.name}>
                      {tier.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                    dark ? "text-gold-light" : "text-navy"
                  }`}
                >
                  Organization / Profession (Optional)
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Advocate / CA / Corporate / Citizen"
                  className={INPUT_BASE}
                />
              </div>
            </div>
          )}

          <div>
            <label
              className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${
                dark ? "text-gold-light" : "text-navy"
              }`}
            >
              {formType === "book-order"
                ? "Delivery Address / Notes"
                : "Brief Query or Message"}
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                formType === "book-order"
                  ? "Share postal address with PIN code or preferred pickup/courier details..."
                  : "Share brief context regarding your inquiry..."
              }
              className={INPUT_BASE}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-xs ${
                dark ? "text-slate-300" : "text-slate-500"
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-gold" />
              Confidential Trust Intake
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gold-dark disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>{submitLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
