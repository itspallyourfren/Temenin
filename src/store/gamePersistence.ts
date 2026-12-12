import type { ActiveGameId } from '../features/games/registry';

const STORAGE_PREFIX = 'temenin:session:v1:';

export function loadSavedGameState<T>(gameId: ActiveGameId): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${gameId}`);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveGameState<T>(gameId: ActiveGameId, state: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${gameId}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private browsing errors gracefully
  }
}

export function clearSavedGameState(gameId: ActiveGameId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${gameId}`);
  } catch {
    // Ignore storage errors
  }
}
