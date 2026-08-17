import type { ProductContent } from "@/types/product";
import { Hero } from "@/components/sections/Hero";
import { EvaluationBlock } from "@/components/sections/EvaluationBlock";
import { IsForYouBlock } from "@/components/sections/IsForYouBlock";
import { WhatYouWillFindBlock } from "@/components/sections/WhatYouWillFindBlock";
import { WhatWeValueBlock } from "@/components/sections/WhatWeValueBlock";
import { AdditionalResourcesBlock } from "@/components/sections/AdditionalResourcesBlock";
import { ProductFaqSection } from "@/components/sections/ProductFaqSection";
import { FinalCtaBlock } from "@/components/sections/FinalCtaBlock";
import { HelpWhatsAppSection } from "@/components/sections/HelpWhatsAppSection";
import { CHECKOUT_LINKS } from "@/lib/config/site";

/**
 * Plantilla compartida por /ebook, /curso y /academia. Las tres páginas
 * comparten exactamente la misma estructura narrativa (Bloques 5, 6 y 7 del
 * brief de marca) — solo cambia el contenido, nunca el orden ni el
 * propósito de cada sección.
 */
export function ProductPageTemplate({ product }: { product: ProductContent }) {
  return (
    <>
      <Hero
        eyebrow={product.name}
        title={product.hero.title}
        subtitle={product.hero.subtitle}
        ctaLabel={product.hero.ctaLabel}
        ctaHref="#evaluacion"
        image={product.hero.image}
      />

      <EvaluationBlock evaluation={product.evaluation} whyRecommend={product.whyRecommend} />

      <IsForYouBlock productName={product.name} items={product.isForYou} />

      <WhatYouWillFindBlock
        title={`¿Qué encontrarás dentro ${
          product.slug === "academia" ? "de la Academia" : `del ${product.name}`
        }?`}
        items={product.whatYouWillFind}
      />

      <WhatWeValueBlock text={product.whatWeValueMost} />

      {product.additionalResources && (
        <AdditionalResourcesBlock
          title={product.additionalResources.title}
          intro={product.additionalResources.intro}
          items={product.additionalResources.items}
        />
      )}

      <ProductFaqSection items={product.faq} groupName={`faq-${product.slug}`} />

      <FinalCtaBlock
        text={product.finalCta.text}
        buttonLabel={product.finalCta.buttonLabel}
        buttonHref={CHECKOUT_LINKS[product.slug]}
        external
        showCheckoutTrust
      />

      <HelpWhatsAppSection />
    </>
  );
}
