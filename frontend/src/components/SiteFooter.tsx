import Link from 'next/link';

const TOOL_LINKS = [
  { label: 'Fusionner des PDF', href: '/tools/merge' },
  { label: 'Découper un PDF', href: '/tools/split' },
  { label: 'Compresser un PDF', href: '/tools/compress' },
  { label: 'Convertir en images', href: '/tools/to-image' },
  { label: 'Protéger un PDF', href: '/tools/protect' },
];

const ECOSYSTEM_LINKS = [
  { label: 'Warult Image', href: 'https://image.warult-tools.com', note: 'Outils image & IA' },
  { label: 'Studio Tom Tas', href: 'https://warult-tools.com', note: 'Portfolio 3D' },
  { label: 'Portfolio', href: 'https://portfolio.warult-tools.com', note: 'Projets & audit' },
];

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[13px] font-medium tracking-[0.1em] text-ink">
              WARULT{' '}
              <span className="text-[11px] font-normal uppercase tracking-[0.16em] text-ink-faint">PDF</span>
            </p>
            <p className="mt-3 max-w-[32ch] text-sm text-ink-soft">
              Dix opérations sur un document. Gratuit, dans la limite d’un quota quotidien.
            </p>
            <p className="mt-3 max-w-[38ch] text-xs leading-relaxed text-ink-faint">
              Les fichiers sont traités le temps de l’opération, puis oubliés. Aucun stockage, aucune revente.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">Outils</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {TOOL_LINKS.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink-soft hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">Compte & légal</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <Link href="/account" className="text-ink-soft hover:text-ink">
                  Mon compte
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-ink-soft hover:text-ink">
                  Connexion
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-ink-soft hover:text-ink">
                  Créer un compte
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-ink-soft hover:text-ink">
                  Guides pratiques
                </Link>
              </li>
              <li>
                <Link href="/auteur" className="text-ink-soft hover:text-ink">
                  L’auteur
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="text-ink-soft hover:text-ink">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/politique-de-confidentialite" className="text-ink-soft hover:text-ink">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/cgu" className="text-ink-soft hover:text-ink">
                  Conditions d’utilisation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
              L’écosystème Warult
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {ECOSYSTEM_LINKS.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-soft hover:text-ink"
                  >
                    {item.label} <span aria-hidden="true" className="text-ink-faint">↗</span>
                  </a>
                  <span className="block text-xs text-ink-faint">{item.note}</span>
                </li>
              ))}
              <li>
                <a href="mailto:tomtas18@gmail.com" className="text-ink-soft hover:text-ink">
                  tomtas18@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-ink-faint sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Warult PDF — pdf.warult-tools.com</p>
          <a
            href="https://warult-tools.com/vigie"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-rule px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:border-ink hover:text-ink sm:self-auto"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.5-2.9 8.2-7 10-4.1-1.8-7-5.5-7-10V6l7-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Audité avec Vigie · 98/100
          </a>
          <p>
            Conçu par{' '}
            <a
              href="https://warult-tools.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft hover:text-ink"
            >
              Tom Tas
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
