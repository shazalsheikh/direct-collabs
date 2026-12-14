import { Container, LinkButton, HonestLine } from "@/components/ui";
import type { HeroVariant } from "@/lib/heroes";
import { Headline } from "./HeroHeadline";
import { PhoneLeads } from "./PhoneLeads";

export function Hero({ hero }: { hero: HeroVariant }) {
  return (
    <section className="pt-10 pb-14 sm:pt-16 sm:pb-20">
      <Container wide>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Headline hero={hero} />

            <div className="mt-8 flex flex-col gap-2 sm:max-w-sm">
              <LinkButton href="#plans" className="w-full">
                See the plans
              </LinkButton>
              <a href="#how" className="text-center text-sm text-bone-3 underline-offset-4 hover:text-bone hover:underline">
                Or see how it works first
              </a>
            </div>

            {/* Trust strip */}
            <ul className="mt-7 grid grid-cols-1 gap-2 text-[13px] text-bone-2 sm:grid-cols-3 sm:gap-4">
              <li className="flex items-start gap-2">
                <Dot />
                Brand owners contact you directly
              </li>
              <li className="flex items-start gap-2">
                <Dot />
                You keep 100% of every deal
              </li>
              <li className="flex items-start gap-2">
                <Dot />
                10 requests in 7 days, or your money back
              </li>
            </ul>
            <HonestLine className="mt-4 max-w-md" />
          </div>

          <div className="relative">
            <PhoneLeads />
          </div>
        </div>
      </Container>
      {/* Sentinel for the sticky CTA */}
      <div id="hero-end" aria-hidden="true" />
    </section>
  );
}

function Dot() {
  return <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />;
}
