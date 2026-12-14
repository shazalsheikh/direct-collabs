import { Block, Kicker, Title } from "./ui";

/** The four steps, with how little she has to do. */
const STEPS = [
  { title: "We write your script", body: "A short script made for brand owners. You film one video on your phone." },
  { title: "We run ads from your profile", body: "Shown only to business owners and page admins in your niche and city." },
  { title: "Brands send requests", body: "Each one tells you what they sell and their budget, in your Meta account." },
  { title: "You close the deal", body: "Reply on WhatsApp, quote your rate, keep 100%. We tune the ads every day." },
];

export function How() {
  return (
    <Block id="how" tone="sand">
      <Kicker>How it works</Kicker>
      <Title accent="Your part is one video.">Four steps.</Title>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
            <p className="mt-4 text-lg font-semibold text-navy">{s.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[14px] text-muted">Meta needs about 3 to 7 days to warm up a new ad. Requests usually start after that.</p>
    </Block>
  );
}
