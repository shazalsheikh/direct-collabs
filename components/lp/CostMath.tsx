import { SERVICE_PLANS, AD_SPEND } from "@/lib/plans.config";
import { rs } from "@/lib/format";
import { Kicker, Title, Wrap } from "./ui";

/**
 * The math in three numbers: what a month costs, how few collabs pay it back, and the upside.
 * Simple on purpose. It is an example at one rate, never a promise.
 */
const EXAMPLE_RATE = 25000;

export function CostMath() {
  const total = SERVICE_PLANS.full.amount + AD_SPEND.perMonthAtMin;
  const needed = Math.ceil(total / EXAMPLE_RATE);
  const words = ["Zero", "One", "Two", "Three", "Four", "Five"];
  const neededWord = words[needed] ?? String(needed);

  const steps = [
    { big: rs(SERVICE_PLANS.full.amount), label: "Your month with us", note: "Ad budget separate, paid to Meta" },
    { big: `${neededWord} collabs`, label: "Pay it all back", note: `At ${rs(EXAMPLE_RATE)} each, ads included` },
    { big: "The rest", label: "Is all yours", note: "No agency cut, ever" },
  ];

  return (
    <section className="bg-sand py-16 sm:py-24">
      <Wrap>
        <Kicker>The math</Kicker>
        <Title accent={`${neededWord} collabs pay it back.`}>One month.</Title>

        <div className="mt-10 rounded-[1.75rem] bg-navy p-6 text-white sm:p-10">
          <ol className="grid gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
            {steps.map((s, i) => (
              <li key={s.label} className="contents">
                <div className="text-center">
                  {/* div, not p: the global "p { text-wrap: pretty }" rule would undo whitespace-nowrap */}
                  <div className={`whitespace-nowrap font-serif text-5xl leading-none xl:text-6xl ${i === 2 ? "text-lime" : "text-white"}`}>{s.big}</div>
                  <p className="mt-3 text-[17px] font-semibold">{s.label}</p>
                  <p className="mt-1 text-[14px] text-white/55">{s.note}</p>
                </div>
                {i < steps.length - 1 && (
                  <span className="mx-auto text-2xl text-white/30 rotate-90 lg:rotate-0" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>

          <p className="mx-auto mt-10 max-w-2xl border-t border-white/10 pt-8 text-center font-serif text-2xl leading-snug sm:text-3xl">
            Every collab after that is yours. <em className="text-lime">The third. The fifth. The tenth.</em>
          </p>
        </div>

        <p className="mt-4 text-center text-[13px] text-muted">An example at {rs(EXAMPLE_RATE)} a collab, not a promise. Your rate and how fast you reply decide your results.</p>
      </Wrap>
    </section>
  );
}
