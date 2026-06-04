"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Initial Y offset in px. */
  y?: number;
  delay?: number;
  duration?: number;
  /** If > 0, animate the direct children with this stagger instead of the box. */
  stagger?: number;
  /** Tie progress to scroll position (scrub) instead of a one-shot reveal. */
  scrub?: boolean | number;
  start?: string;
  end?: string;
}

/**
 * GSAP-powered scroll reveal. One-shot on enter by default, or scrub-linked to
 * scroll when `scrub` is set. Fully skipped under prefers-reduced-motion (the
 * content stays at its natural, visible state).
 */
export function Reveal({
  children,
  className,
  y = 28,
  delay = 0,
  duration = 0.9,
  stagger = 0,
  scrub = false,
  start = "top 85%",
  end = "top 40%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets =
          stagger > 0 ? (Array.from(el.children) as Element[]) : el;
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            delay,
            ease: "expo.out",
            stagger: stagger || undefined,
            scrollTrigger: scrub
              ? { trigger: el, start, end, scrub: scrub === true ? 0.4 : scrub }
              : { trigger: el, start, once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
