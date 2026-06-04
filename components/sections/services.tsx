import { services } from "@/lib/data";
import { BlurFade } from "@/components/magicui/blur-fade";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-border py-24 md:py-36">
      <div className="wrap">
        <BlurFade>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="eyebrow">What we do</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
                Three disciplines, one team, no hand-offs.
              </h2>
            </div>
            <p className="text-muted-foreground md:col-span-4">
              Strategy, design and marketing under one roof — so the idea that
              wins the room is the same one that ships.
            </p>
          </div>
        </BlurFade>

        <div className="mt-14 border-t border-border md:mt-20">
          {services.map((service) => (
            <BlurFade key={service.id} yOffset={20}>
              <div className="group grid gap-6 border-b border-border py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <div className="flex items-baseline gap-5 md:col-span-5">
                  <span className="font-display text-lg text-accent tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="font-display text-4xl tracking-tight md:text-5xl">
                    {service.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground/80"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
