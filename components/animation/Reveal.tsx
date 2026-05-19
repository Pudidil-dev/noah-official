"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, scrollViewport, stagger } from "@/lib/animation";
import { cn } from "@/lib/utils";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  staggerChildren?: number;
};

/** Container that triggers staggered fade-up reveals on scroll. */
export function Reveal({
  children,
  className,
  delay = 0,
  staggerChildren = 0.08,
  ...rest
}: Props) {
  return (
    <motion.div
      variants={stagger(delay, staggerChildren)}
      initial="hidden"
      whileInView="show"
      viewport={scrollViewport}
      className={cn(className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Single fade-up child (use inside <Reveal>). */
export function RevealItem({
  children,
  className,
  ...rest
}: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn(className)} {...rest}>
      {children}
    </motion.div>
  );
}
