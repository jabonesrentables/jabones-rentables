import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ProductSelectorSection } from "@/components/sections/ProductSelectorSection";
import { CommitmentSection } from "@/components/sections/CommitmentSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { HelpWhatsAppSection } from "@/components/sections/HelpWhatsAppSection";
import { FinalCtaBlock } from "@/components/sections/FinalCtaBlock";
import { Button } from "@/components/buttons/Button";
import { HOME_HERO_IMAGE } from "@/lib/data/home";

export const metadata: Metadata = {
  title: "Encuentra la formación adecuada para ti",
  description:
    "Centro de recomendación de formaciones sobre jabonería artesanal: ebook, curso y academia. Te ayudamos a encontrar el punto de partida adecuado para tu nivel y tus objetivos.",
};

export default function HomePage() {
  return (
    <>
      <Hero
        title="Encuentra la formación adecuada para comenzar tu camino en la jabonería artesanal."
        subtitle="Desde un ebook con 50 recetas de línea natural hasta una academia orientada al emprendimiento, te ayudamos a encontrar el recurso que mejor se adapte a tus objetivos."
        ctaLabel="Encontrar mi punto de partida"
        ctaHref="/comparador"
        image={HOME_HERO_IMAGE}
      />

      <ProductSelectorSection />

      <CommitmentSection />

      <ComparisonSection compact />
      <div className="mx-auto -mt-8 max-w-6xl px-6 pb-16 text-center">
        <Button href="/comparador" variant="secondary">
          Ver el comparador completo
        </Button>
      </div>

      <HelpWhatsAppSection />

      <FinalCtaBlock
        text="Explora nuestras recomendaciones y descubre cuál puede ser el mejor punto de partida para ti."
        buttonLabel="Encontrar mi punto de partida"
        buttonHref="/comparador"
      />
    </>
  );
}
