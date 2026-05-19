"use client";

import { useEffect, useState } from "react";

type Direction = "up" | "down" | "idle";

/** Track scroll direction for navbar hide/show behavior. */
export function useScrollDirection(threshold = 8): {
  direction: Direction;
  scrolled: boolean;
} {
  const [direction, setDirection] = useState<Direction>("idle");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (Math.abs(y - lastY) >= threshold) {
        setDirection(y > lastY ? "down" : "up");
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { direction, scrolled };
}
