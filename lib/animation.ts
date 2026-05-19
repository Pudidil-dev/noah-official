import type { Variants, Easing } from "framer-motion";

/** Premium easing — refined cinematic curve. */
export const easeOutExpo: Easing = [0.22, 1, 0.36, 1];
export const easeOutCubic: Easing = [0.33, 1, 0.68, 1];
export const easeInOutCubic: Easing = [0.65, 0, 0.35, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeOutCubic } },
};

export const stagger = (delayChildren = 0.05, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: {
    transition: { delayChildren, staggerChildren },
  },
});

export const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 1.0, ease: easeOutExpo },
  },
};

export const charReveal: Variants = {
  hidden: { y: "120%" },
  show: { y: "0%", transition: { duration: 0.8, ease: easeOutExpo } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

/** Standard scroll-trigger viewport config. */
export const scrollViewport = { once: true, amount: 0.25, margin: "0px 0px -80px 0px" } as const;
