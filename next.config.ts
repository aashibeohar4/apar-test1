import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The placeholder case-study visuals shipped under /public/work are SVGs.
    // These are first-party assets, so we allow the optimizer to serve them
    // behind a strict CSP. Swap in real raster photography (jpg/webp) later and
    // this stays safe.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // When real remote imagery is introduced, allow-list hosts here, e.g.:
    // remotePatterns: [{ protocol: "https", hostname: "images.apar.studio" }],
  },
};

export default nextConfig;
