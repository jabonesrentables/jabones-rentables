# Informe de calidad

## Arquitectura

**Stack**: Next.js 16.3.0 (App Router, Turbopack), React 19.2.8,
TypeScript, Tailwind CSS v4. Sin base de datos ni autenticación —
contenido estático generado en build time, checkout externo en Hotmart.

**Decisiones de arquitectura**:

- **Contenido separado de presentación**: todo el texto vive en
  `src/lib/data/*.ts`, tipado con TypeScript (`src/types/product.ts`).
  Los componentes solo renderizan; nunca contienen texto de marca
  hardcodeado. Esto permite editar copy sin tocar componentes y añadir
  productos nuevos sin duplicar UI (ver `PROJECT_STRUCTURE.md`).
- **Configuración centralizada**: enlaces de Hotmart, WhatsApp y datos de
  marca viven en un único archivo (`src/lib/config/site.ts`), nunca
  escritos directamente en un componente. Cambiar un enlace de checkout
  es una edición de una línea.
- **Plantilla compartida para páginas de producto**: `/ebook`, `/curso` y
  `/academia` usan el mismo `ProductPageTemplate`, evitando triplicar la
  estructura de página. Cada archivo de ruta (`app/ebook/page.tsx`, etc.)
  solo importa el producto correspondiente y define su metadata.
- **Todos los componentes visuales son reutilizables por diseño**: Hero,
  FAQ, comparador, CTA, tarjetas de producto y bloques narrativos
  (evaluación, "¿es para ti?", "qué incluye") se construyeron como
  piezas independientes desde el día uno, tal como pedía el brief, para
  que agregar un cuarto producto en el futuro no requiera nuevos
  componentes.

## Rendimiento

**Implementado**:
- Generación estática (SSG) de las 14 rutas del sitio — verificado con
  `npm run build` (todas las páginas se prerenderizan como contenido
  estático `○`).
- Turbopack como bundler (por defecto en Next.js 16), tanto en desarrollo
  como en build de producción.
- Fuentes cargadas con `next/font/google` (Fraunces + Inter), que las
  auto-hospeda y elimina el salto de layout por carga de fuente (sin
  petición externa a Google Fonts en tiempo de ejecución).
- CSS generado por Tailwind v4 con purga automática de clases no usadas.
- Cero dependencias de JavaScript de terceros más allá de
  `next`/`react`/`react-dom` — sin librerías de iconos, animación ni UI
  externas, tal como pedía el brief ("mantener el proyecto lo más
  liviano posible").
- Favicon e imagen de Open Graph generados por código (`next/og`) en vez
  de archivos de imagen — cero peso adicional, cero petición de red.

- Las 7 fotografías de marca están integradas con `next/image` a través
  del componente `EditorialImage`, con redimensionado automático, `lazy
  loading` nativo (excepto la imagen del hero de cada página, marcada
  `priority`) y reencodado a formato moderno servido por el optimizador de
  imágenes de Next.js — sin trabajo manual de conversión.

**Pendiente**:
- Los archivos fuente son PNG de ~2MB cada uno (ver `IMAGES_GUIDE.md`).
  Next.js los optimiza al servirlos, pero convertirlos a WebP en origen
  reduciría aún más el peso del repositorio.

## SEO

**Implementado**:
- `title` y `description` únicos por página (Home, Ebook, Curso,
  Academia, Comparador, páginas legales) usando la API de metadata de
  Next.js.
- Open Graph y Twitter Card configurados a nivel global
  (`src/app/layout.tsx`) y sobrescritos por página cuando corresponde.
- `sitemap.xml` (`src/app/sitemap.ts`) y `robots.txt`
  (`src/app/robots.ts`) generados automáticamente — no hay que
  mantenerlos a mano.
- URLs limpias y descriptivas (`/ebook`, `/curso`, `/academia`,
  `/comparador`, `/legal/...`), sin parámetros.
- Un único `<h1>` por página, jerarquía de encabezados `h2`/`h3`
  consistente en todas las secciones.

**Recomendaciones futuras** (fuera del alcance de esta entrega):
- Conectar Google Search Console una vez publicado el dominio definitivo.
- Generar imágenes de Open Graph específicas por página de producto (hoy
  comparten una sola imagen genérica de marca).
- Si se agrega contenido tipo blog, considerar datos estructurados
  (Schema.org `Article`/`Product`) para resultados enriquecidos.

## Accesibilidad

**Implementado**:
- Enlace "Saltar al contenido principal" al inicio de cada página para
  navegación por teclado.
- Estados de foco visibles (`:focus-visible`) en todo elemento
  interactivo, con el color de marca.
- Menú móvil con `aria-expanded`, `aria-controls` y `aria-label`
  dinámico.
- Navegación principal con `aria-current="page"` en el enlace activo.
- Acordeón de preguntas frecuentes construido con `<details>/<summary>`
  nativos — funciona con teclado y lectores de pantalla sin JavaScript
  adicional, y el atributo `name` compartido asegura que solo una
  pregunta permanezca abierta a la vez (tal como pedía el brief).
- Tabla comparativa con `<caption>`, `scope="col"`/`scope="row"` y texto
  para lectores de pantalla (`sr-only`) en los íconos de check/equis.
- Todo texto alternativo de imagen es descriptivo y específico a la
  sección (ver `image.alt` en `products.ts`/`home.ts`), no genérico.
- Contraste de color verificado en los pares principales (botón primario
  lavanda `#6D4E96` sobre blanco: ratio ≈ 6.6:1, supera holgadamente el
  mínimo AA de 4.5:1 para texto normal).

**Pendiente/recomendado**:
- Una vez que existan fotos reales, verificar contraste de cualquier
  texto superpuesto a imágenes.
- Ejecutar una auditoría con lector de pantalla real (NVDA/VoiceOver)
  antes del lanzamiento definitivo, además de esta revisión estructural.

## Responsive

- Diseño mobile-first: todos los componentes se construyeron partiendo
  del layout móvil y expandiéndose con `md:`/`lg:` de Tailwind.
- La tabla comparativa se transforma automáticamente en tarjetas
  apiladas por debajo de `md`, sin scroll horizontal — verificado en el
  componente `ComparisonTable`.
- Menú de navegación colapsa a hamburguesa por debajo de `md`.
- Botón flotante de WhatsApp con tamaño táctil de 56×56px (cumple el
  mínimo recomendado de 44×44px para objetivos táctiles).

## Verificación técnica realizada

- `npm run build`: compila sin errores, TypeScript en modo estricto
  pasa sin advertencias, las 14 rutas se generan como contenido
  estático.
- `npm run lint`: sin errores ni advertencias.
- Revisión manual de los tres flujos de checkout (Ebook, Curso,
  Academia) confirmando que cada botón final apunta al enlace de
  Hotmart correcto configurado en `site.ts`.

## Recomendaciones técnicas futuras (fuera del alcance actual)

- Integrar Google Analytics / Meta Pixel cuando se decida medir tráfico
  (la arquitectura ya está preparada: bastaría con agregar el script en
  `layout.tsx` sin tocar el resto del sitio).
- Sustituir los marcadores de imagen por fotografía real siguiendo
  `IMAGES_GUIDE.md`.
- Considerar un CMS headless (p. ej. Sanity o Contentful) solo si el
  volumen de contenido crece más allá de tres productos y la edición vía
  archivo TypeScript deja de ser cómoda para quien administra el sitio.
