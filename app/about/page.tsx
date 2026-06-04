import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { studio } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TextAnimate } from "@/components/magicui/text-animate";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "APAR is a small, senior branding and marketing studio. Meet the team, our approach and the values behind the work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Studio · APAR",
    description:
      "A small, senior branding and marketing studio. Meet the team, our approach and our values.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      {/* Intro */}
      <section className="wrap">
        <p className="eyebrow">Studio</p>
        <TextAnimate
          as="h1"
          by="word"
          animation="blurInUp"
          className="mt-6 max-w-5xl font-display text-[clamp(2.25rem,6vw,5rem)] font-light leading-[1.04] tracking-tight"
        >
          {studio.intro}
        </TextAnimate>
      </section>

      {/* Story */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-8 border-t border-border pt-12 md:grid-cols-12">
          <h2 className="eyebrow md:col-span-4">Who we are</h2>
          <div className="space-y-6 md:col-span-8">
            {studio.story.map((paragraph) => (
              <BlurFade key={paragraph.slice(0, 24)} yOffset={18}>
                <p className="max-w-3xl text-pretty text-xl leading-relaxed text-foreground md:text-2xl md:leading-[1.5]">
                  {paragraph}
                </p>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="theme-invert bg-background py-24 text-foreground md:py-32">
        <div className="wrap">
          <BlurFade>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
              A simple way of working.
            </h2>
          </BlurFade>
          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {studio.approach.map((step, i) => (
              <BlurFade key={step.title} delay={i * 0.08} yOffset={20}>
                <li className="border-t border-border pt-6">
                  <span className="font-display text-lg text-accent tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-2xl tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              </BlurFade>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="wrap py-24 md:py-32">
        <BlurFade>
          <p className="eyebrow">What we value</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            The principles behind the work.
          </h2>
        </BlurFade>
        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {studio.values.map((value) => (
            <BlurFade key={value.title} yOffset={20}>
              <div className="border-t border-border pt-6">
                <h3 className="font-display text-2xl tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="wrap pb-24 md:pb-36">
        <BlurFade>
          <p className="eyebrow">The people</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            Senior hands, start to finish.
          </h2>
        </BlurFade>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {studio.team.map((member, i) => (
            <BlurFade key={member.name} delay={(i % 4) * 0.06} yOffset={20}>
              <li>
                <div className="overflow-hidden bg-muted">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={member.image.src}
                      alt={member.image.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 22vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-xl tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {member.role}
                </p>
              </li>
            </BlurFade>
          ))}
        </ul>
      </section>

      {/* Closing */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-display text-3xl leading-tight tracking-tight text-balance md:text-4xl">
            Have something you want the world to notice?
          </h2>
          <Button asChild variant="accent" size="lg">
            <Link href="/contact">
              Start a project
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
