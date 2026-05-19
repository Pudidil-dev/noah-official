import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[120px] w-full rounded-md border border-line bg-paper-50 px-4 py-3 text-body text-ink placeholder:text-muted-fg resize-none",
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
Textarea.displayName = "Textarea";
