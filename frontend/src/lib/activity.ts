'use client';

import { useCallback, useEffect, useState } from 'react';

const ACTIVITY_KEY = 'warult:activity';
const FAVORITES_KEY = 'warult:favorites';
const SETTINGS_PREFIX = 'warult:settings:';
const CHANGE_EVENT = 'warult:activity-change';
const MAX_ACTIVITY = 30;

export type ActivityEntry = {
  /** Slug de l'outil, identique au chemin (`/tools/<slug>`). */
  tool: string;
  at: number;
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage plein ou indisponible : la session continue sans memoire */
  }
}

function notify() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

export function getActivity(): ActivityEntry[] {
  const raw = readJson<unknown>(ACTIVITY_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is ActivityEntry =>
      Boolean(entry) &&
      typeof (entry as ActivityEntry).tool === 'string' &&
      typeof (entry as ActivityEntry).at === 'number',
    )
    .slice(0, MAX_ACTIVITY);
}

/** Enregistre une operation reussie (aucun fichier, seulement outil + date). */
export function recordActivity(tool: string) {
  if (typeof window === 'undefined' || !tool) return;
  const next: ActivityEntry[] = [{ tool, at: Date.now() }, ...getActivity()].slice(0, MAX_ACTIVITY);
  writeJson(ACTIVITY_KEY, next);
  notify();
}

export function clearActivity() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ACTIVITY_KEY);
  } catch {
    /* ignore */
  }
  notify();
}

export function getFavorites(): string[] {
  const raw = readJson<unknown>(FAVORITES_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === 'string');
}

export function toggleFavorite(tool: string) {
  if (typeof window === 'undefined' || !tool) return;
  const current = getFavorites();
  const next = current.includes(tool)
    ? current.filter((item) => item !== tool)
    : [...current, tool];
  writeJson(FAVORITES_KEY, next);
  notify();
}

export function readToolSettings(tool: string): Record<string, unknown> {
  if (typeof window === 'undefined') return {};
  return readJson<Record<string, unknown>>(`${SETTINGS_PREFIX}${tool}`, {});
}

export function saveToolSettings(tool: string, patch: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const current = readToolSettings(tool);
  writeJson(`${SETTINGS_PREFIX}${tool}`, { ...current, ...patch });
}

/**
 * Activite et favoris, synchronises entre onglets et composants.
 *
 * Tout reste dans le navigateur : la console Vercel ne voit jamais ces
 * donnees, et aucun fichier traite n'y figure.
 */
export function useWarultActivity() {
  const [entries, setEntries] = useState<ActivityEntry[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setEntries(getActivity());
      setFavorites(getFavorites());
      setHydrated(true);
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const onToggle = useCallback((tool: string) => {
    toggleFavorite(tool);
  }, []);

  const onClear = useCallback(() => {
    clearActivity();
  }, []);

  return { entries, favorites, hydrated, toggleFavorite: onToggle, clearHistory: onClear };
}
