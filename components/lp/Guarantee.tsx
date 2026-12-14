import { SERVICE_GUARANTEE } from "@/lib/plans.config";
import { Wrap } from "./ui";

/** Risk reversal, right after the price, with the conditions stated plainly. */
export function Guarantee() {
  const g = SERVICE_GUARANTEE;
  return (
    <section className="bg-paper pb-16 sm:pb-24">
      <Wrap>
        <div className="grid items-center gap-8 rounded-[1.5rem] border border-line bg-sand p-7 sm:p-10 md:grid-cols-[auto_1fr]">
          <div className="mx-auto grid h-32 w-32 place-items-center rounded-full border-2 border-dashed border-olive text-center md:mx-0">
            <p className="font-serif text-xl leading-tight text-olive">
              Money
              <br />
              back
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[1.9rem] leading-tight text-navy sm:text-4xl">{g.headline}</h2>
            <p className="mt-3 text-[16px] text-muted">{g.refund} Your part:</p>
            <ul className="mt-4 grid gap-2 text-[15px] text-navy sm:grid-cols-2">
              {g.conditions.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-olive" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
