import type { HeroVariant } from "@/lib/heroes";
import { btnGhost, btnPrimary, Check, Shield, Wrap } from "./ui";
import { RequestFeed } from "./RequestFeed";

/**
 * First screen: who it is for, the promise, two buttons, three outcomes.
 * The H1 comes from the chosen hero variant (prerendered per /v/N), with one italic accent phrase.
 */
export function Hero({ hero }: { hero: HeroVariant }) {
  const [before, after] = hero.accent && hero.h1.includes(hero.accent) ? hero.h1.split(hero.accent) : [hero.h1, ""];
  return (
    <section id="top" className="bg-paper pt-10 pb-16 sm:pt-16 sm:pb-24">
      <Wrap className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-3.5 py-1.5 text-[13px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
            For Pakistani content creators
          </p>
          <h1 className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.06] tracking-[-0.015em] text-navy sm:text-6xl lg:text-[4.1rem]">
            {before}
            {hero.accent && <em className="text-rose">{hero.accent}</em>}
            {after}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.sub}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#plans" className={btnPrimary}>
              See the plans
              <span aria-hidden="true">→</span>
            </a>
            <a href="#how" className={btnGhost}>
              How it works
            </a>
          </div>

          <a href="#guarantee" className="mt-6 flex items-start gap-3 rounded-2xl border border-rose/25 bg-blush px-4 py-3.5 text-navy sm:max-w-xl">
            <Shield className="mt-0.5 h-6 w-6 text-rose" />
            <span className="text-[15px] leading-snug">
              <span className="font-semibold">Money-back guarantee.</span> 10 brand requests in your first 7 days of ads, or every rupee back.
            </span>
          </a>

          <ul className="mt-6 space-y-2.5 text-[15px] text-navy">
            {["Brand owners contact you directly", "You keep 100% of every deal", "Pay in full, or in 3 installments"].map((x) => (
              <li key={x} className="flex items-center gap-2.5">
                <Check className="h-5 w-5" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        <RequestFeed />
      </Wrap>

      <Wrap className="mt-14">
        <p className="border-t border-line pt-6 text-center text-[14px] text-muted">
          Built by <span className="font-semibold text-navy">Sheikh Shazal</span>, who has run digital marketing for brands for 3 years.
        </p>
      </Wrap>
    </section>
  );
}
