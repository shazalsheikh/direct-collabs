/** Webinar copy shared by the landing page and the payment page. Simple English: short words, short lines. */

export const COVER = [
  "Why brands ignore you (it's not your followers)",
  "The Reverse Pitch: how to make brand owners DM you first",
  "Live demo: real brand requests coming in, on screen",
  "Which Pakistani brands pay creators, and how much",
  "How to quote your rate so brands say yes",
  "The 3 barter traps that keep you working for free",
  "How creators with 5k to 50k followers get paid collabs",
  "Live Q&A. Ask me anything, even “is this a scam?”",
  "Your exact next step, so you know what to do this week",
];

/** Delivered at the end of the class. Already promised before the revamp. */
export const BONUS = "My creator rate card. What to charge for a reel, a story and a post. Yours to keep.";

/**
 * The three real brand requests (lead-form screenshots, contact details blurred) in /public/proof.
 * Used as the hero "inbox" and the proof strip, so every number on the page points to a real request.
 */
export const REQUESTS = [
  { brand: "Jewellery brand", budget: "Rs 100k+", src: "/proof/lead-11-nov.jpg", when: "11 Nov" },
  { brand: "Clothing brand", budget: "Rs 20k – 40k", src: "/proof/lead-12-nov.jpg", when: "12 Nov" },
  { brand: "Makeup & skincare brand", budget: "Rs 20k – 40k", src: "/proof/lead-13-nov.jpg", when: "13 Nov" },
] as const;
