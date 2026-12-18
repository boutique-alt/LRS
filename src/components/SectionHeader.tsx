interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl";

  return (
    <div className={alignment}>
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
          align === "center" ? "justify-center" : ""
        } text-gold`}
      >
        <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
        <span>{eyebrow}</span>
        {align === "center" && (
          <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
        )}
      </div>
      <h2
        className={`mt-3 font-editorial text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.65rem] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.05rem] ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
