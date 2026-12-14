import { INCLUDED } from "@/lib/plans.config";
import { Block, Check, Kicker, Title } from "./ui";

/** The value stack: what we do for the month, and the short list of what she does. */
export function Included() {
  return (
    <Block tone="sand">
      <Kicker>What you get</Kicker>
      <Title accent="You make the deals.">We do the marketing.</Title>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <ul className="grid gap-3 sm:grid-cols-2">
          {INCLUDED.map((x) => (
            <li key={x.title} className="flex gap-3 rounded-2xl border border-line bg-white p-5">
              <Check className="mt-0.5 h-5 w-5" />
              <div>
                <p className="font-semibold text-navy">{x.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{x.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="h-fit rounded-2xl bg-navy p-6 text-white">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-lime">What you do</p>
          <ul className="mt-4 space-y-3 text-[15px] text-white/85">
            <li>1. Film one short video from our script.</li>
            <li>2. Reply to the brands that reach out.</li>
          </ul>
          <p className="mt-5 border-t border-white/15 pt-4 text-[14px] text-white/60">That&apos;s it. Everything else is on us.</p>
        </div>
      </div>
    </Block>
  );
}
