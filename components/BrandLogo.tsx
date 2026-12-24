"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  className?: string;
  size?: "header" | "footer";
  priority?: boolean;
}

/**
 * Single replaceable brand logo placement component.
 * Reads asset path from siteConfig.logo.src and falls back cleanly
 * to a typographic NexHouz wordmark only if the asset is unavailable.
 */
export function BrandLogo({
  className = "",
  size = "header",
  priority = false,
}: BrandLogoProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  const heightClass = size === "header" ? "h-9 sm:h-10" : "h-10 sm:h-11";

  if (imageUnavailable || !siteConfig.logo.src) {
    return (
      <span
        className={`inline-flex items-baseline gap-0.5 font-sans text-xl sm:text-2xl font-bold tracking-[0.16em] text-[#1B1A18] uppercase select-none ${className}`}
      >
        <span>NEX</span>
        <span className="text-[#C81E24]">H</span>
        <span>OUZ</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority={priority}
        loading="eager"
        onError={() => setImageUnavailable(true)}
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
