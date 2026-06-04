import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getFeaturedProjects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

export function WorkShowcase() {
  const featured = getFeaturedProjects().slice(0, 3);

  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-36">
      <div className="wrap">
        <BlurFade>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">In focus</p>
              <h2 className="mt-4 max-w-2xl text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
                A closer look.
              </h2>
            </div>
            <p className="max-w-xs text-muted-foreground md:text-right">
              A selection of recent brand, strategy and marketing engagements.
            </p>
          </div>
        </BlurFade>

        <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-40">
          {featured.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({
  project,
  index,
  reversed,
}: {
  project: Project;
  index: number;
  reversed: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <BlurFade yOffset={28}>
      <article>
        <Link
          href={`/work/${project.slug}`}
          aria-label={`${project.title} — view case study`}
          className="group block rounded-sm"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
            {/* Landscape visual */}
            <div
              className={cn(
                "overflow-hidden bg-muted md:col-span-8",
                reversed ? "md:order-2" : "md:order-1",
              )}
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.cover.landscape.src}
                  alt={project.cover.landscape.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 64vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out will-change-transform motion-safe:group-hover:scale-[1.05]"
                />
              </div>
            </div>

            {/* Portrait visual, offset for editorial rhythm */}
            <div
              className={cn(
                "overflow-hidden bg-muted md:col-span-4 md:mt-16",
                reversed ? "md:order-1" : "md:order-2",
              )}
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={project.cover.portrait.src}
                  alt={project.cover.portrait.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out will-change-transform motion-safe:group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </div>

          {/* Meta */}
          <div className="mt-7 flex flex-col gap-5 md:mt-9 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="tabular-nums">{num}</span>
                <span className="h-px w-8 bg-border" aria-hidden />
                <span>{project.category}</span>
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight tracking-tight text-balance md:text-[2.5rem]">
                {project.tagline}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-end md:gap-2">
              <span className="text-sm text-muted-foreground">
                {project.client} · {project.year}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                View case
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </span>
            </div>
          </div>
        </Link>
      </article>
    </BlurFade>
  );
}
