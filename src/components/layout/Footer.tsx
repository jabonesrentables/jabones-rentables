import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { SITE, SOCIAL_LINKS } from "@/lib/config/site";

const EXPLORE_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Ebook", href: "/ebook" },
  { label: "Curso", href: "/curso" },
  { label: "Academia", href: "/academia" },
  { label: "Comparador de formaciones", href: "/comparador" },
];

const LEGAL_LINKS = [
  { label: "Política de privacidad", href: "/legal/privacidad" },
  { label: "Términos y condiciones", href: "/legal/terminos" },
  { label: "Aviso de afiliación", href: "/legal/aviso-de-afiliacion" },
];

const SOCIAL_LABELS: Record<keyof typeof SOCIAL_LINKS, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
};

export function Footer() {
  const activeSocial = (
    Object.entries(SOCIAL_LINKS) as [keyof typeof SOCIAL_LINKS, string | null][]
  ).filter(([, url]) => Boolean(url));

  return (
    <footer className="relative bg-white">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-lavender-200 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-ink-500">
              Centro de recomendación de formaciones sobre jabonería
              artesanal. No vendemos el producto más caro: te ayudamos a
              encontrar el que mejor se adapta a tu momento de aprendizaje.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-medium text-ink-900">Explorar</h2>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-500 underline-offset-4 decoration-lavender-300 transition-colors hover:text-lavender-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-ink-900">Legal</h2>
            <ul className="mt-4 space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-500 underline-offset-4 decoration-lavender-300 transition-colors hover:text-lavender-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {activeSocial.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-medium text-ink-900">Síguenos</h2>
                <ul className="mt-3 flex gap-4">
                  {activeSocial.map(([key, url]) => (
                    <li key={key}>
                      <a
                        href={url ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-ink-500 underline-offset-4 decoration-lavender-300 transition-colors hover:text-lavender-700 hover:underline"
                      >
                        {SOCIAL_LABELS[key]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink-100 pt-8 text-xs text-ink-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Todos los derechos
            reservados.
          </p>
          <p>
            Este sitio contiene enlaces de afiliado. Las compras se procesan
            de forma segura mediante Hotmart.
          </p>
        </div>
      </div>
    </footer>
  );
}
