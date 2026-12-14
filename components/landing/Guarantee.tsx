import { Section } from "@/components/ui";
import { SERVICE_GUARANTEE } from "@/lib/plans.config";

/** Risk reversal, straight after the price. Conditions stated plainly so nobody feels tricked later. */
export function Guarantee() {
  const g = SERVICE_GUARANTEE;
  return (
    <Section wide>
      <div className="rounded-card border-2 border-lime bg-ink-2 p-6 sm:p-10">
        <div className="flex items-start gap-4">
          <svg className="h-10 w-10 shrink-0 text-lime" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">Our guarantee</p>
            <h2 className="display mt-2 text-3xl sm:text-4xl">{g.headline}</h2>
            <p className="mt-3 max-w-2xl text-bone-2">{g.refund} You only need to do your part:</p>
          </div>
        </div>
        <ul className="mt-6 grid gap-2 text-[15px] text-bone-2 sm:grid-cols-2">
          {g.conditions.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
