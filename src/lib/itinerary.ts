import { days } from "@/content/days";
import { DayRecord, TripStop } from "@/types";

export interface PlaceScheduleOccurrence {
  day: DayRecord;
  stop: TripStop;
}

const PART_LABELS: Record<NonNullable<TripStop["approximatePartOfDay"]>, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  flexible: "Flexible Window",
};

/**
 * Returns every scheduled tour day occurrence where the given destination appears.
 */
export function getPlaceSchedule(placeId: string): PlaceScheduleOccurrence[] {
  const occurrences: PlaceScheduleOccurrence[] = [];

  for (const day of days) {
    const matchingStops = day.stops.filter((stop) => stop.placeId === placeId);
    for (const stop of matchingStops) {
      occurrences.push({ day, stop });
    }
  }

  return occurrences;
}

export function formatPartOfDay(part?: TripStop["approximatePartOfDay"]): string {
  return part ? PART_LABELS[part] : "Flexible Timing";
}
