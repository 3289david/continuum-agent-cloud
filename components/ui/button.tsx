"use client";
import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
          // Radius: 20px (button scale from DESIGN.md)
          "rounded-[20px]",
          // Size variants
          size === "sm" && "text-sm px-4 py-1.5 tracking-tight",
          size === "md" && "text-base px-6 py-1.5 tracking-[-0.02em]",
          size === "lg" && "text-base px-8 py-3 tracking-[-0.02em]",
          // Style variants
          variant === "primary" && [
            "bg-[#141413] text-[#F3F0EE] border border-[#141413]",
            "hover:bg-[#262627] active:scale-[0.98]",
          ],
          variant === "secondary" && [
            "bg-white text-[#141413] border border-[#141413]",
            "hover:bg-[#F3F0EE] active:scale-[0.98]",
          ],
          variant === "ghost" && [
            "bg-transparent text-[#141413] border border-transparent",
            "hover:border-[#141413] active:scale-[0.98]",
          ],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
