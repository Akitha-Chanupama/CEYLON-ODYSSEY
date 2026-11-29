"use client";

import React from "react";
import { useTripProgress } from "@/lib/progress";
import { Check, Circle } from "lucide-react";

interface StopProgressButtonProps {
  stopId: string;
  placeTitle: string;
}

/**
 * Interactive local check-off toggle allowing guests to mark an itinerary stop as visited.
 */
export function StopProgressButton({ stopId, placeTitle }: StopProgressButtonProps) {
  const { isVisited, toggleVisited, isLoaded } = useTripProgress();
  const visited = isLoaded && isVisited(stopId);

  return (
    <button
      type="button"
      onClick={() => toggleVisited(stopId)}
      aria-pressed={visited}
      aria-label={visited ? `Mark ${placeTitle} as not yet visited` : `Mark ${placeTitle} as visited`}
      className={`tap-row inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
        visited
          ? "bg-forest text-white border-forest shadow-sm"
          : "bg-white text-muted border-line hover:border-forest/40 hover:text-forest"
      }`}
    >
      {visited ? (
        <Check size={13} className="text-antique-gold-light" strokeWidth={2.5} />
      ) : (
        <Circle size={13} />
      )}
      <span>{visited ? "Visited" : "Mark Visited"}</span>
    </button>
  );
}
