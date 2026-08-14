import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";
import { PRODUCTS } from "@/lib/data/products";

const product = PRODUCTS.academia;

export const metadata: Metadata = {
  title: product.name,
  description: product.hero.subtitle,
  openGraph: {
    title: product.hero.title,
    description: product.hero.subtitle,
  },
};

export default function AcademiaPage() {
  return <ProductPageTemplate product={product} />;
}
