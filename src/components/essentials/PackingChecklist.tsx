"use client";

import React from "react";
import { useSyncedLocalStorage } from "@/lib/storage";
import { CheckSquare, Luggage, RotateCcw, Square } from "lucide-react";

const PACKING_STORAGE_KEY = "ceylon_odyssey_packing_checklist";
const EMPTY_CHECKED: string[] = [];

const PACKING_ITEMS = [
  {
    id: "temple-attire",
    label: "Modest temple clothing covering shoulders & knees",
    hint: "Light-colored or white tops preferred at Kandy Tooth Relic",
  },
  {
    id: "slip-ons-socks",
    label: "Slip-on walking shoes & spare cotton socks",
    hint: "Footwear comes off at temples; stone courtyards warm up quickly",
  },
  {
    id: "highland-layer",
    label: "Warm fleece or windproof jacket (Nuwara Eliya)",
    hint: "Evenings at 1,868 m dip noticeably cooler than the coast",
  },
  {
    id: "rain-umbrella",
    label: "Compact travel umbrella or light rain shell",
    hint: "For occasional December hill-country showers",
  },
  {
    id: "gripped-trainers",
    label: "Gripped trainers for Sigiriya & Ravana Cave steps",
    hint: "Essential for steep staircases and rocky cliff paths",
  },
  {
    id: "lkr-essentials",
    label: "Sri Lankan Rupee (LKR) cash notes & power adapter",
    hint: "Helpful at rural kovils, roadside stands, and shoe attendants",
  },
];

/**
 * Offline-persisted practical packing checklist tailored to Sri Lanka's climate
 * shifts and temple etiquette.
 */
export function PackingChecklist() {
  const [checkedIds, setCheckedIds, isLoaded] = useSyncedLocalStorage<string[]>(
    PACKING_STORAGE_KEY,
    EMPTY_CHECKED
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = isLoaded ? checkedIds.length : 0;

  return (
    <section className="bg-white rounded-card p-6 border border-line/90 shadow-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
          <Luggage size={16} className="text-antique-gold-dark" />
          <span>Interactive Packing Checklist</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sage-light text-forest border border-line">
            {count} / {PACKING_ITEMS.length} packed
          </span>
          {count > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds(EMPTY_CHECKED)}
              className="tap-target inline-flex items-center justify-center w-8 h-8 rounded-full text-muted hover:text-ink hover:bg-mist transition-colors"
              aria-label="Reset packing checklist"
              title="Reset checklist"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        {PACKING_ITEMS.map((item) => {
          const checked = isLoaded && checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={checked}
              className={`tap-row w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 transition-colors ${
                checked
                  ? "bg-sage/45 border-forest/30"
                  : "bg-mist/40 border-line/80 hover:border-forest/30"
              }`}
            >
              {checked ? (
                <CheckSquare size={18} className="text-forest shrink-0 mt-0.5" />
              ) : (
                <Square size={18} className="text-muted shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <span
                  className={`block text-xs sm:text-sm font-semibold leading-snug ${
                    checked ? "line-through text-muted" : "text-ink"
                  }`}
                >
                  {item.label}
                </span>
                <span className="block text-[11px] text-muted mt-0.5 leading-snug">
                  {item.hint}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
