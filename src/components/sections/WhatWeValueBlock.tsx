import { SparkleIcon } from "@/components/shared/icons";
import { IconBadge } from "@/components/shared/IconBadge";

export function WhatWeValueBlock({ text }: { text: string }) {
  return (
    <section className="bg-gradient-to-b from-rose-50/60 to-rose-50/20 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <IconBadge tone="gold">
          <SparkleIcon className="h-5 w-5" aria-hidden="true" />
        </IconBadge>
        <h2 className="mt-6 text-2xl text-ink-900">Lo que más valoramos</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-700 text-pretty">
          {text}
        </p>
      </div>
    </section>
  );
}
