import type { ReactNode } from "react";

interface IconBadgeProps {
  children: ReactNode;
  tone?: "lavender" | "rose" | "gold";
}

const tones = {
  lavender: "bg-lavender-50 text-lavender-600 ring-lavender-100",
  rose: "bg-rose-50 text-rose-600 ring-rose-100",
  gold: "bg-white text-gold-500 ring-gold-300",
};

/**
 * Ícono circular consistente para los bloques de confianza sin fotografía
 * (Nuestro compromiso, Lo que más valoramos, ¿Necesitas ayuda?). El anillo
 * sutil añade profundidad sin recurrir a una sombra dura.
 */
export function IconBadge({ children, tone = "lavender" }: IconBadgeProps) {
  return (
    <span
      className={`inline-flex h-14 w-14 items-center justify-center rounded-full ring-8 ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
