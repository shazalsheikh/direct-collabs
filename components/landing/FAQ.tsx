import { Section, Eyebrow } from "@/components/ui";

/**
 * The real questions creators asked on WhatsApp before buying (or not buying). Each answer kills one
 * reason to say no: cost, trust, effort, or "will it work for me".
 */
const ITEMS: [string, string][] = [
  [
    "Who pays for the ads?",
    "You do, directly to Meta from your own card, from Rs 500 a day. It never comes to us, so you are always in control of it. Our fee is separate.",
  ],
  [
    "What does the Rs 30,000 cover?",
    "One full month: your ad script, the ad setup on your profile, targeting only brand owners, daily tuning, reply scripts and WhatsApp support.",
  ],
  [
    "Can I pay in installments?",
    "Yes. Pay Rs 12,000 to start, then two more payments of Rs 12,000 during the month. Paying in full saves you Rs 6,000.",
  ],
  [
    "What if brands don't reach out?",
    "If fewer than 10 brands reach out in your first 7 days of ads, we refund everything you have paid us. You only need to film the video and keep the ad running at Rs 500 a day or more.",
  ],
  [
    "How do I know this is real?",
    "Talk to us on WhatsApp or a quick call before you pay. Look at the real brand requests on this page. Our founder runs Meta ads for brands every day, and you get the terms in writing.",
  ],
  [
    "Do I need a big following?",
    "No. It works best from about 5k followers, if you show your face in your videos and already do some collabs. Tell us about your page and we will tell you honestly if it fits.",
  ],
  ["Do I have to show my face?", "Yes, in one short video. Brands want to see the creator they are paying."],
  [
    "Are these paid collabs or barter?",
    "Every brand tells you what they sell and their budget before they message you. You decide who to reply to.",
  ],
  ["Do you take a cut of my deals?", "No. You set your rate, the brand pays you directly, and you keep 100%."],
  ["What happens after I pick a plan?", "We look at your page and message you on WhatsApp within 24 hours. Once you are in, we write your script and launch your ads."],
];

export function FAQ() {
  return (
    <Section wide>
      <Eyebrow>Questions</Eyebrow>
      <h2 className="display mt-3 text-4xl sm:text-5xl">Before you ask.</h2>
      <div className="mt-8 divide-y divide-ink-4 rounded-card border border-ink-4 bg-ink-2">
        {ITEMS.map(([q, a]) => (
          <details key={q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
              {q}
              <span className="text-xl leading-none text-bone-3 transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-bone-2">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
