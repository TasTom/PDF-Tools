'use client';

import Link from 'next/link';

import { TOOLS } from '@/lib/tools';

const RELATED: Record<string, string[]> = {
  merge: ['split', 'compress', 'protect'],
  split: ['merge', 'to-image', 'compress'],
  compress: ['merge', 'to-image', 'watermark'],
  'to-image': ['from-images', 'split', 'compress'],
  'from-images': ['to-image', 'merge', 'rotate'],
  protect: ['unprotect', 'watermark', 'compress'],
  unprotect: ['protect', 'split', 'compress'],
  watermark: ['protect', 'rotate', 'crop'],
  rotate: ['crop', 'split', 'to-image'],
  crop: ['rotate', 'watermark', 'compress'],
};

/**
 * Bloc de circulation affiche sous chaque outil PDF.
 *
 * D'abord les operations voisines du meme site, puis Warult Image et
 * l'atelier de Tom Tas.
 */
export default function ToolNextSteps({ slug }: { slug: string }) {
  const related = (RELATED[slug] ?? [])
    .map(relatedSlug => TOOLS.find(tool => tool.slug === relatedSlug))
    .filter((tool): tool is (typeof TOOLS)[number] => Boolean(tool));

  if (related.length === 0) return null;

  return (
    <section className="mt-16 border-t border-rule pt-8" aria-labelledby={`suite-${slug}`}>
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
        Continuer avec Warult
      </p>
      <h2
        id={`suite-${slug}`}
        className="mt-2 text-xl font-semibold tracking-[-0.01em] text-ink"
      >
        Enchaîner avec un autre outil
      </h2>

      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {related.map(tool => (
          <li key={tool.slug}>
            <Link
              href={`/tools/${tool.slug}`}
              className="group flex h-full flex-col rounded-sm border border-rule bg-white p-4 transition-colors hover:border-ink"
            >
              <span className="font-medium text-ink transition-colors group-hover:text-accent">
                {tool.title}
              </span>
              <span className="mt-1 text-sm leading-relaxed text-ink-soft">{tool.blurb}</span>
              <span className="mt-3 font-mono text-xs text-ink-faint" aria-hidden="true">
                Ouvrir →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-sm border border-rule bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">Retoucher une image ?</p>
          <p className="mt-1 max-w-measure text-sm leading-relaxed text-ink-soft">
            Supprimer un fond, redimensionner, convertir ou ajouter un filigrane : quatorze
            outils gratuits sur Warult Image, par le même auteur.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <a
            href="https://image.warult-tools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-sm bg-ink px-4 py-2 font-medium text-paper transition-colors hover:bg-accent"
          >
            Ouvrir Warult Image ↗
          </a>
          <a
            href="https://warult-tools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft hover:text-ink"
          >
            Atelier de Tom Tas ↗
          </a>
        </div>
      </div>
    </section>
  );
}
