"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealItem } from "@/components/animation/Reveal";
import { cn } from "@/lib/utils";
import type { Milestone } from "@/data/members";

type Props = { items: Milestone[] };

/** Vertical timeline with line that draws on scroll. */
export function Timeline({ items }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 80%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative">
      <div
        className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-px bg-line/80"
        aria-hidden="true"
      >
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] bg-brand origin-top"
        />
      </div>

      <ol className="space-y-16 sm:space-y-24">
        {items.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <li key={`${item.year}-${i}`} className="relative">
              <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-3">
                <span
                  className={cn(
                    "block h-3 w-3 rounded-full border-2",
                    item.highlight
                      ? "bg-brand border-brand shadow-glow"
                      : "bg-paper border-ink/40"
                  )}
                />
              </div>
              <Reveal>
                <div
                  className={cn(
                    "pl-12 sm:grid sm:grid-cols-2 sm:gap-x-16 lg:gap-x-24",
                    !left && "sm:[&>*:first-child]:order-2"
                  )}
                >
                  <RevealItem
                    className={cn(
                      "sm:flex",
                      left ? "sm:justify-end sm:text-right sm:pr-2" : "sm:justify-start sm:pl-2"
                    )}
                  >
                    <div className="max-w-md space-y-3">
                      <p className="text-label uppercase tracking-[0.2em] text-brand">
                        {item.year}
                      </p>
                      <h3 className="font-display text-h3 sm:text-h2 leading-[1.15] tracking-tight text-balance">
                        {item.title}
                      </h3>
                      <p className="text-body text-muted leading-relaxed text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </RevealItem>
                  <RevealItem className="hidden sm:block" />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
