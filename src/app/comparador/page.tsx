import type { Metadata } from "next";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/cards/ProductCard";
import { PRODUCT_LIST } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Comparador de formaciones",
  description:
    "Compara el Ebook, el Curso y la Academia de Jabones Rentables y descubre cuál se adapta mejor a tus objetivos y a tu momento de aprendizaje.",
};

export default function ComparadorPage() {
  return (
    <>
      <ComparisonSection />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Nuestra recomendación" title="Elige según tu momento actual" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRODUCT_LIST.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
