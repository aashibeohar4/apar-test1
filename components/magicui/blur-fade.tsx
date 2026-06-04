"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  blur?: string;
  /** When true (default) the reveal triggers on scroll into view. */
  inView?: boolean;
  once?: boolean;
}

/**
 * Reveals its children with a subtle blur + rise. Used for scroll-in reveals
 * across the site. Falls back to a plain, instantly-visible element when the
 * user prefers reduced motion.
 */
export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  yOffset = 16,
  blur = "8px",
  inView = true,
  once = true,
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inViewResult = useInView(ref, { once, amount: 0.15 });
  const isInView = !inView || inViewResult;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay, duration, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
