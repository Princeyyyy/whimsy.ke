import * as React from "react";
import { formatKES } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export interface HangTagPriceProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Rottique-style price display:
 * - Regular price in crisp #000000
 * - Sale price in signature pink #f982b3 / #c92d6f with muted strikethrough compare-at price
 */
export function HangTagPrice({ price, compareAtPrice, size = "md", className }: HangTagPriceProps) {
  const isOnSale = typeof compareAtPrice === "number" && compareAtPrice > price;
  const percentOff = isOnSale ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;

  return (
    <div className={cn("inline-flex flex-col items-start gap-0.5", className)}>
      <div className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span
          className={cn(
            "font-sans tracking-[-0.01em]",
            isOnSale ? "text-[#d93980]" : "text-[#141115]",
            size === "sm" && "text-[15px] font-semibold",
            size === "md" && "text-[16px] font-semibold",
            size === "lg" && "text-[22px] font-semibold",
          )}
        >
          {formatKES(price)}
        </span>

        {isOnSale && size !== "sm" && (
          <span className="rounded-[15px] bg-[#f982b3] px-2 py-0.5 text-[11px] font-medium text-white">
            -{percentOff}%
          </span>
        )}
      </div>

      {isOnSale && (
        <span
          className={cn(
            "text-[#888888] line-through",
            size === "sm" ? "text-[13px]" : "text-[14px]",
          )}
        >
          {formatKES(compareAtPrice)}
        </span>
      )}
    </div>
  );
}
