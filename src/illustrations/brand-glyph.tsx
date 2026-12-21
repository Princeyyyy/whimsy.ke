import * as React from "react";
import { Moon, SearchX, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export type MascotMood = "happy" | "sleepy" | "waving" | "confused";

export interface BrandGlyphProps {
  mood?: MascotMood;
  size?: "sm" | "md" | "lg" | "xl";
  /** Kept for API compatibility */
  animated?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "size-9",
  md: "size-14",
  lg: "size-18",
  xl: "size-22",
} as const;

/**
 * Editorial Whimsy Monogram & State Emblem
 * - Precision-centered SVG vector "W" crest for brand identity
 * - Quiet, refined centered icons for empty/modal states
 */
export function BrandGlyph({ mood = "happy", size = "md", className }: BrandGlyphProps) {
  if (mood === "happy" || mood === "waving") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#ede8ea] bg-[#f1f1c2] shadow-xs select-none",
          sizeClasses[size],
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-cream.svg?v=2" alt="" className="size-full object-cover" />
      </span>
    );
  }

  const Icon = mood === "confused" ? SearchX : mood === "sleepy" ? ShoppingBag : Moon;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "border-line-strong/20 bg-blush/60 text-plum inline-flex shrink-0 items-center justify-center rounded-2xl border shadow-xs select-none",
        sizeClasses[size],
        className,
      )}
    >
      <Icon className="text-plum/85 size-1/2" strokeWidth={1.5} />
    </span>
  );
}
