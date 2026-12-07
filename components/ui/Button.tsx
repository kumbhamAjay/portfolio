"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, disabled, children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium rounded-full transition-all duration-500 ease-out-expo focus-visible:outline-none disabled:opacity-55 disabled:cursor-not-allowed";

    const variants = {
      primary:   "btn-ink",
      secondary: "chip text-ink-700 dark:text-ink-200 hover:text-ink-950 dark:hover:text-ink-50",
      ghost:     "text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-ink-50",
    };

    const sizes = {
      sm: "h-9  px-4 text-[13px] gap-1.5",
      md: "h-11 px-5 text-sm     gap-2",
      lg: "h-12 px-6 text-sm     gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
