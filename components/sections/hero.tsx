"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const HEADLINE: { text: string; emphasis?: boolean }[] = [
  { text: "We make brands" },
  { text: "impossible", emphasis: true },
  { text: "to overlook." },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32">
      <div className="wrap w-full">
        <motion.p
          className="eyebrow"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Strategy · Branding · Marketing
        </motion.p>

        <h1 className="mt-6 text-[clamp(2.75rem,12vw,12rem)] leading-[0.9] tracking-[-0.02em]">
          {HEADLINE.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
              >
                {line.emphasis ? (
                  <span className="text-accent">{line.text}</span>
                ) : (
                  line.text
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground md:col-span-6 md:text-xl">
            A digital branding and marketing studio for companies with something
            to say — and the ambition to say it well.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
            <Button asChild variant="accent" size="lg">
              <Link href="/contact">
                Start a project
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/#work">See selected work</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="wrap mt-16 hidden md:mt-20 md:block"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowDown
            className="size-4 motion-safe:animate-bounce group-hover:text-accent"
            aria-hidden
          />
          Scroll to explore
        </Link>
      </motion.div>
    </section>
  );
}
