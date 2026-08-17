export type ProductSlug = "ebook" | "curso" | "academia";

export interface ImageSpec {
  /** Ruta del archivo dentro de /public */
  src: string;
  /** Texto alternativo descriptivo, obligatorio por accesibilidad */
  alt: string;
  /** Por qué se eligió esta imagen y qué emoción debe transmitir (ver IMAGES_GUIDE.md) */
  reason: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductContent {
  slug: ProductSlug;
  /** Nombre corto: "Ebook", "Curso", "Academia" */
  name: string;
  /** Nombre completo del producto tal como lo conoce el estudiante */
  fullName: string;
  /** "Quiero explorar" / "Quiero empezar" / "Quiero crecer" */
  tagline: string;
  homeCard: {
    description: string;
    buttonLabel: string;
    image: ImageSpec;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    image: ImageSpec;
  };
  evaluation: string;
  whyRecommend: string;
  isForYou: string[];
  whatYouWillFind: string[];
  whatWeValueMost: string;
  additionalResources?: {
    /** Título de la sección; por defecto "Recursos adicionales incluidos" */
    title?: string;
    intro: string;
    items: string[];
  };
  faq: FaqItem[];
  finalCta: {
    text: string;
    buttonLabel: string;
  };
  designNote?: string;
}
