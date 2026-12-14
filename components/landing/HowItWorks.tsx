import { Section, Eyebrow } from "@/components/ui";

/** The mechanism, named and explained plainly. Why it works carries the sale, not the feature list. */
const STEPS = [
  { title: "We write your script", body: "A short script made for brand owners. You film one video on your phone. That's your only homework." },
  { title: "We run ads from your profile", body: "Meta ads from your own Instagram, shown only to business owners and page admins in your niche." },
  { title: "Brands ask for you", body: "Interested brands fill in a short form: what they sell and their budget. Each request lands in your Meta account." },
  { title: "You close the deal", body: "Reply on WhatsApp, quote your own rate, and keep 100%. We tune the ads every day so new brands keep seeing you." },
];

export function HowItWorks() {
  return (
    <Section id="how" wide className="scroll-mt-4">
      <Eyebrow>How it works</Eyebrow>
      <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
        The Reverse Pitch. <span className="text-lime">Brands pitch you, not the other way round.</span>
      </h2>

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative rounded-card border border-ink-4 bg-ink-2 p-5 sm:p-6">
            <span className="display tnum grid h-10 w-10 place-items-center rounded-full bg-lime text-lg text-ink">{i + 1}</span>
            <p className="display mt-5 text-2xl">{s.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-bone-2">{s.body}</p>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-[15px] text-bone-3">Meta needs about 3 to 7 days to warm up a new ad. Requests usually start coming in after that.</p>
    </Section>
  );
}
