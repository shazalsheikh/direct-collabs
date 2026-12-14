import { Block, Kicker } from "./ui";

/** "Be honest. Is this you?" The pain in her own words, then the belief shift in one line. */
const LINES = [
  "You post good content, week after week.",
  "You DM brands. Most leave you on seen.",
  "The few who reply only offer barter. Free products, no payment.",
  "And agencies want 30% of your fee.",
];

export function Pain() {
  return (
    <Block tone="sand">
      <div className="mx-auto max-w-3xl">
        <Kicker>Be honest. Is this you?</Kicker>
        <ul className="mt-6 space-y-3">
          {LINES.map((l) => (
            <li key={l} className="rounded-2xl border border-line bg-white px-5 py-4 text-[17px] text-navy">
              {l}
            </li>
          ))}
        </ul>
        <div className="mt-10 space-y-4 font-serif text-[1.65rem] leading-snug text-navy sm:text-[2.1rem]">
          <p>Meanwhile, bigger creators get collabs every week.</p>
          <p className="text-muted">It isn&apos;t their content. It isn&apos;t luck. Brand owners just see them everywhere.</p>
          <p>
            <em className="text-olive">Now they can see you too.</em>
          </p>
        </div>
      </div>
    </Block>
  );
}
