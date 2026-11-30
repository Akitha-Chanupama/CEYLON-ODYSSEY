import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  priority?: boolean;
  className?: string;
}

/**
 * Renders the circular gold-on-emerald Ceylon Odyssey emblem cleanly
 * across headers and footer without rectangular halo edges.
 */
export function BrandLogo({
  size = 40,
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center shrink-0 rounded-full overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-[1.04] ${className}`.trim()}
    >
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        sizes={`${size}px`}
        priority={priority}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
