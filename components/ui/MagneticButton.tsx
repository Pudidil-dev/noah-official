"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  ariaLabel?: string;
};

/** Magnetic button: cursor-attracted micro-interaction. */
export function MagneticButton({
  children,
  className,
  strength = 0.35,
  onClick,
  href,
  ariaLabel,
}: Props) {
  const reduce = usePrefersReducedMotion();
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const x = useSpring(mvX, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(mvY, { stiffness: 220, damping: 18, mass: 0.6 });
  const innerX = useTransform(x, (v) => v * 0.5);
  const innerY = useTransform(y, (v) => v * 0.5);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    mvX.set(dx * strength);
    mvY.set(dy * strength);
  };
  const onLeave = () => {
    mvX.set(0);
    mvY.set(0);
  };

  const className_ = cn(
    "relative inline-flex items-center justify-center cursor-pointer select-none",
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ x, y }}
        className={className_}
      >
        <motion.span style={{ x: innerX, y: innerY }} className="contents">
          {children}
        </motion.span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={className_}
    >
      <motion.span style={{ x: innerX, y: innerY }} className="contents">
        {children}
      </motion.span>
    </motion.button>
  );
}
