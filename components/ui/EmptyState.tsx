import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

/** Empty state — minimal, intentional, never plain. */
export function EmptyState({ icon, title, description, action, className }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center gap-4",
        "border border-dashed border-line/80 rounded-md bg-white/60 backdrop-blur-sm",
        "px-8 py-16 sm:py-20",
        className
      )}
    >
      {icon && (
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/8 text-brand">
          {icon}
        </div>
      )}
      <h3 className="font-display text-h3 text-balance">{title}</h3>
      {description && (
        <p className="max-w-md text-body text-muted text-pretty">{description}</p>
      )}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
