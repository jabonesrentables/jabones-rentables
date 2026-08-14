import type { ProductContent } from "@/types/product";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { Button } from "@/components/buttons/Button";
import { ArrowRightIcon } from "@/components/shared/icons";

export function ProductCard({ product }: { product: ProductContent }) {
  return (
    <article className="interactive-lift group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink-100 bg-white shadow-softer hover:-translate-y-1 hover:shadow-lifted hover:border-lavender-200">
      <EditorialImage
        image={product.homeCard.image}
        aspect="landscape"
        sizes="(min-width: 768px) 33vw, 100vw"
        flush
        zoomOnGroupHover
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-medium uppercase tracking-wide text-lavender-600">
          {product.name}
        </p>
        <h3 className="mt-1 font-display text-2xl text-ink-900">
          {product.tagline}
        </h3>
        <p className="mt-3 flex-1 text-sm text-ink-500">
          {product.homeCard.description}
        </p>
        <Button
          href={`/${product.slug}`}
          variant="secondary"
          className="mt-6"
          icon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
        >
          {product.homeCard.buttonLabel}
        </Button>
      </div>
    </article>
  );
}
