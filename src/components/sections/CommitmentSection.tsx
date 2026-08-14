import { ShieldIcon } from "@/components/shared/icons";
import { IconBadge } from "@/components/shared/IconBadge";
import { TRUST_COPY } from "@/lib/config/site";

export function CommitmentSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <IconBadge>
          <ShieldIcon className="h-6 w-6" aria-hidden="true" />
        </IconBadge>
        <h2 className="mt-6 text-3xl text-ink-900">Nuestro compromiso</h2>
        <p className="mt-6 text-lg leading-relaxed text-ink-700 text-pretty">
          {TRUST_COPY.promise}
        </p>
        <p className="mt-4 text-ink-500 text-pretty">
          En Jabones Rentables creemos que una buena recomendación vale más
          que una venta. Por eso analizamos cuidadosamente cada formación
          antes de recomendarla, buscando siempre que se adapte a las
          necesidades y objetivos de quien la va a adquirir.
        </p>
      </div>
    </section>
  );
}
