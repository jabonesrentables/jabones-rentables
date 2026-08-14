interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center rounded-full bg-lavender-50 px-3.5 py-1.5 text-sm font-medium uppercase tracking-wide text-lavender-600">
          {eyebrow}
        </span>
      )}
      <Tag className="text-3xl leading-[1.15] tracking-[-0.015em] text-ink-900 text-balance md:text-4xl">
        {title}
      </Tag>
      {subtitle && (
        <p className="mt-4 text-lg text-ink-500 text-pretty">{subtitle}</p>
      )}
    </div>
  );
}
