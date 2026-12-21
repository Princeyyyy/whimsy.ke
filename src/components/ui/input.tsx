import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", hasError = false, ...props }, ref) => {
    return (
      <input
        type={type}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex min-h-[48px] w-full rounded-[30px] border border-[#ebebeb] bg-white px-5 py-2.5 text-[14px] font-normal text-black transition-colors duration-150 placeholder:text-[#888888] focus-visible:border-[#f982b3] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          hasError && "border-error bg-error-bg/35 focus-visible:border-error",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, ...props }, ref) => {
    return (
      <textarea
        aria-invalid={hasError || undefined}
        className={cn(
          "flex min-h-28 w-full rounded-[10px] border border-[#ebebeb] bg-white p-4 text-[14px] font-normal text-black transition-colors duration-150 placeholder:text-[#888888] focus-visible:border-[#f982b3] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          hasError && "border-error bg-error-bg/35 focus-visible:border-error",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("font-display mb-1.5 block text-[14px] font-medium text-black", className)}
      {...props}
    />
  );
}
