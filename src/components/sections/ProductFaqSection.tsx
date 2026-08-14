import type { FaqItem } from "@/types/product";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export function ProductFaqSection({
  items,
  groupName,
}: {
  items: FaqItem[];
  groupName: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <SectionHeading title="Preguntas frecuentes" />
      <div className="mt-10">
        <FaqAccordion items={items} groupName={groupName} />
      </div>
    </section>
  );
}
