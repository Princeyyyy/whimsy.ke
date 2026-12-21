import { cn } from "@/lib/utils";

export interface WhimsyLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: "pink" | "white";
  showMark?: boolean;
}

/**
 * Official Whimsy.KE Brand Lockup:
 * Pairs the official emblem mark (`logo-mark-pink.svg` / `logo-mark-white.svg`)
 * with the vector wordmark (`whimsy-wordmark-pink.svg` / `whimsy-wordmark-white.svg`).
 */
export function WhimsyLogo({
  className,
  size = "md",
  color = "pink",
  showMark = true,
}: WhimsyLogoProps) {
  const markSrc =
    color === "pink" ? "/brand/logo-mark-pink.svg?v=2" : "/brand/logo-mark-white.svg?v=2";
  const wordmarkSrc =
    color === "pink" ? "/brand/whimsy-wordmark-pink.svg" : "/brand/whimsy-wordmark-white.svg";

  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      {showMark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={markSrc}
          alt=""
          aria-hidden="true"
          className={cn(
            "block w-auto shrink-0 object-contain",
            size === "sm" && "h-[28px]",
            size === "md" && "h-[34px] sm:h-[38px]",
            size === "lg" && "h-[44px] sm:h-[50px]",
          )}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wordmarkSrc}
        alt="Whimsy.ke"
        className={cn(
          "block w-auto shrink-0 object-contain",
          size === "sm" && "h-[26px]",
          size === "md" && "h-[32px] sm:h-[35px]",
          size === "lg" && "h-[40px] sm:h-[46px]",
        )}
      />
    </span>
  );
}
