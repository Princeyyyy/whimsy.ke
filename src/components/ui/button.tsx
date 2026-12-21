import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "font-sans inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent text-center leading-snug font-semibold tracking-[-0.01em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472aa]/45 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-bubblegum text-white hover:bg-bubblegum-hover active:scale-[0.98]",
        secondary:
          "border-line-strong bg-white text-black hover:border-black hover:bg-cream-subtle active:scale-[0.98]",
        dark: "bg-[#111111] text-white hover:bg-white hover:text-[#111111] hover:border-[#111111] active:scale-[0.98]",
        lavender: "bg-blush text-black hover:bg-blush-hover active:scale-[0.98]",
        mint: "bg-mint text-mint-deep hover:bg-mint-hover active:scale-[0.98]",
        ghost: "bg-transparent text-black hover:bg-blush active:bg-blush-hover",
        danger: "bg-error text-white hover:opacity-90 active:scale-[0.98]",
      },
      size: {
        sm: "min-h-10 px-5 py-2 text-[13px] sm:text-[14px]",
        md: "min-h-[46px] px-7 py-2.5 text-[15px]",
        lg: "min-h-[50px] px-9 py-3 text-[15px]",
        icon: "size-10 shrink-0 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, isLoading = false, disabled, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
