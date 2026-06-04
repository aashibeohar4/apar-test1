"use client";

import { type ElementType } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { cn } from "@/lib/utils";

type AnimationVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "slideUp"
  | "slideLeft"
  | "scaleUp";

type By = "text" | "word" | "character" | "line";

interface TextAnimateProps {
  children: string;
  /** The semantic element to render. */
  as?: TextTag;
  by?: By;
  className?: string;
  segmentClassName?: string;
  delay?: number;
  duration?: number;
  /** Trigger when scrolled into view (default) vs. on mount. */
  startOnView?: boolean;
  once?: boolean;
  animation?: AnimationVariant;
}

type TextTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

// Static map of motion components — `motion.h1` etc. are stable references, so
// (unlike `motion.create(as)`) nothing is created during render.
const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} satisfies Record<TextTag, ElementType>;

const staggerByMode: Record<By, number> = {
  text: 0,
  word: 0.07,
  character: 0.025,
  line: 0.1,
};

const itemVariants: Record<AnimationVariant, Variants> = {
  fadeIn: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
  blurInUp: {
    hidden: { opacity: 0, y: 22, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  slideUp: {
    hidden: { opacity: 0, y: "40%" },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
};

/**
 * Animates text in by word / character / line with a staggered reveal.
 * Renders plain, fully-visible text under `prefers-reduced-motion`.
 * Character mode is labelled for assistive tech so it is read as whole words.
 */
export function TextAnimate({
  children,
  as = "p",
  by = "word",
  className,
  segmentClassName,
  delay = 0,
  duration = 0.5,
  startOnView = true,
  once = true,
  animation = "blurInUp",
}: TextAnimateProps) {
  const reduce = useReducedMotion();
  const MotionTag = MOTION_TAGS[as] as ElementType;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const segments =
    by === "text"
      ? [children]
      : by === "line"
        ? children.split("\n")
        : by === "character"
          ? Array.from(children)
          : children.split(/\s+/).filter(Boolean);

  const stagger = staggerByMode[by];

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  };

  const item: Variants = {
    hidden: itemVariants[animation].hidden,
    visible: {
      ...itemVariants[animation].visible,
      transition: { duration, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  const animateProps = startOnView
    ? { whileInView: "visible" as const, viewport: { once } }
    : { animate: "visible" as const };

  const isCharacter = by === "character";
  const containerLayout =
    by === "line"
      ? "flex flex-col"
      : by === "text"
        ? "block"
        : "flex flex-wrap";

  return (
    <MotionTag
      variants={container}
      initial="hidden"
      {...animateProps}
      aria-label={isCharacter ? children : undefined}
      className={cn(containerLayout, by === "word" && "gap-x-[0.28em]", className)}
    >
      {segments.map((segment, i) => (
        <motion.span
          key={`${segment}-${i}`}
          variants={item}
          aria-hidden={isCharacter || undefined}
          className={cn(
            by === "line" ? "block" : "inline-block whitespace-pre",
            segmentClassName,
          )}
        >
          {segment}
        </motion.span>
      ))}
    </MotionTag>
  );
}
