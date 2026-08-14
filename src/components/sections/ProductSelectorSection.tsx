import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/cards/ProductCard";
import { PRODUCT_LIST } from "@/lib/data/products";

export function ProductSelectorSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading
        eyebrow="Tu punto de partida"
        title="¿No sabes por dónde empezar?"
        subtitle="Cada persona llega a la jabonería artesanal desde un lugar distinto. Estas tres formaciones fueron pensadas para etapas diferentes de aprendizaje."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PRODUCT_LIST.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
