"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";
import { getFeaturedProjects, type Project } from "@/lib/data";

/**
 * GSAP horizontal-scroll work gallery. On desktop (with motion) the section
 * pins and the track translates on X as you scroll vertically. On mobile or
 * under reduced motion it degrades to a native horizontal swipe strip.
 */
export function WorkGallery() {
  const projects = getFeaturedProjects();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => "+=" + distance(),
              scrub: 0.5,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          return () => tween.kill();
        },
      );
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Selected work"
      className="overflow-hidden md:h-screen"
    >
      <div className="flex h-full flex-col justify-center">
        <div className="wrap pt-24 md:pt-0 md:pb-10">
          <p className="eyebrow">The work</p>
          <h2 className="mt-3 text-[clamp(2.5rem,8vw,7rem)] leading-[0.88]">
            Selected work
          </h2>
        </div>

        <div className="max-md:overflow-x-auto max-md:overscroll-x-contain">
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-5 pb-12 pt-8 sm:px-8 md:gap-8 md:pb-0 lg:px-12"
          >
            {projects.map((project, i) => (
              <Panel key={project.slug} project={project} index={i} />
            ))}
            <EndPanel />
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={`${project.title} — view case study`}
      className="group flex w-[82vw] shrink-0 flex-col sm:w-[58vw] md:w-[44vw] lg:w-[38vw]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-auto md:h-[56vh]">
        <Image
          src={project.cover.portrait.src}
          alt={project.cover.portrait.alt}
          fill
          sizes="(max-width: 768px) 82vw, 40vw"
          className="object-cover transition-transform duration-[1200ms] ease-out will-change-transform motion-safe:group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 font-display text-lg text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-3xl tracking-tight md:text-4xl">{project.title}</h3>
        <span className="shrink-0 text-sm text-muted-foreground">
          {project.year}
        </span>
      </div>
      <p className="mt-1 text-muted-foreground">{project.tagline}</p>
    </Link>
  );
}

function EndPanel() {
  return (
    <Link
      href="/contact"
      className="group flex w-[82vw] shrink-0 flex-col justify-center sm:w-[58vw] md:w-[40vw] lg:w-[32vw]"
    >
      <div className="flex aspect-[4/5] flex-col justify-between bg-accent p-8 text-accent-foreground md:aspect-auto md:h-[56vh] md:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em]">
          Got something in mind?
        </p>
        <div>
          <h3 className="text-4xl leading-[0.9] md:text-6xl">
            Start a project
          </h3>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
            Say hello
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
