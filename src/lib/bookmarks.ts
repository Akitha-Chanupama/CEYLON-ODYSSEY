"use client";

import { useSyncedLocalStorage } from "@/lib/storage";

const STORAGE_KEY = "ceylon_odyssey_saved_places";
const EMPTY_BOOKMARKS: string[] = [];

export function useBookmarks() {
  const [bookmarks, setBookmarks, isLoaded] = useSyncedLocalStorage<string[]>(
    STORAGE_KEY,
    EMPTY_BOOKMARKS
  );

  const toggleBookmark = (placeId: string) => {
    setBookmarks((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  };

  const isBookmarked = (placeId: string) => bookmarks.includes(placeId);

  return { bookmarks, toggleBookmark, isBookmarked, isLoaded };
}
