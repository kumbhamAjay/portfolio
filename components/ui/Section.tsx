"use client";

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "alternate" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  id?: string;
}

export const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ className, variant = "default", size = "lg", id, children, ...props }, ref) => {
    const baseStyles = "w-full";

    const variants = {
      default: "bg-white dark:bg-gray-950",
      alternate: "bg-gray-50 dark:bg-gray-900",
      dark: "bg-gray-900 dark:bg-gray-950 text-white",
    };

    const sizes = {
      sm: "py-12 md:py-16",
      md: "py-16 md:py-20",
      lg: "py-20 md:py-28",
      xl: "py-28 md:py-36",
    };

    return (
      <section
        ref={ref}
        id={id}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "lg", children, ...props }, ref) => {
    const sizes = {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-7xl",
      xl: "max-w-[80rem]",
      full: "max-w-full",
    };

    return (
      <div ref={ref} className={cn("mx-auto px-4 sm:px-6 lg:px-8", sizes[size], className)} {...props}>
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";
