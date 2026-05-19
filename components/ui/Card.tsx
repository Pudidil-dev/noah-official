import { cn } from "@/lib/utils";
import * as React from "react";

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative bg-white border border-line rounded-md card-lift hover:shadow-card-hover",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

export const CardAccent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative bg-white border border-line rounded-md card-lift hover:shadow-card-hover",
        "before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-brand before:rounded-l-md",
        className
      )}
      {...props}
    />
  )
);
CardAccent.displayName = "CardAccent";
