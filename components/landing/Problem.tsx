import { Section, Eyebrow } from "@/components/ui";

/** The pain, in the creator's own words from real lead chats. No solution yet: that comes next. */
const PAINS = [
  { title: "Left on seen", body: "You DM brand after brand. Most never reply." },
  { title: "Only barter", body: "The ones who reply offer free products. Free products don't pay bills." },
  { title: "The agency cut", body: "An agency finds you a deal, then keeps 30% of your fee." },
];

export function Problem() {
  return (
    <Section wide>
      <Eyebrow>Sound familiar?</Eyebrow>
      <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">You make good content. So why aren&apos;t brands paying you?</h2>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {PAINS.map((p, i) => (
          <div key={p.title} className="rounded-card border border-ink-4 bg-ink-2 p-5 sm:p-6">
            <span className="tnum text-xs font-semibold text-bone-3">0{i + 1}</span>
            <p className="display mt-3 text-2xl">{p.title}</p>
            <p className="mt-2 text-[15px] text-bone-2">{p.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-2xl text-lg text-bone-2">
        And every week you wait, a brand in your niche books another creator, just because they saw her first.
      </p>
    </Section>
  );
}
