"use client";

import * as React from "react";
import { LayoutGroup, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type FilterTab = { id: string; label: string };

type Props = {
  tabs: readonly FilterTab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
  pillSize?: "sm" | "md";
};

/** Animated filter tabs with brand red active underline. */
export function FilterTabs({ tabs, value, onChange, className, pillSize = "md" }: Props) {
  const groupId = React.useId();
  const [hovered, setHovered] = React.useState<string | null>(null);
  const activeTransition = { type: "spring", stiffness: 420, damping: 36, mass: 0.75 } as const;
  const hoverTransition = { type: "spring", stiffness: 500, damping: 38, mass: 0.65 } as const;

  return (
    <LayoutGroup id={groupId}>
      <div
        role="tablist"
        className={cn(
          "inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1",
          className
        )}
      >
        {tabs.map((t) => {
          const isActive = t.id === value;
          const isHovered = hovered === t.id && !isActive;

          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              suppressHydrationWarning
              onClick={() => onChange(t.id)}
              onPointerEnter={() => setHovered(t.id)}
              onPointerLeave={() => setHovered(null)}
              className={cn(
                "relative isolate inline-flex items-center justify-center overflow-hidden rounded-full px-4 transition-colors duration-200 cursor-pointer",
                "text-label uppercase tracking-[0.16em]",
                pillSize === "sm" ? "h-8 text-[10px]" : "h-9 text-[11px]",
                isActive ? "text-white" : "text-ink/70 hover:text-ink"
              )}
            >
              {isHovered && (
                <motion.span
                  layoutId="filter-hover-pill"
                  className="pointer-events-none absolute inset-0 z-0 rounded-full bg-paper-200"
                  transition={hoverTransition}
                />
              )}
              {isActive && (
                <motion.span
                  layoutId="filter-active-pill"
                  className="pointer-events-none absolute inset-0 z-0 rounded-full bg-brand"
                  transition={activeTransition}
                />
              )}
              <span className="relative z-[1]">{t.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
