import Link from "next/link";
import { SparkleIcon } from "@/components/shared/icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2 font-display text-xl font-semibold text-ink-900 ${className}`}
    >
      <SparkleIcon
        className="h-5 w-5 text-gold-500 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:rotate-45"
        aria-hidden="true"
      />
      Jabones Rentables
    </Link>
  );
}
