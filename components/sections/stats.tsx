import { stats } from "@/lib/data";
import { BlurFade } from "@/components/magicui/blur-fade";
import { NumberTicker } from "@/components/magicui/number-ticker";

export function Stats() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="wrap">
        <BlurFade>
          <p className="eyebrow">A studio with a track record</p>
        </BlurFade>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <BlurFade key={stat.label} delay={i * 0.08} yOffset={20}>
              <div className="flex flex-col-reverse">
                <dt className="mt-3 text-sm uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-display text-5xl leading-none tracking-tight md:text-7xl">
                  {stat.prefix}
                  <NumberTicker value={stat.value} />
                  {stat.suffix}
                </dd>
              </div>
            </BlurFade>
          ))}
        </dl>
      </div>
    </section>
  );
}
