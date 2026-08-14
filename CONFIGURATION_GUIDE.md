# Guía de configuración

Esta guía está escrita para alguien sin experiencia técnica. Todo lo que
necesitas cambiar con el tiempo (enlaces de venta, WhatsApp, dominio) vive
en **un solo archivo**:

```
src/lib/config/site.ts
```

Ábrelo con cualquier editor de texto (o directamente en GitHub si no tienes
un editor instalado) y sigue las instrucciones de abajo.

## 1. Cambiar un enlace de Hotmart

Busca este bloque:

```ts
export const CHECKOUT_LINKS = {
  ebook: "https://go.hotmart.com/W106637440C?ap=31eb",
  curso: "https://go.hotmart.com/F105736379C?ap=a624",
  academia: "https://go.hotmart.com/M105921174P?ap=3238",
} as const;
```

Reemplaza la URL entre comillas por el nuevo enlace de checkout de Hotmart.
No cambies el nombre a la izquierda (`ebook`, `curso`, `academia`) ni
borres las comillas o la coma al final de la línea.

Ese cambio actualiza automáticamente **todos** los botones de compra del
sitio (hero, CTA final, comparador) — no hay que buscar el enlace en
ningún otro archivo.

## 2. Cambiar el número de WhatsApp

Busca este bloque:

```ts
export const WHATSAPP = {
  number: "56992172586",
  defaultMessage:
    "Hola, tengo dudas sobre cuál formación de Jabones Rentables se adapta mejor a mí.",
  ...
```

- `number`: el número completo con código de país, **sin** espacios, sin
  `+` y sin guiones. Ejemplo para Chile: `56912345678`.
- `defaultMessage`: el texto que aparece prellenado cuando alguien te
  escribe desde el sitio. Puedes cambiarlo libremente.

## 3. Cambiar el dominio (cuando conectes tu dominio propio)

Busca:

```ts
export const SITE = {
  name: "Jabones Rentables",
  ...
  domain: "https://www.jabonesrentables.com",
} as const;
```

Reemplaza `domain` por tu dominio real una vez que lo conectes en
Hostinger o Vercel. Este valor se usa para el mapa del sitio (sitemap),
las vistas previas en redes sociales (Open Graph) y las URLs internas —
es importante mantenerlo actualizado antes de publicar.

## 4. Agregar redes sociales

Busca:

```ts
export const SOCIAL_LINKS = {
  instagram: null as string | null,
  tiktok: null as string | null,
  youtube: null as string | null,
} as const;
```

Mientras el valor sea `null`, ese enlace no aparece en el pie de página
(footer). Para activarlo, reemplaza `null` por la URL entre comillas:

```ts
instagram: "https://instagram.com/jabonesrentables",
```

El enlace aparecerá automáticamente en el footer sin tocar ningún otro
archivo.

## 5. Agregar un producto nuevo en el futuro

Si en algún momento agregas un cuarto producto (por ejemplo, un segundo
curso), consulta [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — ahí se
explica paso a paso cómo reutilizar los componentes existentes sin romper
el diseño ni la estructura del sitio.

## Después de cualquier cambio

Si editas el sitio en tu computador, guarda el archivo y ejecuta:

```bash
npm run dev
```

para ver el cambio en `http://localhost:3000` antes de publicarlo. Si el
sitio ya está desplegado en Vercel, un `git push` a la rama principal
publica el cambio automáticamente en unos minutos.
