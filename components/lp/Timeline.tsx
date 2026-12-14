import { Block, Kicker, Title } from "./ui";

/** What happens after she picks a plan. Removes the fear of the unknown before paying upfront. */
const STEPS = [
  { when: "Day 0", title: "You pick a plan", body: "We message you on WhatsApp within 24 hours, answer your questions, and you pay. In full, or the first Rs 12,000." },
  { when: "Day 1 to 2", title: "We write your script", body: "A short script made for brand owners in your niche, plus your ad and brand-request form." },
  { when: "Day 3", title: "You film one video", body: "On your phone. One take is fine. Send it to us on WhatsApp." },
  { when: "Day 4 to 5", title: "Your ads go live", body: "From your own profile, shown only to brand owners. Your 7-day guarantee starts here." },
  { when: "Every day after", title: "Brands reach out", body: "Requests land in your Meta account. You reply and close. We tune the ads daily." },
];

export function Timeline() {
  return (
    <Block tone="sand">
      <Kicker>After you pay</Kicker>
      <Title accent="Live in about 5 days.">Here&apos;s exactly what happens.</Title>
      <ol className="relative mt-10 space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-line md:space-y-0 md:before:hidden md:grid md:grid-cols-5 md:gap-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:block">
            <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
            <div className="rounded-2xl border border-line bg-white p-5 md:mt-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-rose">{s.when}</p>
              <p className="mt-1 text-lg font-semibold text-navy">{s.title}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Block>
  );
}
