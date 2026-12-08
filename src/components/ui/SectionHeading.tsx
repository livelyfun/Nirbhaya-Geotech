interface SectionHeadingProps {
  eyebrow?: string;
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
  const isCentered = align === "center";
  const alignClasses = isCentered
    ? "mx-auto text-center items-center"
    : "items-start";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses}`}>
      {eyebrow ? (
        <span
          className={`mb-3.5 text-xs font-semibold uppercase tracking-[0.16em] ${
            isCentered ? "" : "border-l-2 border-[#E10600] pl-3"
          } ${isDark ? "text-[#E10600]" : "text-[#CC0000]"}`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-display text-2xl sm:text-[2.15rem] font-semibold tracking-[0.02em] leading-[1.16] ${
          isDark ? "text-white" : "text-[#0A0A0A]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${
            isDark ? "text-[#D1D1D1]" : "text-[#383838]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
