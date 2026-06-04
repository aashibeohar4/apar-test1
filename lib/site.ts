/**
 * Site-wide constants used by metadata, JSON-LD, sitemap and the footer.
 * Update `url` to the production domain before deploying.
 */
export const siteConfig = {
  name: "APAR",
  legalName: "APAR Studio",
  title: "APAR — Brand, Strategy & Marketing Studio",
  tagline: "A studio for brands with something to say.",
  description:
    "APAR is a digital branding and marketing studio. We build strategy, identity and campaigns for brands that want to matter.",
  // No trailing slash. Used as metadataBase and for absolute sitemap/OG URLs.
  // Override per-environment with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://apar.studio",
  locale: "en_US",
  email: "hello@apar.studio",
  phone: "+1 (212) 555-0147",
  address: {
    street: "120 Lafayette Street",
    city: "New York",
    region: "NY",
    postalCode: "10013",
    country: "US",
  },
  social: {
    instagram: "https://instagram.com/apar.studio",
    linkedin: "https://linkedin.com/company/apar-studio",
    behance: "https://behance.net/apar-studio",
  },
} as const;

export type SiteConfig = typeof siteConfig;
