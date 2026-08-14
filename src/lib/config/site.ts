/**
 * Configuración centralizada de Jabones Rentables.
 *
 * Todo lo que un no-desarrollador podría necesitar cambiar (enlaces de
 * checkout, WhatsApp, redes sociales, dominio) vive aquí. Ningún componente
 * debe tener una URL de Hotmart o un número de teléfono escrito directamente.
 *
 * Ver CONFIGURATION_GUIDE.md para instrucciones paso a paso.
 */

export const SITE = {
  name: "Jabones Rentables",
  shortName: "Jabones Rentables",
  description:
    "Centro de recomendación de formaciones sobre jabonería artesanal. Te ayudamos a encontrar el ebook, curso o academia que mejor se adapta a tus objetivos.",
  // Reemplazar por el dominio real cuando esté conectado en Hostinger/Vercel.
  domain: "https://www.jabonesrentables.com",
} as const;

/**
 * Enlaces oficiales de checkout de Hotmart. Cambiar solo aquí — nunca
 * escribir un enlace de Hotmart directamente dentro de un componente.
 */
export const CHECKOUT_LINKS = {
  ebook: "https://go.hotmart.com/W106637440C?ap=31eb",
  curso: "https://go.hotmart.com/F105736379C?ap=a624",
  academia: "https://go.hotmart.com/M105921174P?ap=3238",
} as const;

/**
 * Contacto de WhatsApp. El número se guarda sin espacios ni símbolos para
 * construir el enlace wa.me correctamente.
 */
export const WHATSAPP = {
  number: "56992172586",
  defaultMessage:
    "Hola, tengo dudas sobre cuál formación de Jabones Rentables se adapta mejor a mí.",
  get url() {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(this.defaultMessage)}`;
  },
} as const;

/**
 * Redes sociales. Dejar en null mientras no existan; el Footer solo
 * renderiza los enlaces que tengan una URL definida.
 */
export const SOCIAL_LINKS = {
  instagram: null as string | null,
  tiktok: null as string | null,
  youtube: null as string | null,
} as const;

/**
 * Mensajes de transparencia reutilizados en varias páginas. Mantener el
 * mismo texto en toda la web (ver Bloque 14 del brief de marca).
 */
export const TRUST_COPY = {
  checkoutNotice:
    "Al hacer clic serás redirigido al checkout oficial de Hotmart para completar tu compra de forma segura.",
  guarantee: "Garantía oficial de Hotmart durante los primeros 7 días.",
  securePayment: "Pago seguro.",
  lifetimeAccess: "Acceso de por vida.",
  promise:
    "Nuestro objetivo es ayudarte a encontrar la formación adecuada para ti, incluso si eso significa recomendarte una opción diferente a la que inicialmente estabas buscando.",
} as const;
