import { SectionHeading } from "@/components/shared/SectionHeading";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";
import { COMPARISON_ROWS } from "@/lib/data/comparison";

interface ComparisonSectionProps {
  showCtas?: boolean;
  compact?: boolean;
}

/**
 * Comparador reutilizable: se usa completo en /comparador y también dentro
 * de la Home. `compact` limita las filas mostradas para la vista de Home
 * sin duplicar el componente de tabla.
 */
export function ComparisonSection({
  showCtas = true,
  compact = false,
}: ComparisonSectionProps) {
  const rows = compact ? COMPARISON_ROWS.slice(0, 6) : COMPARISON_ROWS;

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading
        eyebrow="Comparador"
        title="Compara nuestras recomendaciones y encuentra el mejor punto de partida para ti."
        subtitle="Cada formación fue creada con un propósito diferente. Antes de tomar una decisión, compara sus características y descubre cuál se adapta mejor a tus objetivos y al momento en el que te encuentras hoy."
      />
      <div className="mt-12">
        <ComparisonTable rows={rows} showCtas={showCtas} />
      </div>
      <p className="mt-10 text-center text-lg font-medium text-ink-700 text-balance">
        No existe un producto mejor que otro. Existe el producto adecuado
        para el momento en el que te encuentras hoy.
      </p>
    </section>
  );
}
