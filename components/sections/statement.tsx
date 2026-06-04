"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

const STATEMENT =
  "A brand is not what you say it is. It's what they repeat when you leave the room.";

export function Statement() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const words = STATEMENT.split(" ");

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const wordEls = el.querySelectorAll<HTMLElement>("[data-word]");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Dim, then brighten word-by-word as the pinned section is scrubbed.
        gsap.set(wordEls, { opacity: 0.16 });
        gsap.to(wordEls, {
          opacity: 1,
          ease: "none",
          stagger: 1,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=130%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="theme-invert bg-background text-foreground"
    >
      <div className="flex min-h-screen items-center py-24">
        <div className="wrap">
          <p className="eyebrow mb-8 text-accent">Our belief</p>
          <p className="max-w-6xl font-display text-4xl uppercase leading-[1.04] tracking-[-0.01em] sm:text-5xl md:text-6xl lg:text-7xl">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} data-word>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
