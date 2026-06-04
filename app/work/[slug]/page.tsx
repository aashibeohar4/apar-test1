import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import {
  getAllProjectSlugs,
  getNextProject,
  getProjectBySlug,
  type Project,
} from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Parallax } from "@/components/gsap/parallax";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — ${project.category}`;
  return {
    title,
    description: project.excerpt,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} · ${project.category}`,
      description: project.excerpt,
      url: `/work/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · APAR`,
      description: project.excerpt,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = getNextProject(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.tagline,
    abstract: project.excerpt,
    dateCreated: String(project.year),
    url: `${siteConfig.url}/work/${project.slug}`,
    keywords: project.disciplines.join(", "),
    creator: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
  };

  return (
    <article className="pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Intro */}
      <header className="wrap">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Selected work
        </Link>

        <BlurFade>
          <p className="eyebrow mt-10">
            {project.category} · {project.year}
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-tight text-balance">
            {project.tagline}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground">
            {project.excerpt}
          </p>
        </BlurFade>

        <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-3">
          <Meta term="Client" value={project.client} />
          <Meta term="Year" value={String(project.year)} />
          <Meta term="Disciplines" value={project.disciplines.join(", ")} />
        </dl>
      </header>

      {/* Hero image */}
      <div className="wrap mt-14 md:mt-20">
        <BlurFade yOffset={28}>
          <div className="relative aspect-[16/9] overflow-hidden bg-muted">
            <Parallax className="absolute inset-x-0 -top-[12%] h-[124%]">
              <Image
                src={project.hero.src}
                alt={project.hero.alt}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover"
              />
            </Parallax>
          </div>
        </BlurFade>
      </div>

      {/* Narrative */}
      <div className="mt-8 md:mt-16">
        <Narrative label="The challenge" body={project.challenge} />
        <Narrative label="Our approach" body={project.approach} />
        <Narrative label="The outcome" body={project.result} />
      </div>

      {/* Outcomes */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="wrap">
          <BlurFade>
            <p className="eyebrow">By the numbers</p>
          </BlurFade>
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
            {project.outcomes.map((outcome, i) => (
              <BlurFade key={outcome.label} delay={i * 0.08} yOffset={20}>
                <div className="flex flex-col-reverse border-t border-border pt-6">
                  <dt className="mt-3 text-sm text-muted-foreground">
                    {outcome.label}
                  </dt>
                  <dd className="font-display text-5xl leading-none tracking-tight md:text-6xl">
                    {outcome.value}
                  </dd>
                </div>
              </BlurFade>
            ))}
          </dl>
        </div>
      </section>

      {/* Gallery */}
      <section className="wrap pb-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {project.gallery.map((image, i) => {
            const isLandscape = image.width >= image.height;
            return (
              <BlurFade
                key={image.src}
                yOffset={24}
                delay={(i % 2) * 0.06}
                className={cn(isLandscape && "md:col-span-2")}
              >
                <div className="overflow-hidden bg-muted">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={isLandscape ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </BlurFade>
            );
          })}
        </div>
      </section>

      {/* Next project */}
      <NextProject project={next} />
    </article>
  );
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-2 text-base text-foreground">{value}</dd>
    </div>
  );
}

function Narrative({ label, body }: { label: string; body: string }) {
  return (
    <section className="border-t border-border py-14 md:py-20">
      <div className="wrap grid gap-6 md:grid-cols-12 md:gap-8">
        <h2 className="eyebrow md:col-span-4 md:pt-3">{label}</h2>
        <BlurFade className="md:col-span-8" yOffset={20}>
          <p className="max-w-3xl text-pretty text-2xl leading-snug tracking-tight md:text-[1.75rem] md:leading-[1.4]">
            {body}
          </p>
        </BlurFade>
      </div>
    </section>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <section className="theme-invert bg-background text-foreground">
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow">Next project</p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight md:text-6xl">
              {project.title}
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">{project.tagline}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-accent">
              View case
              <ArrowUpRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </div>
          <div className="overflow-hidden bg-muted md:col-span-5">
            <div className="relative aspect-[4/3]">
              <Image
                src={project.cover.landscape.src}
                alt={project.cover.landscape.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-[1200ms] ease-out will-change-transform motion-safe:group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
