# Jabones Rentables

Centro de recomendación de formaciones sobre jabonería artesanal. No es una
página de afiliados tradicional: analiza cada formación (Ebook, Curso,
Academia) y orienta a cada visitante hacia la que mejor se adapta a su
momento de aprendizaje.

Construido con **Next.js 16 (App Router) + React 19 + TypeScript +
Tailwind CSS v4**. Sin base de datos, sin autenticación: es un sitio de
contenido con checkout externo en Hotmart.

## Requisitos

- Node.js 20 o superior (el proyecto se construyó con Node 24 LTS).
- npm (incluido con Node.js).

## Cómo ejecutar el proyecto en tu computador

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila la versión de producción y valida TypeScript |
| `npm run start` | Sirve la build de producción ya compilada |
| `npm run lint` | Revisa el código con ESLint |

## Cómo modificar el contenido

Todo el texto de las tres formaciones vive en un solo archivo:

```
src/lib/data/products.ts
```

Ahí encontrarás, para cada producto (`ebook`, `curso`, `academia`): el
título del hero, la evaluación, el listado "¿es para ti?", qué incluye,
las preguntas frecuentes y el CTA final. Editar el texto ahí actualiza la
página automáticamente — no es necesario tocar ningún componente.

La tabla comparativa vive en `src/lib/data/comparison.ts`.

Los enlaces de Hotmart, el número de WhatsApp y los datos de marca viven en
`src/lib/config/site.ts` — ver [CONFIGURATION_GUIDE.md](./CONFIGURATION_GUIDE.md)
para el detalle paso a paso.

## Documentación del proyecto

- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — cómo está organizado el
  código, cómo agregar una página nueva o un producto nuevo.
- [`CONFIGURATION_GUIDE.md`](./CONFIGURATION_GUIDE.md) — cómo cambiar
  enlaces de Hotmart, WhatsApp, dominio y redes sociales (pensado para
  alguien sin experiencia técnica).
- [`IMAGES_GUIDE.md`](./IMAGES_GUIDE.md) — qué fotografía debe ir en cada
  sección del sitio, por qué se eligió ese tipo de imagen y cómo
  reemplazar los marcadores actuales por fotos reales.
- [`QUALITY_REPORT.md`](./QUALITY_REPORT.md) — auditoría de rendimiento,
  SEO, accesibilidad y responsive, más recomendaciones técnicas futuras.

## Desplegar en Vercel

1. Crea una cuenta en [vercel.com](https://vercel.com) (gratis) y conecta tu
   repositorio de GitHub (o sube el proyecto directamente con `vercel deploy`
   usando la CLI de Vercel).
2. Vercel detecta automáticamente que es un proyecto Next.js — no requiere
   configuración adicional.
3. Antes de publicar, actualiza `domain` en `src/lib/config/site.ts` con el
   dominio real conectado (ver CONFIGURATION_GUIDE.md).
4. Cada `git push` a la rama principal genera un nuevo despliegue
   automáticamente.

## Estado del contenido visual

El sitio usa 7 fotografías reales de la sesión de marca de Jabones
Rentables, una por cada espacio fotográfico definido (hero y tarjeta de
cada producto, más el hero de la Home). Ver
[IMAGES_GUIDE.md](./IMAGES_GUIDE.md) para el detalle de qué imagen se usó
en cada sección, por qué se eligió y cómo reemplazarla si más adelante
hay una sesión de fotos propia.
