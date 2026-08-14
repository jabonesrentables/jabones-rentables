import type { ReactNode } from "react";

interface LegalPageTemplateProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

export function LegalPageTemplate({ title, updatedAt, children }: LegalPageTemplateProps) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-display text-3xl text-ink-900 md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-ink-400">Última actualización: {updatedAt}</p>
      <div className="prose-legal mt-10 space-y-6 text-ink-700 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-ink-900 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}
