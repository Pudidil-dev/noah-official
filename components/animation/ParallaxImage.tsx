"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "alt" | "src"> & {
  src: string;
  alt: string;
  containerClassName?: string;
  /** Parallax intensity; 0 = none, 0.2 default subtle. */
  intensity?: number;
};

/** Parallax image with mask reveal — used for editorial sections. */
export function ParallaxImage({
  src,
  alt,
  containerClassName,
  intensity = 0.2,
  className,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${intensity * 80}px`, `${intensity * 80}px`]);

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden", containerClassName)}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          className={cn("object-cover", className)}
          {...rest}
        />
      </motion.div>
    </motion.div>
  );
}
