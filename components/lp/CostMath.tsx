"use client";

import { useState } from "react";
import { SERVICE_PLANS, AD_SPEND } from "@/lib/plans.config";
import { rs } from "@/lib/format";
import { Kicker, Title, Wrap } from "./ui";

/**
 * The honest total for one month, and how few paid collabs cover it at the creator's own rate.
 * Interactive on purpose: picking her rate makes the math hers, not ours. It is an example, never a promise.
 */
const RATES = [15000, 25000, 40000, 60000];
const AGENCY_CUT = 0.3;

export function CostMath() {
  const [rate, setRate] = useState(25000);
  const fee = SERVICE_PLANS.full.amount;
  const ads = AD_SPEND.perMonthAtMin;
  const total = fee + ads;
  const needed = Math.ceil(total / rate);

  return (
    <section className="bg-sand py-16 sm:py-24">
      <Wrap>
        <Kicker>The math</Kicker>
        <Title accent={`${needed === 1 ? "One collab covers it." : `${needed} collabs cover it.`}`}>
          Your month costs about <span className="whitespace-nowrap">{rs(total)}.</span>
        </Title>
        <p className="mt-4 max-w-2xl text-[17px] text-muted">Here is the honest total, and how fast it pays for itself. Pick what you charge for one reel.</p>

        <div className="mt-8 flex flex-wrap gap-2" role="radiogroup" aria-label="What you charge for one reel">
          {RATES.map((r) => {
            const on = r === rate;
            return (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setRate(r)}
                className={`min-h-11 rounded-pill border px-5 text-sm font-semibold transition-colors ${on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/50"}`}
              >
                {rs(r)} a reel
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.15fr]">
          {/* The cost */}
          <div className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">Your first month</p>
            <dl className="mt-5 space-y-3 text-[16px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Our fee</dt>
                <dd className="tnum whitespace-nowrap font-semibold text-navy">{rs(fee)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Ads, paid to Meta</dt>
                <dd className="tnum whitespace-nowrap font-semibold text-navy">~ {rs(ads)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line pt-3">
                <dt className="font-semibold text-navy">Total</dt>
                <dd className="tnum whitespace-nowrap font-serif text-3xl text-navy">{rs(total)}</dd>
              </div>
            </dl>
          </div>

          <div className="hidden items-center justify-center font-serif text-4xl text-rose lg:flex" aria-hidden="true">
            →
          </div>

          {/* The return */}
          <div className="rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-lime">Paid collabs to cover it</p>
            <p className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-7xl leading-none text-lime sm:text-8xl">{needed}</span>
              <span className="text-white/70">
                collab{needed === 1 ? "" : "s"} at {rs(rate)}
              </span>
            </p>
            <p className="mt-4 text-[16px] text-white/85">
              That&apos;s your whole month covered. <span className="font-semibold text-white">Every collab after that is {rs(rate)} in your pocket.</span>
            </p>
            <div className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-[14px] sm:grid-cols-2">
              <p className="rounded-xl bg-white/5 p-3 text-white/70">
                Through an agency, you lose <span className="font-semibold text-white">{rs(rate * AGENCY_CUT)}</span> of every collab.
              </p>
              <p className="rounded-xl bg-white/5 p-3 text-white/70">
                With us, you keep <span className="font-semibold text-lime">{rs(rate)}</span>. All of it, every time.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[13px] text-muted">An example to show the math, not a promise. Your rate, your niche and how fast you reply decide your results.</p>
      </Wrap>
    </section>
  );
}
