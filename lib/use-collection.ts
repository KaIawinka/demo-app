"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

type Row = { id: string };

const cache = new Map<string, { raw: string | null; rows: unknown }>();
const listeners = new Set<() => void>();

function read<T>(key: string, seed: T[]): T[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {}
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.rows as T[];
  let rows = seed;
  if (raw) {
    try {
      rows = JSON.parse(raw);
    } catch {}
  }
  cache.set(key, { raw, rows });
  return rows;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * A list kept in this browser (localStorage), in sync between tabs. No server and no accounts:
 * when data must be shared between people or devices, replace the body with calls to a real database.
 * `ready` is false during server rendering: show nothing or a skeleton instead of an empty state.
 * Define `seed` outside the component.
 */
export function useCollection<T extends Row>(key: string, seed: T[]) {
  const rows = useSyncExternalStore(
    subscribe,
    () => read(key, seed),
    () => null,
  );

  const save = useCallback(
    (change: (rows: T[]) => T[]) => {
      localStorage.setItem(key, JSON.stringify(change(read(key, seed))));
      listeners.forEach((listener) => listener());
    },
    [key, seed],
  );

  const actions = useMemo(
    () => ({
      add: (row: Omit<T, "id">) => save((rows) => [{ ...row, id: crypto.randomUUID() } as T, ...rows]),
      update: (id: string, patch: Partial<T>) =>
        save((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row))),
      clear: () => save(() => []),
      /** Returns a function that puts the row back. */
      remove: (id: string) => {
        const before = read(key, seed);
        const index = before.findIndex((row) => row.id === id);
        save((rows) => rows.filter((row) => row.id !== id));
        return () => save((rows) => rows.toSpliced(index, 0, before[index]));
      },
    }),
    [key, seed, save],
  );

  return { rows: rows ?? [], ready: rows !== null, ...actions };
}
