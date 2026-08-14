import type { ReactNode } from "react";
import type { ImageSpec } from "@/types/product";
import { EditorialImage } from "@/components/shared/EditorialImage";
import { Button } from "@/components/buttons/Button";
import { ArrowRightIcon } from "@/components/shared/icons";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: ImageSpec;
  /** Contenido adicional debajo del CTA, p. ej. badges de confianza */
  extra?: ReactNode;
  imageFirst?: boolean;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  image,
  extra,
  imageFirst = false,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="ambient-glow" aria-hidden="true" />
      <div className="relative z-[1] mx-auto max-w-6xl px-6 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className={imageFirst ? "md:order-2" : ""}>
            {eyebrow && (
              <span className="mb-5 inline-flex items-center rounded-full bg-lavender-50 px-3.5 py-1.5 text-sm font-medium uppercase tracking-wide text-lavender-600">
                {eyebrow}
              </span>
            )}
            <h1 className="text-4xl leading-[1.08] tracking-[-0.02em] text-ink-900 text-balance md:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-lg text-ink-500 text-pretty">{subtitle}</p>
            <div className="mt-8">
              <Button
                href={ctaHref}
                size="lg"
                icon={<ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
              >
                {ctaLabel}
              </Button>
            </div>
            {extra && <div className="mt-6">{extra}</div>}
          </div>
          <div className={imageFirst ? "md:order-1" : ""}>
            <EditorialImage image={image} priority aspect="portrait" />
          </div>
        </div>
      </div>
    </section>
  );
}
