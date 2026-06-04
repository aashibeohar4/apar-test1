import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register client-side only — ScrollTrigger touches window/document.
// Imported exclusively from "use client" components, but guard SSR anyway.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  // Expose a debug handle (e.g. `window.gsap.ticker.sleep()` to quiesce the
  // rAF loop for screenshotting). Harmless in production.
  (window as unknown as { gsap?: typeof gsap }).gsap = gsap;
}

export { gsap, ScrollTrigger, useGSAP };
