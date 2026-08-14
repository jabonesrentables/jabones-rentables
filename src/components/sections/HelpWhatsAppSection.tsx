import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { CompassIcon } from "@/components/shared/icons";
import { IconBadge } from "@/components/shared/IconBadge";

export function HelpWhatsAppSection() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
      <IconBadge>
        <CompassIcon className="h-6 w-6" aria-hidden="true" />
      </IconBadge>
      <h2 className="mt-6 text-2xl text-ink-900">¿Necesitas ayuda para decidir?</h2>
      <p className="mt-4 text-ink-500 text-pretty">
        Si todavía tienes dudas sobre cuál formación se adapta mejor a tus
        objetivos, estaremos encantados de orientarte. Nuestro objetivo es
        ayudarte a encontrar el mejor punto de partida para ti, incluso si
        eso significa recomendarte otra alternativa.
      </p>
      <div className="mt-6 flex justify-center">
        <WhatsAppButton />
      </div>
    </section>
  );
}
