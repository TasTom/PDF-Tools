import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { GUIDES, getGuide } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';
import { TOOLS, getTool } from '@/lib/tools';

type Params = { params: Promise<{ slug: string }> };

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: 'Guide introuvable' };

  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: 'article',
      locale: 'fr_FR',
      url,
      siteName: 'Warult PDF',
      title: guide.metaTitle,
      description: guide.metaDescription,
      publishedTime: `${guide.published}T00:00:00Z`,
      modifiedTime: `${guide.modified}T00:00:00Z`,
      authors: ['Tom Tas'],
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const tool = getTool(guide.slug);
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const related = guide.related
    .map((relatedSlug) => TOOLS.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof TOOLS)[number] => Boolean(item));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        inLanguage: 'fr-FR',
        datePublished: guide.published,
        dateModified: guide.modified,
        author: {
          '@type': 'Person',
          name: 'Tom Tas',
          url: `${SITE_URL}/auteur`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Warult PDF',
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` },
        },
        mainEntityOfPage: url,
        image: `${SITE_URL}/og-image.png`,
        about: {
          '@type': 'SoftwareApplication',
          name: tool.title,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'Web',
          url: `${SITE_URL}/tools/${tool.slug}`,
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${url}#howto`,
        name: guide.title,
        description: guide.lead,
        inLanguage: 'fr-FR',
        tool: [{ '@type': 'HowToTool', name: tool.title }],
        step: guide.steps.map((text, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: `Étape ${index + 1}`,
          text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: guide.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <nav aria-label="Fil d’Ariane" className="font-mono text-xs text-ink-faint">
          <Link href="/" className="hover:text-ink">
            Accueil
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <Link href="/guides" className="hover:text-ink">
            Guides
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span className="text-ink-soft">{tool.label}</span>
        </nav>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-faint">
          <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-accent">
            Guide pratique
          </span>
          <span>{guide.readingTime} min de lecture</span>
        </div>

        <h1 className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[42px]">
          {guide.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{guide.lead}</p>

        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-faint">
          <span>
            Par{' '}
            <Link
              href="/auteur"
              className="font-medium text-ink underline decoration-rule underline-offset-4 hover:text-accent"
            >
              Tom Tas
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Publié le <time dateTime={guide.published}>{formatDate(guide.published)}</time>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Mis à jour le <time dateTime={guide.modified}>{formatDate(guide.modified)}</time>
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-4 rounded-sm border border-rule bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
              Mettre en pratique
            </p>
            <p className="mt-1 font-medium text-ink">{tool.title}</p>
            <p className="mt-1 max-w-measure text-sm text-ink-soft">{tool.blurb}</p>
          </div>
          <Link
            href={`/tools/${tool.slug}`}
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-ink px-5 py-2.5 font-medium text-paper transition-colors hover:bg-accent"
          >
            Ouvrir l’outil →
          </Link>
        </div>

        <section aria-labelledby="etapes" className="mt-12">
          <h2 id="etapes" className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Comment faire, étape par étape
          </h2>
          <ol className="mt-5 space-y-4">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule font-mono text-xs text-ink-faint"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="leading-relaxed text-ink-soft">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="comprendre" className="mt-12">
          <h2 id="comprendre" className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Ce qu’il faut comprendre
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">{guide.why}</p>
        </section>

        <section aria-labelledby="conseils" className="mt-12">
          <h2 id="conseils" className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Bonnes pratiques
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-ink-soft marker:text-accent">
            {guide.tips.map((tip) => (
              <li key={tip} className="leading-relaxed">
                {tip}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq" className="mt-12">
          <h2 id="faq" className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Questions fréquentes
          </h2>
          <div className="mt-5 divide-y divide-rule border-y border-rule">
            {guide.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-ink-faint transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="outils-lies" className="mt-12">
            <h2 id="outils-lies" className="text-2xl font-semibold tracking-[-0.01em] text-ink">
              Outils complémentaires
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/tools/${item.slug}`}
                    className="group flex h-full flex-col rounded-sm border border-rule bg-white p-4 transition-colors hover:border-ink"
                  >
                    <span className="font-medium text-ink transition-colors group-hover:text-accent">
                      {item.title}
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {item.blurb}
                    </span>
                    <span className="mt-3 font-mono text-xs text-ink-faint" aria-hidden="true">
                      Ouvrir →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className="mt-12 rounded-sm border border-rule bg-sunk p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
            L’auteur
          </p>
          <p className="mt-2 font-medium text-ink">Tom Tas</p>
          <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink-soft">
            Développeur indépendant dans les Vosges, Tom Tas conçoit Warult PDF,
            Warult Image et Vigie. Il documente ici le comportement réel de chaque
            outil, y compris ses limites.
          </p>
          <Link
            href="/auteur"
            className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
          >
            En savoir plus sur l’auteur →
          </Link>
        </aside>

        <div className="mt-8 flex flex-col gap-3 rounded-sm bg-ink p-6 text-paper sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">Passer à la pratique</p>
            <p className="mt-1 text-sm text-paper/70">
              {tool.title} · gratuit avec un compte, fichiers non conservés.
            </p>
          </div>
          <Link
            href={`/tools/${tool.slug}`}
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-paper px-5 py-2.5 font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
          >
            {tool.action} →
          </Link>
        </div>
      </article>
    </>
  );
}
