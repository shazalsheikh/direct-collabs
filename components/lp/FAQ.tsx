import { Block, Kicker, Title } from "./ui";

/** The questions real creators asked on WhatsApp before deciding. Straight answers only. */
const ITEMS: [string, string][] = [
  ["Who pays for the ads?", "You do, straight to Meta from your own card. We agree the daily budget with you before launch. It never comes to us."],
  ["What does the Rs 30,000 cover?", "One full month: your ad script, the ad setup on your profile, targeting only brand owners, daily tuning, reply scripts and WhatsApp support."],
  ["Can I pay in installments?", "Yes. Rs 12,000 when you start, Rs 12,000 after 10 days, and Rs 12,000 after 10 more days. Paying in full saves you Rs 6,000."],
  ["What will I spend in total in the first month?", "Our fee of Rs 30,000, plus your ad budget, which you pay straight to Meta. We agree the budget with you before launch, so there are no surprises."],
  ["What if brands don't reach out?", "You get every rupee you paid us back. If fewer than 10 brands reach out in your first 7 days of ads, send us your Ads Manager screenshot and we refund you. You only need to film the video and keep your ads running for the 7 days."],
  ["How do I know this is real?", "Talk to us on WhatsApp or a quick call before you pay. See the real brand requests on this page. You get the terms in writing before you pay anything."],
  ["Is this for me?", "It works best from about 5k followers, if you show your face in your videos and already do some collabs. Tell us about your page and we will tell you honestly."],
  ["Are these paid collabs or barter?", "Every brand tells you what they sell and their budget before they message you. You decide who to reply to."],
  ["Do you take a cut of my deals?", "No. You set your rate, the brand pays you directly, and you keep 100%."],
];

export function FAQ() {
  return (
    <Block tone="sand">
      <Kicker>Questions</Kicker>
      <Title>Straight answers.</Title>
      <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white">
        {ITEMS.map(([q, a]) => (
          <details key={q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold text-navy marker:content-none [&::-webkit-details-marker]:hidden">
              {q}
              <span className="text-xl leading-none text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Block>
  );
}
