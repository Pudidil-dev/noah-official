import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "h-12 w-full rounded-md border border-line bg-paper-50 px-4 text-body text-ink placeholder:text-muted-fg",
          "transition-[border-color,box-shadow,background] duration-200",
          "focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 focus:bg-white",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "aria-[invalid=true]:border-brand-500 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-brand/20",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
