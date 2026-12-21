import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "font-sans inline-flex items-center gap-1 rounded-full border border-transparent px-2.5 py-[3px] text-[11.5px] leading-tight font-semibold tracking-normal transition-colors",
  {
    variants: {
      variant: {
        new: "bg-[#fdf67c] text-[#202020]",
        bestseller: "bg-[#fdf67c] text-[#202020]",
        sale: "bg-[#f982b3] text-white",
        lowStock: "bg-[#fdf67c] text-[#202020]",
        soldOut: "bg-[#666666] text-white",
        lavender: "bg-[#fff0f6] text-[#c92d6f]",
        outline: "border-line-strong bg-white text-[#202020]",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);
export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  count?: number;
}

export function Chip({ selected = false, count, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "font-display inline-flex min-h-10 max-w-full cursor-pointer items-center gap-2 rounded-[30px] border px-4 py-1.5 text-left text-[14px] font-medium transition-all duration-150 select-none",
        selected
          ? "border-[#111111] bg-[#111111] text-white"
          : "border-[#e5e5e5] bg-[#f5f5f5] text-[#111111] hover:border-[#111111]",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {typeof count === "number" && (
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[11px]",
            selected ? "bg-white text-[#111111]" : "bg-white text-[#555555]",
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
