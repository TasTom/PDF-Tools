import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';

import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { AuthProvider } from '@/lib/auth';
import { SITE_URL } from '@/lib/site';
import './globals.css';

/**
 * Deux fontes, deux roles distincts.
 *
 * IBM Plex Sans vient de la documentation technique : dessinee pour du texte
 * d'ingenierie, ce qui est le sujet du site. IBM Plex Mono sert a tout ce qui
 * est MESURE (tailles, pages, points) ; sa presence n'est pas decorative, elle
 * separe les valeurs des phrases. Aucune des deux n'est la fonte par defaut
 * d'un projet genere (Inter, system-ui).
 */
const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  // Sans metadataBase, Next ne peut pas construire les URL absolues des
  // metadonnees et emet un avertissement au build.
  metadataBase: new URL(SITE_URL),
  applicationName: 'Warult PDF',
  title: {
    default: 'Warult PDF — dix opérations sur un document',
    template: '%s · Warult PDF',
  },
  description:
    'Fusionner, découper, compresser, convertir, protéger vos PDF. Dix outils gratuits, dans la limite d’un quota quotidien. Les fichiers sont traités le temps de l’opération, puis oubliés.',
  keywords: [
    'pdf', 'fusionner pdf', 'compresser pdf', 'découper pdf',
    'convertir pdf en image', 'protéger pdf', 'filigrane pdf',
  ],
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'Warult PDF',
    title: 'Warult PDF — dix opérations sur un document',
    description:
      'Dix outils PDF gratuits, dans la limite d’un quota quotidien. Les fichiers sont traités le temps de l’opération, puis oubliés.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Warult PDF — dix opérations sur un document',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Warult PDF — dix opérations sur un document',
    description: 'Dix outils PDF gratuits, dans la limite d’un quota quotidien.',
    images: ['/og-image.png'],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Le nonce CSP change a chaque requete : le rendu doit avoir lieu a la
  // demande pour que Next.js l'appose sur ses scripts (voir `middleware.ts`).
  await headers();

  return (
    <html lang="fr" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        {/* Le fournisseur de session enveloppe l'en-tete ET le contenu : les
            deux lisent l'etat de connexion, et le contenu des outils s'en sert
            pour envoyer son jeton. */}
        <AuthProvider>
          <SiteHeader />

          <main className="flex-1">{children}</main>

          <SiteFooter />
        </AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
