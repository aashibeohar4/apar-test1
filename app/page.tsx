import { Hero } from "@/components/sections/hero";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { WorkGallery } from "@/components/sections/work-gallery";
import { WorkShowcase } from "@/components/sections/work-showcase";
import { Services } from "@/components/sections/services";
import { Statement } from "@/components/sections/statement";
import { Stats } from "@/components/sections/stats";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsMarquee />
      <WorkGallery />
      <WorkShowcase />
      <Services />
      <Statement />
      <Stats />
      <CTA />
    </>
  );
}
