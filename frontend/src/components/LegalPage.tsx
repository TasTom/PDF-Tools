import type { ReactNode } from 'react';

/** Gabarit commun aux pages legales : meme mesure de lecture que les outils. */
export default function LegalPage({
  title,
  updated = 'Dernière mise à jour : décembre 2026',
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-measure px-5 py-14 text-[15px] leading-relaxed text-ink-soft">
      <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[40px]">
        {title}
      </h1>
      <p className="mt-3 font-mono text-xs text-ink-faint">{updated}</p>
      <div className="mt-10 space-y-8 [&_a]:text-accent [&_a]:underline [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}
