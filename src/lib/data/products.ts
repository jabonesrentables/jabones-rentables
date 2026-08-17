import type { ProductContent, ProductSlug } from "@/types/product";

export const PRODUCTS: Record<ProductSlug, ProductContent> = {
  ebook: {
    slug: "ebook",
    name: "Ebook",
    fullName:
      "50 recetas de jabones artesanales de línea natural",
    tagline: "Quiero explorar",
    homeCard: {
      description:
        "Ideal para quienes desean descubrir el mundo de la jabonería artesanal a través de 50 recetas de línea natural, aprendiendo sobre ingredientes naturales y cuidado de la piel.",
      buttonLabel: "Conocer el Ebook",
      image: {
        src: "/images/products/ebook-card.webp",
        alt: "Ingredientes y herramientas de jabonería natural — aceite esencial, flores de lavanda secas, glicerina y utensilios de madera — sobre una mesa iluminada por luz de mañana",
        reason:
          "Sección: selector de la Home y comparador. De las 30 fotos disponibles, esta es la única sin persona centrada puramente en ingredientes: representa el contenido real del ebook (ingredientes naturales, aromaterapia) sin repetir la escena de lectura del hero.",
      },
    },
    hero: {
      title:
        "50 recetas de jabones artesanales de línea natural para aprender, experimentar y descubrir nuevas posibilidades.",
      subtitle:
        "Un ebook pensado para quienes desean iniciarse en la jabonería artesanal a través de recetas enfocadas en ingredientes naturales, cuidado de la piel y técnicas que podrán realizar a su propio ritmo.",
      ctaLabel: "Quiero conocer el Ebook",
      image: {
        src: "/images/hero/ebook-hero.webp",
        alt: "Mujer leyendo un libro de recetas de jabonería artesanal, tomando notas mientras sostiene un frasco de aceite esencial",
        reason:
          "Sección: Hero de la página del Ebook. Elegida porque es la única fotografía de la sesión que muestra literalmente el gesto de 'aprender leyendo a tu propio ritmo' — un recetario abierto, notas a mano, aceite esencial — en vez de una portada publicitaria.",
      },
    },
    evaluation:
      "Después de analizar su contenido y estructura, concluimos que este ebook es una excelente opción para quienes desean comenzar a conocer el mundo de la jabonería artesanal mediante una amplia colección de recetas enfocadas en ingredientes naturales y cuidado de la piel.",
    whyRecommend:
      "En Jabones Rentables creemos que aprender una nueva habilidad comienza despertando la curiosidad. Este ebook reúne una amplia colección de recetas y contenidos que permiten explorar distintas posibilidades dentro de la jabonería artesanal, comprendiendo mejor los ingredientes, sus beneficios y diferentes combinaciones. Por eso lo consideramos un excelente recurso para quienes desean comenzar aprendiendo a su propio ritmo.",
    isForYou: [
      "Quieres descubrir el mundo de la jabonería artesanal.",
      "Te interesa aprender sobre ingredientes naturales.",
      "Buscas recetas para elaborar jabones orientados al cuidado de la piel.",
      "Prefieres aprender leyendo y avanzar a tu propio ritmo.",
      "Quieres comenzar sin experiencia previa.",
    ],
    whatYouWillFind: [
      "Más de 200 páginas de contenido.",
      "50 recetas de jabones artesanales de línea natural.",
      "Información sobre ingredientes naturales.",
      "Aceites esenciales.",
      "Aromaterapia.",
      "Aditivos naturales.",
      "Cuidado de la piel.",
      "Presentación y comercialización.",
      "Ideas para personalizar tus jabones.",
    ],
    whatWeValueMost:
      "Lo que más valoramos de este ebook es que combina una amplia colección de recetas con información que ayuda a comprender mejor los ingredientes, sus propiedades y el cuidado de la piel. No se limita únicamente a mostrar recetas, sino que también entrega conocimientos que permiten entender el porqué de cada elaboración.",
    additionalResources: {
      title: "Bonos de regalo incluidos",
      intro:
        "Al adquirir el Ebook, recibes además estos 6 ebooks de regalo para seguir ampliando tu conocimiento en distintas áreas de la jabonería y el cuidado personal.",
      items: [
        "E-book para elaborar bombas de baño y sales + recetas.",
        "E-book para hacer aceites de masaje corporales y faciales + recetas.",
        "E-book para elaborar bálsamos y cacaos (lip balm) + recetas.",
        "E-book de aromaterapia y aceites esenciales + recetas.",
        "E-book de cómo hacer perfumes + recetas.",
        "E-book de cómo cuidar la piel corporal y facial + recetas.",
      ],
    },
    faq: [
      {
        question: "¿Necesito experiencia previa?",
        answer:
          "No. El ebook fue pensado para personas que están dando sus primeros pasos en la jabonería artesanal.",
      },
      {
        question: "¿Cómo recibiré el ebook?",
        answer:
          "Después de completar la compra recibirás acceso mediante Hotmart para poder descargarlo y consultarlo cuando desees.",
      },
      {
        question: "¿Puedo leerlo desde mi celular?",
        answer: "Sí. Podrás acceder al ebook desde celular, tablet o computador.",
      },
      {
        question: "¿Tiene garantía?",
        answer:
          "Sí. Tu compra está respaldada por la garantía oficial de Hotmart durante los primeros 7 días. Si consideras que el ebook no se adapta a lo que buscabas, podrás solicitar la devolución de tu dinero de acuerdo con las políticas vigentes de la plataforma.",
      },
    ],
    finalCta: {
      text: "Si deseas comenzar descubriendo el mundo de la jabonería artesanal mediante recetas de línea natural y aprender a tu propio ritmo, este ebook puede ser un excelente punto de partida.",
      buttonLabel: "Acceder al Ebook",
    },
  },

  curso: {
    slug: "curso",
    name: "Curso",
    fullName: "Tus Primeros Jabones de Glicerina",
    tagline: "Quiero empezar",
    homeCard: {
      description:
        "Ideal para quienes desean aprender a elaborar sus primeros jabones mediante una formación en video que les permita avanzar paso a paso y ganar confianza.",
      buttonLabel: "Conocer el Curso",
      image: {
        src: "/images/products/curso-card.webp",
        alt: "Mujer vertiendo base de glicerina líquida en un molde de silicona, con jabones terminados de fondo",
        reason:
          "Sección: selector de la Home. Objetivo: mostrar acción y aprendizaje práctico frente al ebook (más contemplativo) y la academia (más ambiciosa). Se eligió un momento distinto al del hero (vertiendo, no cortando) para evitar repetir el mismo encuadre entre tarjeta y hero del mismo producto.",
      },
    },
    hero: {
      title:
        "Aprende a elaborar tus primeros jabones de glicerina con una formación en video pensada para quienes comienzan desde cero.",
      subtitle:
        "Un curso diseñado para acompañarte paso a paso, ayudándote a convertir la duda en confianza mientras aprendes las técnicas fundamentales de la jabonería artesanal.",
      ctaLabel: "Comenzar con el Curso",
      image: {
        src: "/images/hero/curso-hero.webp",
        alt: "Mujer colocando un bloque de jabón de glicerina recién fundido sobre una tabla de madera, lista para cortar sus primeras barras",
        reason:
          "Sección: Hero de la página del Curso. Elegida porque captura el instante exacto de 'tus primeros jabones' — el bloque aún sin cortar, sin color añadido — transmitiendo 'puedo hacerlo, alguien me va a guiar' sin necesitar texto adicional.",
      },
    },
    evaluation:
      "Después de analizar su contenido, estructura y recursos adicionales, concluimos que Tus Primeros Jabones de Glicerina es una excelente opción para quienes desean comenzar desde cero y aprender mediante clases en video que explican cada proceso paso a paso.",
    whyRecommend:
      "En Jabones Rentables creemos que aprender una nueva habilidad resulta mucho más sencillo cuando alguien te guía durante el proceso. Este curso fue diseñado precisamente con ese objetivo: acompañar a personas sin experiencia para que puedan desarrollar confianza mientras elaboran sus primeros jabones. Por eso lo recomendamos como una excelente alternativa para quienes prefieren aprender viendo cada técnica en acción.",
    isForYou: [
      "Nunca has elaborado un jabón artesanal.",
      "Prefieres aprender mediante clases en video.",
      "Quieres avanzar paso a paso.",
      "Buscas desarrollar confianza antes de realizar proyectos más complejos.",
      "Deseas aprender desde cero.",
    ],
    whatYouWillFind: [
      "Formación completamente en video.",
      "Acceso desde Hotmart.",
      "Progreso por módulos.",
      "Clases paso a paso.",
      "Técnicas fundamentales de jabonería en glicerina.",
      "Tutor virtual (CreatiBot) disponible para responder preguntas sobre el contenido del curso.",
      "Lista de proveedores.",
      "Lista de productos recomendados.",
      "Ideas de empaques.",
      "Receta adicional en PDF.",
      "Bonos incluidos.",
    ],
    whatWeValueMost:
      "Lo que más valoramos de este curso es que acompaña a personas sin experiencia desde sus primeros pasos, ayudándolas a convertir la duda en confianza mediante explicaciones claras, clases en video y recursos complementarios que facilitan el aprendizaje.",
    additionalResources: {
      intro:
        "Además de la formación principal, el curso incluye una serie de recursos pensados para acompañar tu proceso de aprendizaje.",
      items: [
        "Tutor virtual CreatiBot.",
        "Lista de proveedores actualizada.",
        "Lista de productos recomendados.",
        "Ideas de empaques.",
        "Receta adicional en PDF.",
        "Bonos incluidos.",
      ],
    },
    faq: [
      {
        question: "¿Necesito experiencia previa?",
        answer: "No. El curso fue diseñado especialmente para personas que están comenzando.",
      },
      {
        question: "¿Cómo accederé al curso?",
        answer:
          "Después de completar la compra recibirás acceso mediante Hotmart y podrás comenzar inmediatamente.",
      },
      {
        question: "¿Podré verlo desde mi celular?",
        answer:
          "Sí. Podrás acceder al curso desde celular, tablet o computador utilizando la aplicación gratuita de Hotmart.",
      },
      {
        question: "¿Tendré acompañamiento?",
        answer:
          "Sí. El curso incluye acceso a CreatiBot, un tutor virtual diseñado para responder preguntas relacionadas con el contenido del curso utilizando la información disponible dentro de la formación.",
      },
      {
        question: "¿Tiene garantía?",
        answer:
          "Sí. Tu compra está respaldada por la garantía oficial de Hotmart durante los primeros 7 días. Si después de revisar el contenido consideras que el curso no es para ti, podrás solicitar la devolución de tu dinero de acuerdo con las políticas vigentes de Hotmart.",
      },
    ],
    finalCta: {
      text: "Si deseas aprender jabonería artesanal mediante una formación en video que te acompañe desde tus primeros pasos y te ayude a convertir la duda en confianza, este curso puede ser un excelente punto de partida.",
      buttonLabel: "Acceder al Curso",
    },
    designNote:
      "La sensación debe ser 'puedo hacerlo, alguien me va a guiar, no necesito experiencia previa'. Las imágenes deben reforzar el proceso de aprendizaje paso a paso.",
  },

  academia: {
    slug: "academia",
    name: "Academia",
    fullName: "Academia Burbujas Creativas",
    tagline: "Quiero crecer",
    homeCard: {
      description:
        "Ideal para quienes desean desarrollar una habilidad creativa y explorar la posibilidad de convertirla en un proyecto o emprendimiento.",
      buttonLabel: "Conocer la Academia",
      image: {
        src: "/images/products/academia-card.webp",
        alt: "Mujer envolviendo una barra de jabón artesanal con papel kraft, con más jabones ya empaquetados sobre la mesa",
        reason:
          "Sección: selector de la Home. Objetivo: comunicar el paso adicional que solo ofrece la Academia — presentación y comercialización — sin símbolos de lujo o dinero. Distinta a la del hero (planificación) para narrar dos momentos del mismo camino emprendedor.",
      },
    },
    hero: {
      title:
        "La Academia Burbujas Creativas fue diseñada para quienes desean convertir la jabonería en un emprendimiento.",
      subtitle:
        "Una formación integral que combina aprendizaje técnico, acompañamiento y herramientas orientadas al crecimiento personal y al emprendimiento.",
      ctaLabel: "Acceder a la Academia",
      image: {
        src: "/images/hero/academia-hero.webp",
        alt: "Mujer escribiendo en un cuaderno junto a una taza de té, con jabones artesanales terminados y una estantería de libros de fondo",
        reason:
          "Sección: Hero de la página de la Academia. Elegida frente a las demás opciones porque muestra el costado que diferencia a la Academia — planificación, mentalidad emprendedora — y no solo la elaboración técnica, ya representada en el Curso. Evita cualquier estética de lujo excesivo.",
      },
    },
    evaluation:
      "Después de analizar su contenido, estructura y recursos adicionales, concluimos que la Academia Burbujas Creativas es una de las opciones más completas que hemos encontrado para quienes desean desarrollar habilidades en jabonería artesanal y explorar la posibilidad de construir un emprendimiento desde casa.",
    whyRecommend:
      "En Jabones Rentables creemos que una habilidad puede abrir puertas que hoy quizás aún no imaginas. Por eso, antes de recomendar una formación, analizamos no solo el contenido que ofrece, sino también el tipo de experiencia que entrega a sus estudiantes. La Academia Burbujas Creativas reúne formación técnica, estrategias de venta, comunidad, asesorías grupales y una visión orientada al crecimiento personal y al emprendimiento, convirtiéndose en una excelente opción para quienes desean comprometerse con su aprendizaje y desarrollar una habilidad con potencial para convertirse en un proyecto o emprendimiento.",
    isForYou: [
      "Deseas comenzar desde cero.",
      "Quieres desarrollar una habilidad de forma progresiva.",
      "Buscas una formación completa.",
      "Te interesa aprender a tu propio ritmo.",
      "Quieres explorar la posibilidad de construir un proyecto o emprendimiento.",
      "Valoras el acompañamiento y la comunidad durante el aprendizaje.",
    ],
    whatYouWillFind: [
      "Formación completa en jabonería artesanal.",
      "Amplia variedad de jabones artesanales.",
      "Línea decorativa.",
      "Línea natural.",
      "Mentalidad emprendedora.",
      "Estrategias de costos y ventas.",
      "Redes sociales.",
      "Certificado.",
      "Grupo privado.",
      "Asesorías grupales.",
      "Bonos adicionales.",
      "Recursos complementarios.",
    ],
    whatWeValueMost:
      "Lo que más valoramos de esta Academia es que acompaña a sus estudiantes desde sus primeros pasos hasta el desarrollo de una habilidad con potencial para convertirse en un proyecto personal o un emprendimiento. Combina aprendizaje desde cero, acompañamiento y herramientas orientadas al emprendimiento dentro de una sola experiencia de formación.",
    additionalResources: {
      intro:
        "Además de la formación principal, la Academia incluye una serie de recursos y beneficios diseñados para enriquecer la experiencia de aprendizaje y acompañar a sus estudiantes durante todo su proceso.",
      items: [
        "Dos asesorías grupales en vivo cada mes.",
        "Grupo privado de Telegram.",
        "Lista de proveedores actualizada.",
        "Certificado de finalización.",
        "Bonos y recursos complementarios.",
        "Formación sobre glicerina casera.",
        "Formación para elaborar moldes de silicona.",
      ],
    },
    faq: [
      {
        question: "¿Necesito experiencia previa?",
        answer:
          "No. La Academia fue diseñada para acompañar a sus estudiantes desde sus primeros pasos y ayudarles a desarrollar sus habilidades progresivamente.",
      },
      {
        question: "¿La Academia está enfocada en el emprendimiento?",
        answer:
          "Sí. La formación está especialmente pensada para personas que desean desarrollar una habilidad creativa y explorar su potencial como proyecto personal o emprendimiento desde casa.",
      },
      {
        question: "¿Tendré acceso de por vida?",
        answer:
          "Sí. Tendrás acceso de por vida a la Academia para revisar el contenido siempre que lo necesites y avanzar a tu propio ritmo.",
      },
      {
        question: "¿Qué incluye además de la formación principal?",
        answer:
          "La Academia incluye grupo privado de Telegram, dos asesorías grupales en vivo cada mes, certificado de finalización, bonos y recursos complementarios, además de contenidos especiales sobre glicerina casera y elaboración de moldes de silicona.",
      },
      {
        question: "¿Recibiré acompañamiento durante mi proceso?",
        answer:
          "Sí. Uno de los principales diferenciadores de la Academia es que combina formación, comunidad y acompañamiento mediante asesorías grupales en vivo y un grupo privado de estudiantes.",
      },
      {
        question: "¿Podré acceder desde mi celular?",
        answer: "Sí. Podrás acceder desde celular, tablet o computador.",
      },
      {
        question: "¿Tiene garantía?",
        answer:
          "Sí. Tu compra está respaldada por la garantía oficial de Hotmart durante los primeros 7 días. Si después de revisar el contenido consideras que la formación no se adapta a tus necesidades, podrás solicitar la devolución de tu dinero de acuerdo con las políticas vigentes de Hotmart.",
      },
    ],
    finalCta: {
      text: "Si deseas desarrollar una habilidad creativa, profundizar tus conocimientos y explorar la posibilidad de construir un proyecto o emprendimiento desde casa, la Academia Burbujas Creativas puede ser el lugar ideal para comenzar. Comienza a tu propio ritmo y descubre todo lo que puedes llegar a construir cuando decides tomarte una habilidad en serio.",
      buttonLabel: "Acceder a la Academia",
    },
    designNote:
      "Debe sentirse como la formación más completa del ecosistema sin transmitir que es 'la mejor' solo por ser la más cara. Diseño más amplio y con más aire visual que las otras páginas, manteniendo la misma identidad. El visitante debe pensar 'esta formación fue diseñada para quienes desean comprometerse seriamente con su aprendizaje', no 'es la más cara, por eso debe ser mejor'.",
  },
};

export const PRODUCT_LIST: ProductContent[] = [
  PRODUCTS.ebook,
  PRODUCTS.curso,
  PRODUCTS.academia,
];
