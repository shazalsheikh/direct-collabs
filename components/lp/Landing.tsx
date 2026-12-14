import type { HeroVariant } from "@/lib/heroes";
import { TrackOnMount } from "@/components/Tracking";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Creators } from "./Creators";
import { Pain } from "./Pain";
import { Why } from "./Why";
import { How } from "./How";
import { Proof } from "./Proof";
import { Included } from "./Included";
import { Founder } from "./Founder";
import { CostMath } from "./CostMath";
import { Plans } from "./Plans";
import { Timeline } from "./Timeline";
import { Guarantee } from "./Guarantee";
import { FAQ } from "./FAQ";
import { Final } from "./Final";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { StickyBar } from "./StickyBar";

/**
 * The landing page: light, calm and trust-first, in the style of digitallawyer.pk and sajawal.school.
 * Belief ladder: promise → pain → why it works → how → proof → value → who → the math → price → guarantee → what happens next → questions → last call.
 */
export function Landing({ hero }: { hero: HeroVariant }) {
  return (
    <div className="lp flex min-h-full flex-1 flex-col bg-paper font-sans text-navy">
      <TrackOnMount event="ViewContent" contentName={`landing-${hero.key}`} />
      <Nav />
      <main className="flex-1">
        <Hero hero={hero} />
        <Creators />
        <Pain />
        <Why />
        <How />
        <Proof />
        <Included />
        <Founder />
        <CostMath />
        <Plans />
        <Guarantee />
        <Timeline />
        <FAQ />
        <Final />
      </main>
      <Footer />
      <StickyBar />
      <WhatsAppFloat />
    </div>
  );
}
