import { FileClock } from "lucide-react";

interface PendingBannerProps {
  reference: string;
  message: string;
  compact?: boolean;
}

export function PendingBanner({
  reference,
  message,
  compact = false,
}: PendingBannerProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-gold/40 bg-parchment/70 text-navy ${
        compact ? "px-4 py-3 text-xs" : "px-5 py-4 text-sm"
      }`}
    >
      <FileClock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
      <div>
        <span className="font-semibold uppercase tracking-wider text-gold-dark">
          {reference}:{" "}
        </span>
        <span className="text-slate-700">{message}</span>
      </div>
    </div>
  );
}
