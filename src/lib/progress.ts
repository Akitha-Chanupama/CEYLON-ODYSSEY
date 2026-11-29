"use client";

import { useSyncedLocalStorage } from "@/lib/storage";

const PROGRESS_KEY = "ceylon_odyssey_visited_stops";
const EMPTY_STOPS: string[] = [];

export function useTripProgress() {
  const [visitedStopIds, setVisitedStopIds, isLoaded] = useSyncedLocalStorage<string[]>(
    PROGRESS_KEY,
    EMPTY_STOPS
  );

  const toggleVisited = (stopId: string) => {
    setVisitedStopIds((prev) =>
      prev.includes(stopId) ? prev.filter((id) => id !== stopId) : [...prev, stopId]
    );
  };

  const isVisited = (stopId: string) => visitedStopIds.includes(stopId);

  const resetProgress = () => setVisitedStopIds(EMPTY_STOPS);

  return { visitedStopIds, toggleVisited, isVisited, resetProgress, isLoaded };
}
