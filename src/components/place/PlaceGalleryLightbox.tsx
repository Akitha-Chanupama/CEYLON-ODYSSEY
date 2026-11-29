"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MediaRecord } from "@/types";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";

interface PlaceGalleryLightboxProps {
  mediaItems: MediaRecord[];
  placeTitle: string;
}

/**
 * Interactive multi-photo gallery grid with full-screen keyboard/touch lightbox
 * modal preserving Wikimedia Commons attribution and licensing details.
 */
export function PlaceGalleryLightbox({
  mediaItems,
  placeTitle,
}: PlaceGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % mediaItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + mediaItems.length) % mediaItems.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, mediaItems.length]);

  if (mediaItems.length === 0) return null;

  const activeMedia = activeIndex !== null ? mediaItems[activeIndex] : null;

  return (
    <section className="bg-white rounded-card p-6 border border-line/90 shadow-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-antique-gold-dark">
            Visual Gallery
          </span>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            {placeTitle} in Photographs
          </h2>
        </div>
        <span className="text-xs font-semibold text-muted">
          {mediaItems.length} {mediaItems.length === 1 ? "photograph" : "photographs"} · Tap to expand
        </span>
      </div>

      <div
        className={`grid grid-cols-1 gap-3.5 ${
          mediaItems.length === 1 ? "max-w-lg" : "sm:grid-cols-2"
        }`}
      >
        {mediaItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Open full-screen photo ${idx + 1} of ${mediaItems.length}: ${item.alt}`}
            className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-forest-dark border border-line/80 text-left focus-visible:outline-none"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, 400px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

            <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center border border-white/25 group-hover:bg-forest transition-colors">
              <Maximize2 size={14} />
            </span>

            <div className="absolute bottom-2.5 left-3 right-3 text-white space-y-0.5">
              <p className="text-xs font-medium line-clamp-1">{item.alt}</p>
              <p className="text-[10px] text-white/75 flex items-center gap-1 truncate">
                <Camera size={10} className="text-antique-gold-light shrink-0" />
                <span className="truncate">
                  {item.credit} · {item.license}
                </span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeMedia && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${placeTitle} photo lightbox`}
          className="fixed inset-0 z-[70] bg-forest-dark/95 backdrop-blur-md text-white flex flex-col justify-between p-4 sm:p-6"
        >
          {/* Lightbox Top Bar */}
          <div className="flex items-center justify-between gap-3 max-w-5xl w-full mx-auto">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold">
              {activeIndex + 1} / {mediaItems.length}
            </span>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo lightbox"
              className="tap-target flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex-1 max-w-5xl w-full mx-auto my-4 flex items-center justify-center min-h-[260px]">
            <Image
              src={activeMedia.src}
              alt={activeMedia.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />

            {mediaItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + mediaItems.length) % mediaItems.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="tap-target absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 border border-white/25 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % mediaItems.length)
                  }
                  aria-label="Next photograph"
                  className="tap-target absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 border border-white/25 flex items-center justify-center text-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption & License Attribution */}
          <div className="max-w-3xl w-full mx-auto bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1.5 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
              {activeMedia.alt}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] text-white/75">
              <span>Photo: {activeMedia.credit}</span>
              {activeMedia.creditUrl && (
                <a
                  href={activeMedia.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-antique-gold-light font-semibold hover:underline"
                >
                  <span>{activeMedia.license} · Wikimedia Commons</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
