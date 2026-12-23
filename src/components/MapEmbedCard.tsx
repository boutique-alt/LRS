import { ExternalLink, MapPin, Scale } from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface MapEmbedCardProps {
  compact?: boolean;
}

export function MapEmbedCard({ compact = false }: MapEmbedCardProps) {
  const { mapEmbedUrl, mapDirectionsUrl, address, addressLandmark, cityState } =
    SITE_INFO.contact;

  return (
    <div className={mapEmbedUrl ? "relative" : "relative pt-5"}>
      {/* Overlapping Top Center Navy Pin with Gold Legal Scales (for styled fallback card) */}
      {!mapEmbedUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2"
        >
          <div className="relative flex h-14 w-12 items-start justify-center drop-shadow-[0_8px_16px_rgba(7,28,50,0.28)]">
            <svg viewBox="0 0 48 58" className="h-full w-full">
              <path
                d="M24 2C12.4 2 3 11.4 3 23c0 14.3 17.7 30.8 20.1 33 .5.5 1.3.5 1.8 0C27.3 53.8 45 37.3 45 23 45 11.4 35.6 2 24 2z"
                fill="#071C32"
                stroke="#D5A441"
                strokeWidth="2"
              />
            </svg>
            <Scale className="absolute top-3.5 h-5 w-5 text-[#D5A441]" />
          </div>
        </div>
      )}

      <div className="relative overflow-hidden rounded-2xl border border-[#E9C77D] bg-[#FCF9F2] shadow-[0_20px_50px_rgba(7,28,50,0.1)]">
        {mapEmbedUrl ? (
          <div>
            <iframe
              src={mapEmbedUrl}
              title="Legal Relief Society Location Map — 2, India Exchange Place, Kolkata"
              className={
                compact ? "h-64 w-full border-0 sm:h-72" : "h-80 w-full border-0 sm:h-96"
              }
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-col gap-3 border-t border-[#E9C77D]/60 bg-[#FFFDF9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-editorial text-lg font-bold text-[#071C32]">
                  {SITE_INFO.fullName} — Trust Office
                </p>
                <p className="mt-0.5 font-sans text-xs font-medium text-[#14263A]">
                  {address}
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-[#536071]">
                  {addressLandmark}
                </p>
              </div>
              {mapDirectionsUrl && (
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D5A441] bg-white px-4 py-2 font-nav text-xs font-semibold text-[#071C32] shadow-xs transition hover:bg-[#FFF5E5]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D5A441]" />
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3 w-3 text-[#536071]" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`relative flex flex-col items-center justify-center px-6 text-center ${
              compact ? "min-h-[310px] pt-14 pb-10" : "min-h-[360px] pt-16 pb-12"
            }`}
          >
            <div className="relative z-10 flex max-w-lg flex-col items-center">
              <h3 className="mt-3 font-editorial text-2xl font-bold leading-tight text-[#071C32] sm:text-[30px]">
                {SITE_INFO.fullName} — Office Location
              </h3>
              <p className="mt-2.5 font-sans text-sm font-medium text-[#14263A]">
                {address}
              </p>
              <p className="mt-1 font-sans text-xs font-medium text-[#536071]">
                {cityState}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
