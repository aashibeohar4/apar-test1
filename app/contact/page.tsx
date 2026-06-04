import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with APAR. Tell us about your brand, strategy or marketing challenge and we'll be in touch.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · APAR",
    description:
      "Start a project with APAR. Tell us about your brand, strategy or marketing challenge.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="wrap pt-32 pb-24 md:pt-40 md:pb-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-12">
        {/* Intro */}
        <div className="md:col-span-5">
          <BlurFade>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-balance md:text-7xl">
              Let&rsquo;s talk.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Tell us a little about your brand and the problem you&rsquo;re
              trying to solve. New projects, partnerships, or just a hello — it
              all lands in the same inbox.
            </p>
          </BlurFade>

          <BlurFade delay={0.1}>
            <dl className="mt-12 space-y-8">
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-display text-xl underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2 text-lg text-foreground">
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                    className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Studio</dt>
                <dd className="mt-2 text-lg leading-relaxed text-foreground">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region}{" "}
                  {siteConfig.address.postalCode}
                </dd>
              </div>
            </dl>
          </BlurFade>
        </div>

        {/* Form */}
        <div className="md:col-span-6 md:col-start-7">
          <BlurFade delay={0.15} yOffset={24}>
            <ContactForm />
          </BlurFade>
        </div>
      </div>
    </div>
  );
}
