import type { Metadata } from 'next';
import Link from 'next/link';

import { GUIDES } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

export const metadata: Metadata = {
  title: 'Guides pratiques PDF',
  description:
    'Dix guides pratiques pour maîtriser vos PDF : fusionner, découper, compresser, convertir, protéger, filigraner, pivoter et recadrer, avec les réponses aux questions courantes.',
  alternates: { canonical: '/guides' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: `${SITE_URL}/guides`,
    siteName: 'Warult PDF',
    title: 'Guides pratiques PDF · Warult PDF',
    description:
      'Dix guides pratiques pour fusionner, découper, compresser, convertir, protéger et retoucher vos PDF.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Guides pratiques Warult PDF' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guides pratiques PDF · Warult PDF',
    description:
      'Dix guides pratiques pour fusionner, découper, compresser, convertir, protéger et retoucher vos PDF.',
    images: ['/og-image.png'],
  },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <nav aria-label="Fil d’Ariane" className="font-mono text-xs text-ink-faint">
        <Link href="/" className="hover:text-ink">
          Accueil
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span className="text-ink-soft">Guides</span>
      </nav>

      <header className="mt-8 max-w-measure">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
          Guides pratiques
        </p>
        <h1 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">
          Comprendre chaque opération PDF
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Un guide par outil : la marche à suivre, ce que fait réellement
          l’opération, les erreurs fréquentes et les réponses aux questions
          courantes. Écrits par Tom Tas, l’auteur de Warult PDF.
        </p>
        <p className="mt-3 text-sm text-ink-faint">
          <Link href="/auteur" className="text-ink-soft underline decoration-rule underline-offset-4 hover:text-accent">
            À propos de l’auteur
          </Link>
        </p>
      </header>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {GUIDES.map((guide) => {
          const tool = TOOLS.find((item) => item.slug === guide.slug);
          return (
            <li key={guide.slug}>
              <article className="flex h-full flex-col rounded-sm border border-rule bg-white p-6 transition-colors hover:border-ink">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {tool ? tool.title : 'Guide PDF'}
                </p>
                <h2 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-accent">
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                  {guide.metaDescription}
                </p>
                <div className="mt-5 flex items-center justify-between gap-4 font-mono text-xs text-ink-faint">
                  <span>{guide.readingTime} min de lecture</span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="font-sans text-sm font-medium text-accent hover:underline"
                    aria-label={`Lire le guide : ${guide.title}`}
                  >
                    Lire le guide →
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
