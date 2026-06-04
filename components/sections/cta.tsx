import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";

export function CTA() {
  return (
    <section
      id="contact-cta"
      className="theme-invert scroll-mt-24 bg-background py-28 text-foreground md:py-40"
    >
      <div className="wrap text-center">
        <BlurFade>
          <p className="eyebrow">Start a conversation</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            Let&rsquo;s make the brand they remember.
          </h2>
        </BlurFade>

        <BlurFade delay={0.1}>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 inline-block break-words text-[clamp(1.5rem,5vw,3.5rem)] font-semibold leading-none tracking-tight text-foreground underline-offset-[0.12em] transition-colors hover:text-accent hover:underline"
          >
            {siteConfig.email}
          </a>
        </BlurFade>

        <BlurFade delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href="/contact">
                Start a project
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">Meet the studio</Link>
            </Button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
