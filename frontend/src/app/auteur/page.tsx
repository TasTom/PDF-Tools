import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';

import { GUIDES } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tom Tas, auteur des guides Warult PDF',
  description:
    'Tom Tas, développeur indépendant dans les Vosges, conçoit Warult PDF, Warult Image et Vigie. Découvrez ses projets et les guides pratiques qu’il rédige.',
  alternates: { canonical: '/auteur' },
  openGraph: {
    type: 'profile',
    locale: 'fr_FR',
    url: `${SITE_URL}/auteur`,
    siteName: 'Warult PDF',
    title: 'Tom Tas, auteur des guides Warult PDF',
    description:
      'Développeur indépendant dans les Vosges : Warult PDF, Warult Image, Vigie et expériences 3D.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Tom Tas — Warult' }],
  },
};

export default async function AuteurPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const url = `${SITE_URL}/auteur`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: 'Tom Tas, auteur des guides Warult PDF',
        inLanguage: 'fr-FR',
        mainEntity: { '@id': `${url}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${url}#person`,
        name: 'Tom Tas',
        jobTitle: 'Développeur indépendant',
        url,
        email: 'mailto:tomtas18@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Saint-Dié-des-Vosges',
          addressCountry: 'FR',
        },
        sameAs: [
          'https://warult-tools.com',
          'https://github.com/TasTom',
          'https://portfolio.warult-tools.com',
        ],
        knowsAbout: [
          'Développement web',
          'Next.js',
          'Sécurité web',
          'Traitement de documents PDF',
          'Traitement d’images',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Auteur', item: url },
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
          <span className="text-ink-soft">Auteur</span>
        </nav>

        <header className="mt-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
            L’auteur des guides
          </p>
          <h1 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">
            Tom Tas
          </h1>
          <p className="mt-4 max-w-measure text-lg leading-relaxed text-ink-soft">
            Développeur indépendant à Saint-Dié-des-Vosges. Je conçois des outils
            web utiles, mesurables et respectueux des fichiers que les visiteurs
            confient : Warult PDF, Warult Image, Vigie.
          </p>
        </header>

        <section className="mt-10 space-y-4 leading-relaxed text-ink-soft">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Pourquoi ces guides
          </h2>
          <p>
            Un outil ne suffit pas à expliquer ce qu’il fait. Chaque guide de
            Warult PDF décrit l’opération réelle, ses limites et les erreurs
            fréquentes : par exemple pourquoi la compression agit sur les images
            et pas sur le texte, pourquoi un PDF protégé doit d’abord être
            déverrouillé, ou comment se repérer dans les points typographiques
            d’un recadrage.
          </p>
          <p>
            Les guides sont rédigés à partir du comportement effectif du service,
            pas de promesses génériques. Quand une fonctionnalité a une limite,
            elle est écrite.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Projets
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-sm border border-rule bg-white p-4">
              <a href="https://pdf.warult-tools.com" className="font-medium text-ink hover:text-accent">
                Warult PDF
              </a>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Dix opérations sur un document : fusionner, découper, compresser,
                convertir, protéger, filigraner, pivoter, recadrer. Fichiers non
                conservés après traitement.
              </p>
            </li>
            <li className="rounded-sm border border-rule bg-white p-4">
              <a href="https://image.warult-tools.com" className="font-medium text-ink hover:text-accent">
                Warult Image
              </a>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Quatorze outils d’image et d’IA : suppression de fond, agrandissement,
                compression, conversion, retouche et utilitaires.
              </p>
            </li>
            <li className="rounded-sm border border-rule bg-white p-4">
              <a href="https://warult-tools.com/vigie" className="font-medium text-ink hover:text-accent">
                Vigie
              </a>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Audit de configuration de sécurité d’un site : TLS, en-têtes HTTP,
                cookies, CORS et chaîne de redirections. CLI open source et rapports
                HTML ou SARIF.
              </p>
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Les {GUIDES.length} guides pratiques
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-ink-soft underline decoration-rule underline-offset-4 hover:text-accent"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-sm border border-rule bg-sunk p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
            Contact & liens
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              Email :{' '}
              <a href="mailto:tomtas18@gmail.com" className="text-accent hover:underline">
                tomtas18@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/TasTom"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-ink"
              >
                GitHub — TasTom ↗
              </a>
            </li>
            <li>
              <a
                href="https://warult-tools.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-ink"
              >
                Studio Tom Tas ↗
              </a>
            </li>
            <li>
              <a
                href="https://portfolio.warult-tools.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft hover:text-ink"
              >
                Portfolio ↗
              </a>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
