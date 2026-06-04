"use client";

import { useRef } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Thin red scroll-progress bar fixed to the top of the viewport. Tracks total
 * document scroll via a scrubbed ScrollTrigger. Hidden (no progress) under
 * prefers-reduced-motion. Refreshes once fonts/images have settled so the
 * end position stays accurate.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
          },
        );
      });

      const refresh = () => ScrollTrigger.refresh();
      if (typeof document !== "undefined" && document.fonts) {
        document.fonts.ready.then(refresh).catch(() => {});
      }
      window.addEventListener("load", refresh);

      return () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]"
    >
      <div ref={ref} className="h-full w-full origin-left scale-x-0 bg-accent" />
    </div>
  );
}
