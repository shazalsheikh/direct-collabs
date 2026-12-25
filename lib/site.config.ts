/**
 * Site-wide identity, contact and feature flags.
 * Everything that is not an offer or proof number lives here.
 */

export const SITE = {
  name: "DirectCollabs",
  domain: "directcollabs.pk",
  // TODO: replace with the final Netlify / custom domain URL before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://directcollabs.pk",
  description:
    "We help content creators in Pakistan get direct brand deals. Brand owners reach out to you, you pick who to work with, and you keep your full fee. No agency, no cut.",
  owner: {
    name: "Sheikh Shazal",
    instagram: "shk.shazal",
    instagramUrl: "https://instagram.com/shk.shazal",
    agency: "Revzo",
    // Toggle the "Sajawal.School, 67,000+ students" line in the About block.
    showSchoolLine: false,
    schoolLine: "Also behind Sajawal.School, 67,000+ students.",
    // Portrait shown in the About block. Resized to 506x900 JPEG in public/about/.
    // Hidden when empty.
    photo: "/about/shazal.jpg" as string,
  },
  // Digits only, country code first. Read from env so it never lands in git.
  // TODO: set NEXT_PUBLIC_WHATSAPP_NUMBER in Netlify before launch.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  supportEmail: "", // TODO: set a real mailbox on your own domain. Empty hides the email line on the legal pages.
  course: {
    language: "Roman Urdu",
    durationLabel: "about 2 hours",
  },
  flags: {
    // The site takes applications now, not payments. false closes /checkout and the checkout APIs
    // (they redirect or return 410). Past orders, /thank-you and /access links keep working.
    // Off: the training program is no longer sold. The landing page sells the service through the lead form.
    checkoutOpen: false,
    // Thank-you page "Want it done for you?" card.
    showDoneForYou: false,
    // When true, /access shows an external invite link instead of the embedded player.
    // Set COURSE_INVITE_URL in Netlify (for example your Thinkific course link) and the course page shows
    // an "Open the course" button to it instead of an embedded video.
    externalInvite: Boolean(process.env.COURSE_INVITE_URL),
    externalInviteUrl: process.env.COURSE_INVITE_URL ?? "",
  },
  legal: {
    entity: "DirectCollabs", // TODO: registered business name if any
    city: "Islamabad, Pakistan",
    lastUpdated: "2026-12-25",
  },
} as const;

/**
 * WhatsApp chat link with a prefilled message. Uses api.whatsapp.com/send, not wa.me:
 * wa.me redirects and breaks emojis in the text (they arrive as "�").
 * No number = WhatsApp asks who to send it to (used for "share with a friend").
 */
export function waSend(message: string, number?: string) {
  return `https://api.whatsapp.com/send?${number ? `phone=${number}&` : ""}text=${encodeURIComponent(message)}`;
}

/** Prefilled chat with our own number. Returns "" when no number is set. */
export function whatsappLink(message: string, number = SITE.whatsappNumber) {
  if (!number) return "";
  return waSend(message, number);
}
