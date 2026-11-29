"use client";

import { useCallback, useEffect, useState } from "react";

const SYNC_EVENT = "ceylon-odyssey-storage-sync";

/**
 * SSR-safe React state hook synchronized across components via localStorage and
 * a lightweight custom window event.
 */
export function useSyncedLocalStorage<T>(
  storageKey: string,
  defaultValue: T
): readonly [T, (updater: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(defaultValue);
  const [isLoaded, setIsLoaded] = useState(false);

  const readFromStorage = useCallback(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      } else {
        setValue(defaultValue);
      }
    } catch {
      setValue(defaultValue);
    }
    setIsLoaded(true);
  }, [storageKey, defaultValue]);

  useEffect(() => {
    readFromStorage();

    function onStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) {
        readFromStorage();
      }
    }

    function onCustomSync(event: Event) {
      const customEvent = event as CustomEvent<{ key?: string }>;
      if (customEvent.detail?.key === storageKey) {
        readFromStorage();
      }
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener(SYNC_EVENT, onCustomSync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(SYNC_EVENT, onCustomSync);
    };
  }, [storageKey, readFromStorage]);

  const setSyncedValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const nextValue =
          typeof updater === "function"
            ? (updater as (prevState: T) => T)(prev)
            : updater;
        try {
          localStorage.setItem(storageKey, JSON.stringify(nextValue));
          window.dispatchEvent(
            new CustomEvent(SYNC_EVENT, { detail: { key: storageKey } })
          );
        } catch (err) {
          console.warn(`Could not persist localStorage key "${storageKey}"`, err);
        }
        return nextValue;
      });
    },
    [storageKey]
  );

  return [value, setSyncedValue, isLoaded] as const;
}
