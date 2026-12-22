'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { useAuth } from '@/lib/auth';
import { useWarultActivity } from '@/lib/activity';
import { TOOLS } from '@/lib/tools';

function formatActivityTime(at: number): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(at));
}

/**
 * Compte : identité, quota du jour, favoris, activité récente, déconnexion.
 *
 * C'est aussi la page qui rend le quota visible. Sans elle, un utilisateur
 * verrait ses opérations refusées sans comprendre pourquoi.
 */
export default function AccountPage() {
  const { user, loading, logout, refresh } = useAuth();
  const router = useRouter();
  const { entries, favorites, hydrated, toggleFavorite, clearHistory } = useWarultActivity();

  // Vrai quand l'utilisateur a lui-même demandé la déconnexion. Sans ce
  // drapeau, le bouton ET la garde ci-dessous declencheraient chacun une
  // navigation : la seconde est abandonnee en vol, la transition React ne se
  // commite jamais, et l'en-tete reste figé sur l'identite precedente.
  const deconnexionVoulue = useRef(false);

  // Le quota affiché doit être à jour : l'utilisateur vient peut-être de
  // consommer des opérations dans un autre onglet.
  useEffect(() => {
    if (!loading && user) void refresh();
  }, [loading, user, refresh]);

  // Garde : session absente ou expirée. On renvoie vers la connexion en
  // mémorisant la page d'origine pour y revenir ensuite.
  useEffect(() => {
    if (loading || user || deconnexionVoulue.current) return;
    router.replace('/auth/login?suivant=/account');
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <p className="text-ink-faint">Chargement…</p>
      </div>
    );
  }

  const utilisees = user.daily_usage;
  const total = user.daily_limit;
  const restantes = Math.max(0, total - utilisees);
  const favoriteTools = hydrated ? TOOLS.filter(tool => favorites.includes(tool.slug)) : [];
  const recent = hydrated
    ? entries
        .map((entry, index) => ({
          ...entry,
          index,
          tool: TOOLS.find(tool => tool.slug === entry.tool),
        }))
        .filter((entry): entry is typeof entry & { tool: NonNullable<typeof entry.tool> } =>
          Boolean(entry.tool),
        )
        .slice(0, 12)
    : [];

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.01em]">Compte</h1>

      <dl className="mt-8 divide-y divide-rule border-y border-rule">
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-ink-soft">Nom d’utilisateur</dt>
          <dd className="font-mono text-sm text-ink">{user.username}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-ink-soft">Adresse email</dt>
          <dd className="font-mono text-sm text-ink">{user.email}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-ink-soft">Opérations aujourd’hui</dt>
          <dd className="font-mono text-sm text-ink">
            {utilisees} sur {total}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-ink-soft">Restantes</dt>
          <dd className={`font-mono text-sm ${restantes === 0 ? 'text-accent' : 'text-ink'}`}>
            {restantes}
          </dd>
        </div>
      </dl>

      {restantes === 0 && (
        <p className="mt-4 text-sm text-ink-soft">
          Le quota se réinitialise à minuit.
        </p>
      )}

      <section className="mt-12" aria-labelledby="favoris-titre">
        <h2
          id="favoris-titre"
          className="font-mono text-xs uppercase tracking-[0.1em] text-ink-faint"
        >
          Vos favoris
        </h2>
        {favoriteTools.length === 0 ? (
          <p className="mt-3 max-w-measure text-sm text-ink-soft">
            Aucun favori pour l’instant. Étoilez un outil depuis sa page pour le
            retrouver ici.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-rule border-y border-rule">
            {favoriteTools.map(tool => (
              <li key={tool.slug} className="flex items-center justify-between gap-4 py-3">
                <Link href={`/tools/${tool.slug}`} className="text-ink hover:text-accent">
                  {tool.title}
                </Link>
                <button
                  type="button"
                  onClick={() => toggleFavorite(tool.slug)}
                  className="font-mono text-xs text-ink-faint hover:text-accent"
                >
                  Retirer
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12" aria-labelledby="activite-titre">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="activite-titre"
            className="font-mono text-xs uppercase tracking-[0.1em] text-ink-faint"
          >
            Activité récente
          </h2>
          {recent.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="font-mono text-xs text-ink-faint hover:text-accent"
            >
              Effacer l’historique
            </button>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="mt-3 max-w-measure text-sm text-ink-soft">
            Vos opérations apparaîtront ici. Aucun fichier n’est conservé : seul
            le nom de l’outil et l’heure sont mémorisés dans ce navigateur.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-rule border-y border-rule">
            {recent.map(entry => (
              <li
                key={`${entry.at}-${entry.index}`}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <Link href={`/tools/${entry.tool.slug}`} className="text-ink hover:text-accent">
                  {entry.tool.title}
                </Link>
                <span className="font-mono text-xs text-ink-faint">
                  {formatActivityTime(entry.at)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          href="/"
          className="rounded-sm bg-ink px-5 py-2.5 font-medium text-paper hover:bg-accent"
        >
          Retour aux outils
        </Link>
        <button
          type="button"
          onClick={() => {
            deconnexionVoulue.current = true;
            logout();
            // Une seule navigation : la garde ci-dessus est neutralisee.
            router.replace('/auth/login');
          }}
          className="rounded-sm border border-rule px-5 py-2.5 font-medium text-ink hover:border-ink"
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
