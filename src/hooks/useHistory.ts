"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface HistoryEntry {
  key: string;
  platform: string;
  id: string;
  title: string;
  cover: string;
  watchedAt: number;
}

interface HistoryState {
  items: HistoryEntry[];
  add: (entry: Omit<HistoryEntry, "key" | "watchedAt">) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const MAX_ITEMS = 100;

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      items: [],
      add: (entry) =>
        set((state) => {
          const key = `${entry.platform}:${entry.id}`;
          const rest = state.items.filter((item) => item.key !== key);
          return {
            items: [{ ...entry, key, watchedAt: Date.now() }, ...rest].slice(0, MAX_ITEMS),
          };
        }),
      remove: (key) => set((state) => ({ items: state.items.filter((item) => item.key !== key) })),
      clear: () => set({ items: [] }),
    }),
    { name: "dramix_history", version: 1 }
  )
);

interface HistoryMeta {
  platform: string;
  id: string;
  title: string;
  cover: string;
}

let currentMeta: HistoryMeta | null = null;

export function recordWatch(platform: string, id: string) {
  if (!currentMeta || currentMeta.platform !== platform || currentMeta.id !== id) return;
  if (!currentMeta.title) return;
  useHistoryStore.getState().add({
    platform,
    id,
    title: currentMeta.title,
    cover: currentMeta.cover,
  });
}

export function useHistoryMeta(platform: string, id: string, title?: string, cover?: string) {
  useEffect(() => {
    if (!id || !title) return;
    currentMeta = { platform, id, title, cover: cover || "" };
  }, [platform, id, title, cover]);
}
