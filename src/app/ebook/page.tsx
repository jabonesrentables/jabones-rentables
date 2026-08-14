import type { Metadata } from "next";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";
import { PRODUCTS } from "@/lib/data/products";

const product = PRODUCTS.ebook;

export const metadata: Metadata = {
  title: product.name,
  description: product.hero.subtitle,
  openGraph: {
    title: product.hero.title,
    description: product.hero.subtitle,
  },
};

export default function EbookPage() {
  return <ProductPageTemplate product={product} />;
}
