import { SERVICE_GUARANTEE } from "@/lib/plans.config";
import { Seal, Wrap } from "./ui";

/** The guarantee, as loud as the page gets: dark band, big seal, the promise in one line. */
export function Guarantee() {
  const g = SERVICE_GUARANTEE;
  return (
    <section id="guarantee" className="scroll-mt-16 bg-navy py-16 text-white sm:py-24">
      <Wrap>
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <div className="mx-auto md:mx-0">
            <Seal />
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-lime">Our promise to you</p>
            <h2 className="mt-3 font-serif text-[2.3rem] leading-[1.08] sm:text-6xl">
              10 brand requests in 7 days. <em className="text-lime">Or every rupee back.</em>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/75">
              If fewer than 10 brands reach out in your first 7 days of ads, send us your Ads Manager screenshot and we refund you. The risk is on us, not you.
            </p>
            <div className="mt-6 rounded-2xl bg-white/5 p-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/50">Your part, that&apos;s all</p>
              <ul className="mt-3 grid gap-2 text-[15px] text-white/80 sm:grid-cols-2">
                {g.conditions.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
