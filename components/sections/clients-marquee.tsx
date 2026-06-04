"use client";

import { useReducedMotion } from "motion/react";

import { clients } from "@/lib/data";
import { Marquee } from "@/components/magicui/marquee";

function ClientName({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-8 text-2xl text-muted-foreground md:text-3xl">
      <span className="font-display font-normal whitespace-nowrap">{name}</span>
      <span className="text-accent" aria-hidden>
        ✳
      </span>
    </span>
  );
}

export function ClientsMarquee() {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Selected clients" className="border-y border-border py-10 md:py-14">
      <p className="wrap eyebrow mb-8 text-center md:mb-10">
        Partnering with teams across nine industries
      </p>

      {reduce ? (
        <ul className="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {clients.map((client) => (
            <li
              key={client.name}
              className="font-display text-2xl text-muted-foreground"
            >
              {client.name}
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative">
          <Marquee pauseOnHover className="[--duration:48s]">
            {clients.map((client) => (
              <ClientName key={client.name} name={client.name} />
            ))}
          </Marquee>
          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent md:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent md:w-32" />
        </div>
      )}
    </section>
  );
}
