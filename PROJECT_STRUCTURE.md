# Estructura del proyecto

## Vista general

```
src/
  app/                    Rutas (una carpeta = una URL, convención de Next.js)
    page.tsx              Home (/)
    ebook/page.tsx         /ebook
    curso/page.tsx          /curso
    academia/page.tsx        /academia
    comparador/page.tsx        /comparador
    legal/
      privacidad/page.tsx
      terminos/page.tsx
      aviso-de-afiliacion/page.tsx
    layout.tsx            Layout raíz: fuentes, Header, Footer, botón de WhatsApp
    globals.css           Sistema de diseño (colores, tipografía, sombras)
    sitemap.ts            Genera /sitemap.xml automáticamente
    robots.ts             Genera /robots.txt automáticamente
    icon.tsx               Favicon generado (marca "JR")
    opengraph-image.tsx    Imagen que aparece al compartir el sitio en redes

  components/
    layout/                Header, Footer, Logo — aparecen en todas las páginas
    sections/               Bloques de página reutilizables (Hero, FAQ, CTA, comparador…)
    cards/                  ProductCard (tarjetas de Ebook/Curso/Academia)
    comparison/             ComparisonTable (tabla → tarjetas en móvil)
    faq/                    FaqAccordion (acordeón accesible)
    buttons/                Button (único componente de botón de todo el sitio)
    shared/                 Badge, SectionHeading, WhatsAppButton, íconos, EditorialImage
    templates/              ProductPageTemplate y LegalPageTemplate — arman una página completa

  lib/
    config/site.ts          Enlaces de Hotmart, WhatsApp, dominio, redes (ver CONFIGURATION_GUIDE.md)
    data/products.ts        Todo el contenido de Ebook, Curso y Academia
    data/comparison.ts      Filas de la tabla comparativa
    data/home.ts             Contenido específico de la Home

  types/
    product.ts              Formas de datos (TypeScript) para productos, FAQ, imágenes

public/                     Archivos estáticos servidos tal cual (ninguno crítico por ahora)
```

## Por qué está organizado así

- **Contenido separado del diseño**: `src/lib/data/*.ts` contiene todos los
  textos. Los componentes en `src/components/` solo saben cómo *mostrar*
  ese contenido, nunca lo escriben directamente. Esto significa que
  cambiar una palabra en la página del Curso nunca requiere tocar código
  de React.
- **Un componente, un propósito**: cada archivo en `components/` hace una
  sola cosa (el botón, el acordeón, la tarjeta). Se combinan como piezas
  de Lego en las páginas de `app/`.
- **Las tres páginas de producto comparten una plantilla**: `/ebook`,
  `/curso` y `/academia` tienen exactamente la misma estructura (hero,
  evaluación, "¿es para ti?", qué incluye, FAQ, CTA final). En vez de
  repetir ese código tres veces, existe un solo
  `ProductPageTemplate.tsx` que recibe el contenido de cada producto y
  arma la página. Si mañana cambia el orden de las secciones, se cambia
  una vez y se aplica a las tres páginas.

## Cómo agregar una página nueva

1. Crea una carpeta dentro de `src/app/` con el nombre de la URL (por
   ejemplo, `src/app/blog/` para `/blog`).
2. Dentro, crea un archivo `page.tsx` que exporte un componente por
   defecto y, si quieres que aparezca bien en buscadores y redes
   sociales, un `export const metadata = { title: "...", description: "..." }`.
3. Si la página es parecida a las páginas legales existentes, puedes
   reutilizar `LegalPageTemplate` (ver `src/app/legal/privacidad/page.tsx`
   como ejemplo).
4. Agrega la nueva ruta a `src/app/sitemap.ts` para que los buscadores la
   indexen, y a la navegación en `src/components/layout/Header.tsx` y/o
   `Footer.tsx` si debe ser visible en el menú.

## Cómo agregar un producto nuevo (ej. un segundo curso)

1. Agrega el nuevo slug al tipo `ProductSlug` en `src/types/product.ts`.
2. Agrega el enlace de checkout correspondiente en
   `src/lib/config/site.ts` (`CHECKOUT_LINKS`).
3. Agrega el contenido completo del producto en
   `src/lib/data/products.ts`, siguiendo la misma forma que `ebook`,
   `curso` o `academia`.
4. Crea la carpeta de ruta `src/app/<nuevo-slug>/page.tsx` — puede ser
   prácticamente idéntica a `src/app/ebook/page.tsx`, cambiando solo qué
   producto importa.
5. Agrega el producto a `PRODUCT_LIST` (mismo archivo de datos) para que
   aparezca automáticamente en el selector de la Home y en el comparador.
6. Agrega sus filas correspondientes en `src/lib/data/comparison.ts` si
   quieres que aparezca en la tabla comparativa.

Ningún componente visual necesita cambios — todos leen de estos datos.

## Cómo mantener la coherencia visual

- Los colores, tipografía, radios de borde y sombras están centralizados
  en `src/app/globals.css` dentro del bloque `@theme`. No definas colores
  sueltos dentro de un componente; usa las clases ya definidas
  (`bg-lavender-600`, `text-ink-500`, `shadow-soft`, etc.).
- El único componente de botón es `Button` (`src/components/buttons/Button.tsx`).
  No crees un `<button>` o `<a>` con estilos propios en una página nueva —
  reutiliza `Button` con la variante (`primary`, `secondary`, `ghost`) que
  corresponda.
- Las fotografías (o sus marcadores) siempre pasan por `EditorialImage`
  para mantener el mismo radio de esquina y la misma sombra en todo el
  sitio.
