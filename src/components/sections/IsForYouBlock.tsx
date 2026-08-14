import { SectionHeading } from "@/components/shared/SectionHeading";
import { CheckIcon } from "@/components/shared/icons";

interface IsForYouBlockProps {
  productName: string;
  items: string[];
}

export function IsForYouBlock({ productName, items }: IsForYouBlockProps) {
  return (
    <section className="bg-gradient-to-b from-lavender-50/70 to-lavender-50/30 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading title={`¿Es ${productName === "Academia" ? "esta" : "este"} ${productName.toLowerCase()} para ti?`} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="interactive-lift flex items-start gap-3 rounded-2xl bg-white p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-softer"
            >
              <CheckIcon
                className="mt-0.5 h-5 w-5 shrink-0 text-lavender-600"
                aria-hidden="true"
              />
              <span className="text-sm text-ink-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
