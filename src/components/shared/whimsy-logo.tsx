import { cn } from "@/lib/utils";

export interface WhimsyLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: "pink" | "white";
}

/**
 * Self-hosted Lobster Two italic cursive wordmark for Whimsy.KE.
 */
export function WhimsyLogo({ className, size = "md", color = "pink" }: WhimsyLogoProps) {
  return (
    <span
      className={cn(
        "font-script inline-flex items-baseline leading-none font-bold italic select-none",
        color === "pink" ? "text-[#f26ba4]" : "text-white",
        size === "sm" && "text-[25px]",
        size === "md" && "text-[28px] sm:text-[32px]",
        size === "lg" && "text-[34px] sm:text-[40px]",
        className,
      )}
    >
      Whimsy
      <span
        className={cn(
          "font-display ml-0.5 text-[0.58em] font-semibold tracking-wide not-italic",
          color === "pink" ? "text-[#141115]/70" : "text-white/90",
        )}
      >
        .ke
      </span>
    </span>
  );
}
