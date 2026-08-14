import { SectionHeading } from "@/components/shared/SectionHeading";
import { CheckIcon } from "@/components/shared/icons";

interface WhatYouWillFindBlockProps {
  title: string;
  items: string[];
}

export function WhatYouWillFindBlock({ title, items }: WhatYouWillFindBlockProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <SectionHeading title={title} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
            <CheckIcon
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
