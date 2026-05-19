"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  format?: (n: number) => string;
};

/** Counts up from `from` to `to` when scrolled into view. */
export function CountUp({
  to,
  from = 0,
  duration = 1.6,
  prefix = "",
  suffix = "",
  className,
  format,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const motionValue = useMotionValue(from);
  const rounded = useTransform(motionValue, (v) =>
    format ? format(v) : Math.round(v).toLocaleString("id-ID")
  );
  const [text, setText] = useState<string>(format ? format(from) : String(from));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, to, { duration, ease: [0.22, 1, 0.36, 1] });
    const unsub = rounded.on("change", (v) => setText(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, to, duration, motionValue, rounded]);

  return (
    <motion.span ref={ref} className={cn(className)}>
      {prefix}
      {text}
      {suffix}
    </motion.span>
  );
}
