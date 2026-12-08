interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses}`}>
      <div className="inline-flex items-center gap-2.5 mb-3">
        <span className="h-[2px] w-7 bg-[#D91E1E]" aria-hidden="true" />
        <span
          className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${
            isDark ? "text-stone-300" : "text-[#5A6472]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] ${
          isDark ? "text-white" : "text-[#111418]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-stone-300" : "text-[#5A6472]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
