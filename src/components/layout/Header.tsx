"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/buttons/Button";
import { MenuIcon, CloseIcon } from "@/components/shared/icons";

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
  { label: "Ebook", href: "/ebook" },
  { label: "Curso", href: "/curso" },
  { label: "Academia", href: "/academia" },
  { label: "Comparador", href: "/comparador" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-cream/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "border-ink-100 shadow-xs" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-1 text-sm font-medium transition-colors hover:text-lavender-700 ${
                  active ? "text-lavender-700" : "text-ink-700"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-lavender-600 transition-transform duration-300 ease-[var(--ease-premium)] group-hover:scale-x-100 ${
                    active ? "scale-x-100" : ""
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/comparador" size="md">
            Encontrar mi punto de partida
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-ink-700 transition-colors hover:bg-lavender-50 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <CloseIcon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <MenuIcon className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          className="mobile-menu-enter border-t border-ink-100 bg-cream px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-ink-700 hover:text-lavender-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/comparador" className="mt-6 w-full" onClick={() => setOpen(false)}>
            Encontrar mi punto de partida
          </Button>
        </nav>
      )}
    </header>
  );
}
