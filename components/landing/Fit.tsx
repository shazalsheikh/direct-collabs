import { Section, Eyebrow } from "@/components/ui";

/** Who this is for. Saying no to the wrong creators makes the right ones trust us more. */
const YES = [
  "You have about 5k followers or more",
  "You show your face in your videos",
  "You already do some collabs and want paid ones",
  "You can reply to brands quickly on WhatsApp",
];
const NO = [
  "Faceless or voiceover-only pages",
  "You want income guaranteed without doing any work",
  "You are not ready to invest in your page yet",
];

export function Fit() {
  return (
    <Section tone="ink-2" wide>
      <Eyebrow>Is this for you?</Eyebrow>
      <h2 className="display mt-3 text-4xl sm:text-5xl">This isn&apos;t for everyone.</h2>
      <p className="mt-3 max-w-2xl text-bone-2">We look at every page before we start, because this only works for creators who are serious.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-card border-2 border-lime bg-ink p-6">
          <p className="display text-2xl">A good fit</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {YES.map((x) => (
              <li key={x} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card border border-ink-4 bg-ink p-6">
          <p className="display text-2xl text-bone-2">Not a fit</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-bone-2">
            {NO.map((x) => (
              <li key={x} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bone-3" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
