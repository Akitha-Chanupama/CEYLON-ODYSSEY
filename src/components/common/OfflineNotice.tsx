"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

/**
 * Registers the offline Service Worker and displays a non-intrusive status banner
 * whenever the traveler goes offline across Sri Lanka's mountain regions.
 */
export function OfflineNotice() {
  const [isOffline, setIsOffline] = useState(false);
  const [cacheReady, setCacheReady] = useState(false);

  useEffect(() => {
    function handleOffline() {
      setIsOffline(true);
    }
    function handleOnline() {
      setIsOffline(false);
    }

    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
      window.addEventListener("offline", handleOffline);
      window.addEventListener("online", handleOnline);

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            if (registration.active || registration.installing || registration.waiting) {
              setCacheReady(true);
            }
          })
          .catch(() => {
            // Silently ignore if SW registration is blocked by browser privacy mode
          });
      }
    }

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-forest-deep text-white text-xs px-4 py-2 flex items-center justify-center gap-2 border-b border-forest-light sticky top-0 z-50 shadow-md"
    >
      <WifiOff size={14} className="text-antique-gold shrink-0" />
      <span>
        You are offline.{" "}
        {cacheReady
          ? "Cached itineraries, place guides, and stories remain accessible."
          : "Visited itinerary pages remain accessible."}
      </span>
    </div>
  );
}
