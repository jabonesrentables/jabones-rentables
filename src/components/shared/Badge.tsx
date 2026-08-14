import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "lavender" | "rose" | "gold";
}

const tones = {
  lavender: "bg-lavender-50 text-lavender-700",
  rose: "bg-rose-50 text-rose-600",
  gold: "bg-white text-gold-500 border border-gold-300",
};

export function Badge({ children, icon, tone = "lavender" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${tones[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
}
