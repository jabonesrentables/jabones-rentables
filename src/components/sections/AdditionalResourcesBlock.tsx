import { CheckIcon } from "@/components/shared/icons";

interface AdditionalResourcesBlockProps {
  title?: string;
  intro: string;
  items: string[];
}

export function AdditionalResourcesBlock({
  title = "Recursos adicionales incluidos",
  intro,
  items,
}: AdditionalResourcesBlockProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <h2 className="text-2xl text-ink-900">{title}</h2>
      <p className="mt-4 text-ink-500">{intro}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
            <CheckIcon
              className="mt-0.5 h-4 w-4 shrink-0 text-lavender-600"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
