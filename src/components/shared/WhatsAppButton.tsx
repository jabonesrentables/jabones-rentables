"use client";

import { useEffect, useState } from "react";
import { WHATSAPP } from "@/lib/config/site";
import { WhatsAppIcon } from "@/components/shared/icons";

interface WhatsAppButtonProps {
  /** Renderiza como botón flotante fijo en la esquina inferior (usado una sola vez, en el layout) */
  floating?: boolean;
  label?: string;
  className?: string;
}

/**
 * Visibilidad del botón flotante: se aparta durante el scroll activo hacia
 * abajo (reduce los cruces momentáneos con contenido, como se detectó en la
 * auditoría móvil) y se oculta por completo antes de llegar al footer, para
 * que nunca se superponga a él. Reaparece al detener el scroll o al
 * scrollear hacia arriba. No cambia su estilo ni su posición: solo decide
 * cuándo mostrarlo.
 */
function useFloatingVisibility(enabled: boolean) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const footer = document.querySelector("footer");
    let lastY = window.scrollY;
    let ticking = false;
    let idleTimer: ReturnType<typeof setTimeout>;

    const footerIsNear = () =>
      footer ? footer.getBoundingClientRect().top < window.innerHeight + 32 : false;

    const evaluate = () => {
      const currentY = window.scrollY;
      const goingDown = currentY > lastY + 2;
      const goingUp = currentY < lastY - 2;
      lastY = currentY;

      if (footerIsNear()) {
        setVisible(false);
      } else if (goingDown) {
        setVisible(false);
      } else if (goingUp) {
        setVisible(true);
      }

      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setVisible(!footerIsNear()), 450);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(evaluate);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idleTimer);
    };
  }, [enabled]);

  return visible;
}

export function WhatsAppButton({
  floating = false,
  label = "Hablar por WhatsApp",
  className = "",
}: WhatsAppButtonProps) {
  const visible = useFloatingVisibility(floating);

  if (floating) {
    return (
      <a
        href={WHATSAPP.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`whatsapp-pulse interactive-lift fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-lavender-600 text-white shadow-soft transition-[opacity,transform] duration-300 ease-[var(--ease-premium)] hover:scale-105 hover:bg-lavender-700 hover:shadow-lifted focus-visible:outline-2 focus-visible:outline-offset-2 ${
          visible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={WHATSAPP.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`interactive-lift inline-flex items-center justify-center gap-2 rounded-full bg-white border border-lavender-200 px-6 py-3 text-sm font-medium text-lavender-700 shadow-xs hover:border-lavender-300 hover:bg-lavender-50 hover:-translate-y-0.5 hover:shadow-softer ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
