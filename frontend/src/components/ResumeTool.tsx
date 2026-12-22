'use client';

import Link from 'next/link';

import { useWarultActivity } from '@/lib/activity';
import { TOOLS } from '@/lib/tools';

/**
 * Raccourci « Reprendre » et favoris, stockes dans le navigateur uniquement.
 *
 * Ne s'affiche qu'une fois le stockage local lu cote client : le rendu
 * serveur reste ainsi identique avant et apres hydratation.
 */
export default function ResumeTool() {
  const { entries, favorites, hydrated } = useWarultActivity();
  if (!hydrated) return null;

  const lastTool = entries
    .map(entry => TOOLS.find(tool => tool.slug === entry.tool))
    .find(Boolean);
  const favoriteTools = TOOLS.filter(tool => favorites.includes(tool.slug));

  if (!lastTool && favoriteTools.length === 0) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-5 text-sm">
      {lastTool && (
        <Link
          href={`/tools/${lastTool.slug}`}
          className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 font-medium text-paper transition-colors hover:bg-accent"
        >
          Reprendre : {lastTool.title} <span aria-hidden="true">→</span>
        </Link>
      )}
      {favoriteTools.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
            Favoris
          </span>
          {favoriteTools.map(tool => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="rounded-sm border border-rule px-2.5 py-1 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              {tool.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
