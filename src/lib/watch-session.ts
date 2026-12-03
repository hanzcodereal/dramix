
import { recordWatch } from "@/hooks/useHistory";

const STORAGE_KEY = "sd_watch";

export interface WatchSessionData {
  platform: string;
  bookId: string;
  episodeId?: string;
  episodeNumber?: number;
  episodeIndex?: number;
  createdAt: number;
}

function generateToken(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => chars[b % chars.length]).join("");
}

function getMap(): Record<string, WatchSessionData> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveMap(map: Record<string, WatchSessionData>) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
  }
}

function cleanup(map: Record<string, WatchSessionData>) {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const key of Object.keys(map)) {
    if (map[key].createdAt < cutoff) delete map[key];
  }
}

export function createWatchToken(data: Omit<WatchSessionData, "createdAt">): string {
  const token = generateToken();
  const map = getMap();
  cleanup(map);
  map[token] = { ...data, createdAt: Date.now() };
  saveMap(map);
  recordWatch(data.platform, data.bookId);
  return token;
}

export function getWatchSession(token: string): WatchSessionData | null {
  if (!token) return null;
  const map = getMap();
  return map[token] ?? null;
}

export function updateWatchSession(
  oldToken: string,
  updates: Partial<Omit<WatchSessionData, "createdAt">>
): string {
  const map = getMap();
  const existing = map[oldToken];
  if (!existing) {
    return createWatchToken({
      platform: updates.platform || "",
      bookId: updates.bookId || "",
      ...updates,
    });
  }
  delete map[oldToken];
  const newToken = generateToken();
  map[newToken] = { ...existing, ...updates, createdAt: Date.now() };
  saveMap(map);
  return newToken;
}
