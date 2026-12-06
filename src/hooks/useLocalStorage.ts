"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

/* Fired on the window whenever this hook writes, so every component using the same key stays in step. */
const SYNC_EVENT = "csr-local-storage";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(SYNC_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SYNC_EVENT, onChange);
  };
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    // Storage can be blocked (private mode, strict cookie settings).
    return null;
  }
}

const noopSubscribe = () => () => {};

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Keep the initial value stable without forcing callers to memoise it.
  const [initial] = useState(initialValue);

  // The raw string is the snapshot: strings compare by value, so unchanged storage never re-renders.
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null
  );

  // False during the static render and the first client render, true once hydrated.
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const value = useMemo<T>(() => {
    if (raw === null) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initial;
    }
  }, [raw, key, initial]);

  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      // Functional updates read the latest stored value, not a stale closure.
      const stored = readRaw(key);
      let current = initial;
      if (stored !== null) {
        try {
          current = JSON.parse(stored) as T;
        } catch {
          // Fall back to the initial value.
        }
      }
      const resolved = next instanceof Function ? next(current) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }));
    },
    [key, initial]
  );

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }));
  }, [key]);

  return { value, setValue, removeValue, isHydrated };
}
