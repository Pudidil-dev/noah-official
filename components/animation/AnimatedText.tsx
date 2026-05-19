"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/lib/animation";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  delay?: number;
  splitBy?: "word" | "char";
};

/** Animated text reveal — word or char by word stagger with mask. */
export function AnimatedText({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
  splitBy = "word",
}: Props) {
  const parts = splitBy === "word" ? text.split(" ") : Array.from(text);

  return (
    <Tag className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap" style={{ perspective: 1000 }}>
        {parts.map((part, i) => (
          <span key={i} className="overflow-hidden inline-flex pb-[0.05em]">
            <motion.span
              initial={{ y: "120%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.85,
                ease: easeOutExpo,
                delay: delay + i * (splitBy === "word" ? 0.05 : 0.025),
              }}
              className="inline-block"
            >
              {part}
              {splitBy === "word" && i < parts.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
