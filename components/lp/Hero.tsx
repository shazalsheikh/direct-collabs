import Image from "next/image";
import type { HeroVariant } from "@/lib/heroes";
import { SITE } from "@/lib/site.config";
import { btnGhost, btnPrimary, Check, Wrap } from "./ui";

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
            <span className="h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
            For Pakistani content creators
          </p>
          <h1 className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.06] tracking-[-0.015em] text-navy sm:text-6xl lg:text-[4.1rem]">
            {before}
            {hero.accent && <em className="text-olive">{hero.accent}</em>}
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

          <ul className="mt-8 space-y-2.5 text-[15px] text-navy">
            {["Brand owners contact you directly", "You keep 100% of every deal", "10 brand requests in 7 days, or your money back"].map((x) => (
              <li key={x} className="flex items-center gap-2.5">
                <Check className="h-5 w-5" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        {/* Founder photo with the two things a creator wants to see: a real brand request, and no cut */}
        <div className="relative mx-auto w-full max-w-[380px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-sand shadow-[0_30px_60px_-30px_rgba(21,24,30,0.35)]">
            {SITE.owner.photo && (
              <Image src={SITE.owner.photo} alt="Sheikh Shazal, founder of DirectCollabs" fill priority sizes="(min-width: 1024px) 380px, 90vw" className="object-cover object-[50%_30%]" />
            )}
          </div>
          <div className="absolute -left-4 top-8 w-[220px] rounded-2xl border border-line bg-white p-3.5 shadow-[0_16px_40px_-20px_rgba(21,24,30,0.4)] sm:-left-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">New brand request</p>
            <p className="mt-1 text-sm font-semibold text-navy">Skincare brand, Lahore</p>
            <p className="text-[13px] text-muted">Budget Rs 20k to 40k</p>
          </div>
          <div className="absolute -right-3 bottom-10 rounded-2xl bg-navy px-4 py-3 text-white shadow-[0_16px_40px_-20px_rgba(21,24,30,0.6)] sm:-right-8">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/60">Agency cut</p>
            <p className="font-serif text-2xl text-lime">0%</p>
          </div>
          <p className="mt-4 text-center text-[13px] text-muted">Sheikh Shazal, founder. Sample request shown.</p>
        </div>
      </Wrap>

      <Wrap className="mt-14">
        <p className="border-t border-line pt-6 text-center text-[14px] text-muted">
          Built by <span className="font-semibold text-navy">Sheikh Shazal</span>, founder of {SITE.owner.agency}, a performance marketing agency that runs Meta ads every day.
        </p>
      </Wrap>
    </section>
  );
}
