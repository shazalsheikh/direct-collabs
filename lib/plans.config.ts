/**
 * The done-for-you service: the only thing sold on the landing page.
 * One month of service, paid in full or in three installments. Edit numbers here only.
 */

export type PlanKey = "full" | "installments";

export const PLAN_KEYS: readonly PlanKey[] = ["full", "installments"] as const;

export const SERVICE_PLANS: Record<
  PlanKey,
  { key: PlanKey; name: string; short: string; amount: number; count: number; total: number; schedule: string; badge?: string }
> = {
  full: {
    key: "full",
    name: "Pay in full",
    short: "Rs 30,000, one payment",
    amount: 30000,
    count: 1,
    total: 30000,
    schedule: "One payment for your month.",
    badge: "Best value · save Rs 6,000",
  },
  installments: {
    key: "installments",
    name: "Pay in 3 installments",
    short: "Rs 12,000 × 3",
    amount: 12000,
    count: 3,
    total: 36000,
    schedule: "Rs 12,000 when you start, Rs 12,000 after 10 days, and Rs 12,000 after 10 more days.",
  },
};

/** Ad spend is the creator's own money, paid straight to Meta. Shown wherever a price is. */
export const AD_SPEND = {
  minPerDay: 500,
  /** 30 days at the minimum. Used for the honest total on the math card. */
  perMonthAtMin: 15000,
  line: "Your ad budget is separate. You pay it straight to Meta from your own card. It never comes to us.",
};

export const SERVICE_GUARANTEE = {
  requests: 10,
  days: 7,
  headline: "10 brand requests in your first 7 days of ads, or your money back.",
  conditions: [
    "You film the one short video from our script.",
    "Your ad is approved by Meta and runs for 7 full days.",
    "Your ads keep running for the full 7 days, at the budget we agree with you.",
    "You ask for the refund within 14 days of launch, with your Ads Manager screenshot.",
  ],
  refund: "If fewer than 10 brands reach out, you get every rupee you paid us back.",
};

/** What the creator gets for the month. The value stack on the page reads from here. */
export const INCLUDED = [
  { title: "Your ad script", body: "A short script written for brand owners. You film it once, on your phone." },
  { title: "Ads from your own profile", body: "We set up and run Meta ads from your Instagram, so brands see you, not us." },
  { title: "Only brand owners see it", body: "Targeted at business owners and page admins in your niche and city." },
  { title: "A brand request form", body: "Brands tell you what they sell and their budget before they message you." },
  { title: "Daily tuning", body: "We adjust the budget, audience and ad every day, so the right brands keep seeing you." },
  { title: "Reply scripts", body: "What to say to quote your rate, turn down barter and close a paid deal." },
  { title: "WhatsApp support", body: "Stuck anywhere during the month? Message us and we help." },
] as const;
