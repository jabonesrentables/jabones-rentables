import { SectionHeading } from "@/components/shared/SectionHeading";

interface EvaluationBlockProps {
  evaluation: string;
  whyRecommend: string;
}

/**
 * "Nuestra evaluación" + "¿Por qué decidimos recomendar esto?" — el bloque
 * que diferencia a Jabones Rentables de una página de afiliados tradicional:
 * siempre explica el fundamento de la recomendación.
 */
export function EvaluationBlock({ evaluation, whyRecommend }: EvaluationBlockProps) {
  return (
    <section id="evaluacion" className="mx-auto max-w-3xl px-6 py-20 scroll-mt-24 md:py-28">
      <SectionHeading eyebrow="Nuestra evaluación" title="¿Por qué decidimos recomendarlo?" />
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-700 text-pretty">
        <p>{evaluation}</p>
        <p>{whyRecommend}</p>
      </div>
    </section>
  );
}
