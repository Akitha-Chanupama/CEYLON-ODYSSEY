"use client";

import React from "react";
import { DayRecord } from "@/types";
import { useTripProgress } from "@/lib/progress";
import { CheckCircle2, RotateCcw } from "lucide-react";

interface JourneyProgressCardProps {
  days: DayRecord[];
  compact?: boolean;
}

/**
 * Displays live device-saved stop completion progress across the seven-day journey.
 */
export function JourneyProgressCard({ days, compact = false }: JourneyProgressCardProps) {
  const { visitedStopIds, resetProgress, isLoaded } = useTripProgress();

  const totalStops = days.reduce((sum, day) => sum + day.stops.length, 0);
  const completedCount = isLoaded
    ? days.reduce(
        (sum, day) =>
          sum + day.stops.filter((stop) => visitedStopIds.includes(stop.id)).length,
        0
      )
    : 0;
  const percent = totalStops > 0 ? Math.round((completedCount / totalStops) * 100) : 0;

  return (
    <section
      aria-label="Trip Stop Progress"
      className={`bg-white rounded-card border border-line/90 shadow-card ${
        compact ? "p-4 space-y-2.5" : "p-5 space-y-3"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
          <CheckCircle2 size={15} className="text-antique-gold-dark shrink-0" />
          <span>Journey Progress</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-ink">
            {completedCount} / {totalStops} stops
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              title="Reset visited progress"
              aria-label="Reset visited progress"
              className="tap-target inline-flex items-center justify-center w-8 h-8 rounded-full text-muted hover:text-ink hover:bg-mist transition-colors"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="w-full h-2.5 rounded-full bg-sage/60 overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-forest to-antique-gold transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-[11px] text-muted leading-relaxed">
        {completedCount === 0
          ? "Check off stops on daily timelines to track your seven-day island arc on this device."
          : `${percent}% of scheduled itinerary landmarks checked off locally.`}
      </p>
    </section>
  );
}
