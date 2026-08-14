import type { FaqItem } from "@/types/product";
import { ChevronDownIcon } from "@/components/shared/icons";

interface FaqAccordionProps {
  items: FaqItem[];
  /** Nombre de grupo único por página para que solo una pregunta permanezca abierta a la vez */
  groupName: string;
}

/**
 * Acordeón accesible construido con <details>/<summary> nativos: funciona
 * con teclado y lectores de pantalla sin JavaScript adicional. El atributo
 * `name` compartido hace que abrir una pregunta cierre automáticamente la
 * anterior (comportamiento exclusivo soportado nativamente).
 */
export function FaqAccordion({ items, groupName }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-ink-100 rounded-[var(--radius-card)] border border-ink-100 bg-white shadow-xs">
      {items.map((item, index) => (
        <details key={item.question} name={groupName} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-left font-medium text-ink-900 transition-colors marker:content-none hover:bg-lavender-50/40">
            <span>{item.question}</span>
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender-50 text-lavender-600 transition-colors group-open:bg-lavender-600 group-open:text-white"
              aria-hidden="true"
            >
              <ChevronDownIcon className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-premium)] group-open:rotate-180" />
            </span>
          </summary>
          <p
            id={`${groupName}-answer-${index}`}
            className="px-6 pb-6 -mt-1 text-sm leading-relaxed text-ink-500"
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
