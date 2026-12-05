"use client";

import { useState, useEffect, useCallback, useRef } from "react";

/* Fired on the window whenever this hook writes, so every component using the same key stays in step. */
const SYNC_EVENT = "csr-local-storage";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isHydrated, setIsHydrated] = useState(false);
  // Keep the initial value stable for removeValue without forcing callers to memoise it.
  const initialRef = useRef(initialValue);

  useEffect(() => {
    const read = () => {
      try {
        const item = window.localStorage.getItem(key);
        setStoredValue(item ? (JSON.parse(item) as T) : initialRef.current);
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
      }
    };

    read();
    setIsHydrated(true);

    const onSync = (event: Event) => {
      const changedKey =
        event instanceof StorageEvent ? event.key : (event as CustomEvent<string>).detail;
      if (changedKey === key || changedKey === null) read();
    };
    window.addEventListener("storage", onSync);
    window.addEventListener(SYNC_EVENT, onSync);
    return () => {
      window.removeEventListener("storage", onSync);
      window.removeEventListener(SYNC_EVENT, onSync);
    };
  }, [key]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      // Functional updates read the latest state, not a stale closure.
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
          queueMicrotask(() =>
            window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }))
          );
        } catch (error) {
          console.warn(`Error setting localStorage key "${key}":`, error);
        }
        return next;
      });
    },
    [key]
  );

  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialRef.current);
      window.localStorage.removeItem(key);
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }));
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }, [key]);

  return { value: storedValue, setValue, removeValue, isHydrated };
}
