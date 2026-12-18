import { MapPin, Scale } from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface MapEmbedCardProps {
  compact?: boolean;
}

export function MapEmbedCard({ compact = false }: MapEmbedCardProps) {
  const { mapEmbedUrl, address, cityState } = SITE_INFO.contact;

  return (
    <div className="relative pt-5">
      {/* Overlapping Top Center Navy Pin with Gold Legal Scales */}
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
          <iframe
            src={mapEmbedUrl}
            title="Legal Relief Society Location Map"
            className={compact ? "h-80 w-full border-0" : "h-96 w-full border-0"}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div
            className={`relative flex flex-col items-center justify-center px-6 text-center ${
              compact ? "min-h-[310px] pt-14 pb-10" : "min-h-[360px] pt-16 pb-12"
            }`}
          >
            {/* Subtle Vector Street & River Map Texture */}
            <svg
              aria-hidden="true"
              viewBox="0 0 700 400"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
            >
              <rect width="700" height="400" fill="#FBF7EE" />
              {/* Soft park & block fills */}
              <polygon points="40,30 190,10 230,120 75,145" fill="#F2EFE4" />
              <polygon points="490,20 670,50 645,195 450,155" fill="#EDF2EC" />
              <polygon points="50,240 215,215 245,365 80,385" fill="#EDF2EC" />
              <polygon points="445,245 640,210 675,355 480,385" fill="#F2EFE4" />
              {/* Soft river / waterway accent */}
              <path
                d="M-20 335 C 140 295, 290 365, 460 285 C 565 235, 645 250, 730 220"
                fill="none"
                stroke="#E4ECEF"
                strokeWidth="26"
              />
              {/* Delicate street grid */}
              <g stroke="#EAE2D0" strokeWidth="1.4" fill="none">
                <path d="M-10 85 L710 155" />
                <path d="M-10 195 L710 120" />
                <path d="M-10 275 L710 340" />
                <path d="M135 -10 L75 410" />
                <path d="M265 -10 L320 410" />
                <path d="M435 -10 L385 410" />
                <path d="M575 -10 L625 410" />
                <circle cx="350" cy="185" r="52" strokeWidth="1.2" />
              </g>
            </svg>

            {/* Soft Radial Center Wash for Effortless Text Legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 52%, rgba(255, 253, 248, 0.92) 0%, rgba(252, 248, 239, 0.72) 55%, rgba(252, 248, 239, 0.28) 100%)",
              }}
            />

            {/* Foreground Map Card Content */}
            <div className="relative z-10 flex max-w-lg flex-col items-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#D5A441]/70 sm:w-12" aria-hidden="true" />
                <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E711D]">
                  Google Map Integration Ready
                </p>
                <span className="h-px w-8 bg-[#D5A441]/70 sm:w-12" aria-hidden="true" />
              </div>

              <h3 className="mt-3 font-editorial text-2xl font-bold leading-tight text-[#071C32] sm:text-[30px]">
                {SITE_INFO.fullName} — Office Location
              </h3>

              <p className="mt-2.5 font-sans text-sm font-medium text-[#14263A]">
                {address}
              </p>
              <p className="mt-1 font-sans text-xs font-medium text-[#536071]">
                {cityState}
              </p>

              <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#E9C77D]/80 bg-white px-5 py-2.5 font-sans text-xs font-semibold text-[#14263A] shadow-[0_6px_18px_rgba(7,28,50,0.08)]">
                <MapPin className="h-4 w-4 shrink-0 text-[#D5A441]" />
                <span>Google Maps Embed URL Pending Client Confirmation</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
