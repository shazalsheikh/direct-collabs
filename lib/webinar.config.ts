/**
 * The live webinar (class). Every date, price and payment detail on /, /webinar/pay and
 * /webinar/thank-you reads from here. Edit this file only.
 */

export const WEBINAR = {
  /**
   * Stored on every registration, so the next webinar's sign-ups stay separate in /admin.
   * Kept as "2026-12-27" after the class moved to 3 Jan: the people who already booked keep their
   * seats and stay in the seat count. Change it only for a brand-new webinar.
   */
  id: "2026-12-27",
  title: "How to get brands to DM you for paid collabs",
  /** Start time with the Pakistan offset, so the countdown is right on every phone. */
  startsAt: "2027-01-03T20:30:00+05:00",
  minutes: 60,
  dateLabel: "Sunday, 3 January",
  dateShort: "Sun 3 Jan",
  timeLabel: "8:30 PM (PKT)",
  /** Shown in the hero chip, the link preview and the terms. Zoom Pro holds 100 people; add Large Meetings for more. */
  platform: "Live on Zoom",

  /**
   * Early-bird. Tested Rs 999 on 21-22 Dec: payments fell from ~24% to ~5% of form fills, so back to 499 on 22 Dec.
   * 499 sold out 29 Dec (then Rs 999). 30 Dec 2026: early-bird reopened at Rs 799.
   * 2 Jan 2027: 799 sold out (150 taken); back to Rs 499 for the last day and a half.
   */
  price: 499,
  /**
   * Prices people may have seen earlier (old pages, old reminders). A receipt for one of these goes to
   * "to verify" in /admin instead of being blocked, so you decide by hand.
   */
  oldPrices: [799, 999],
  /** Shown struck through while `price` is lower (early-bird). Equal to `price`: no strike, no "Early-bird" anywhere. */
  regularPrice: 999,
  /**
   * Total seats sold at the early-bird price. The site counts seats taken live and shows
   * "Only N early-bird seats left"; at 0 every price switches to `regularPrice` by itself.
   * 29 Dec 2026: set to seats taken at push time + 3 ("Only 3 left", then Rs 999).
   * 30 Dec 2026: 135 taken; set to 150 (15 early-bird seats at Rs 799). Raise it to open more.
   * 2 Jan 2027: 150 taken; set to 200 (50 early-bird seats at Rs 499).
   */
  earlyBirdSeats: 200,

  /** The ticket price is taken off the DirectCollabs service fee if you join after the webinar. */
  creditTowardService: true,
  /**
   * Money-back promise ("Not worth it? Full money back."). Removed from the site on 25 Dec 2026.
   * true shows it again everywhere. Tickets bought before 25 Dec keep the promise (see /refund-policy).
   */
  ticketRefund: false,
  /** Replaces the refund (25 Dec 2026): "Not happy? Join the next webinar free." No money back. */
  nextWebinarFree: true,

  /**
   * Where confirmed attendees go. Paste the WhatsApp group invite link here (https://chat.whatsapp.com/...).
   * Empty: the thank-you page shows a "Message us on WhatsApp" button instead.
   */
  groupLink: "https://chat.whatsapp.com/BU4mat7aA59K598nfnpCYR",
};

/** True while the ticket sells below the regular price: shows the struck-through price and "Early-bird". */
export const EARLY_BIRD = WEBINAR.regularPrice > WEBINAR.price;

/** The not-happy promise used on the landing page, pay page and admin reminder (with its emoji). Null hides it everywhere. */
export const NOT_HAPPY = WEBINAR.nextWebinarFree ? "🔁 Not happy? Join the next webinar free." : null;

/** Payment accounts shown on /webinar/pay, each with a Copy button. */
export const WEBINAR_PAY = [
  { method: "JazzCash or Easypaisa", title: "Shazal Ahmed Ali", number: "03000132773", display: "0300 0132773" },
  { method: "Allied Bank", title: "Shazal Ahmed Ali", number: "10490010116706030016", display: "1049 0010 1167 0603 0016" },
] as const;

/** One-tap follower ranges on the payment form. Helps you spot who can afford the service later. */
export const WEBINAR_FOLLOWERS = ["Under 5k", "5k to 10k", "10k to 30k", "30k to 100k", "100k or more"] as const;

export const WEBINAR_END = new Date(new Date(WEBINAR.startsAt).getTime() + WEBINAR.minutes * 60_000).toISOString();

/** Google Calendar "add event" link for the thank-you page. */
export function calendarLink() {
  const f = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `Live class: ${WEBINAR.title}`,
    dates: `${f(WEBINAR.startsAt)}/${f(WEBINAR_END)}`,
    details: "DirectCollabs live class on Zoom. The link comes to your WhatsApp on the day.",
    location: "Zoom (link on WhatsApp)",
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}
