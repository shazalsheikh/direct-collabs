import type { HeroVariant } from "@/lib/heroes";
import { TrackOnMount } from "@/components/Tracking";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Problem } from "./Problem";
import { BeliefShift } from "./BeliefShift";
import { HowItWorks } from "./HowItWorks";
import { Results } from "./Results";
import { About } from "./About";
import { Compare } from "./Compare";
import { Included } from "./Included";
import { Plans } from "./Plans";
import { Guarantee } from "./Guarantee";
import { Fit } from "./Fit";
import { FAQ } from "./FAQ";
import { FinalCTA } from "./FinalCTA";
import { Footer } from "./Footer";
import { StickyCTA } from "./StickyCTA";

/**
 * One job: get a qualified creator to pick a plan and send her details.
 * The order is a belief ladder: pain → the real problem → the mechanism → proof → who is behind it →
 * why not an agency → what she gets → price → risk reversal → fit → objections → last call.
 */
export function Landing({ hero }: { hero: HeroVariant }) {
  return (
    <>
      <TrackOnMount event="ViewContent" contentName={`landing-${hero.key}`} />
      <Nav />
      <main className="flex-1">
        <Hero hero={hero} />
        <Problem />
        <BeliefShift />
        <HowItWorks />
        <Results />
        <About />
        <Compare />
        <Included />
        <Plans />
        <Guarantee />
        <Fit />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
