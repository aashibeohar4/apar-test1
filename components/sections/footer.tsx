import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { navLinks } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { Wordmark } from "@/components/wordmark";

const social = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Behance", href: siteConfig.social.behance },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-invert bg-background text-foreground">
      <div className="wrap py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block rounded-sm" aria-label="APAR — home">
              <Wordmark className="text-3xl" />
            </Link>
            <p className="mt-5 max-w-sm text-balance text-lg leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-block font-display text-2xl text-foreground underline-offset-[6px] transition hover:text-accent hover:underline md:text-3xl"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow">Connect</h2>
            <ul className="mt-5 space-y-3">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <address className="mt-6 text-sm not-italic leading-relaxed text-muted-foreground">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}, {siteConfig.address.region}{" "}
              {siteConfig.address.postalCode}
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <a
            href="#main"
            className="group inline-flex items-center gap-2 self-start text-foreground transition-colors hover:text-accent sm:self-auto"
          >
            Back to top
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
