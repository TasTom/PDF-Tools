import Link from 'next/link';

import { getGuide } from '@/lib/guides';

/** Passerelle entre un outil et son guide pratique. */
export default function ToolGuideLink({ slug }: { slug: string }) {
  const guide = getGuide(slug);
  if (!guide) return null;

  return (
    <aside
      aria-labelledby={`guide-${slug}`}
      className="mt-12 rounded-sm border border-rule bg-sunk p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
          Guide pratique
        </p>
        <h2
          id={`guide-${slug}`}
          className="mt-1 text-lg font-semibold tracking-[-0.01em] text-ink"
        >
          {guide.title}
        </h2>
        <p className="mt-1 max-w-measure text-sm leading-relaxed text-ink-soft">
          {guide.metaDescription}
        </p>
      </div>
      <Link
        href={`/guides/${guide.slug}`}
        className="mt-4 inline-flex shrink-0 items-center rounded-sm border border-ink px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper sm:mt-0"
      >
        Lire le guide · {guide.readingTime} min →
      </Link>
    </aside>
  );
}
