import type { Metadata } from "next";
import { LegalPage, H, UL, Contact } from "@/components/legal/LegalPage";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

export const metadata: Metadata = { title: "Refund policy", description: "How refunds work at DirectCollabs.", alternates: { canonical: "/refund-policy" } };

/**
 * Webinar refund rules. Matches the "Zero risk" promise on the landing and payment pages
 * (WEBINAR.ticketRefund in lib/webinar.config.ts). The old service guarantee page is in git tag service-page-v1.
 */
export default function RefundPolicy() {
  const p = rs(WEBINAR.price);
  return (
    <LegalPage title="Refund policy" intro={WEBINAR.ticketRefund ? `Show up. If the webinar wasn't worth ${p}, you get it back.` : undefined}>
      <H>Webinar ticket</H>
      {WEBINAR.ticketRefund ? (
        <UL>
          <li>Attend the live session on {WEBINAR.dateLabel}.</li>
          <li>If you feel it wasn&apos;t worth {p}, WhatsApp us within 7 days after the session.</li>
          <li>We send the full {p} back to the JazzCash, Easypaisa or bank account you paid from. No questions asked.</li>
          <li>The refund is for people who attend the live session.</li>
        </UL>
      ) : (
        <p>Webinar tickets are not refundable.</p>
      )}

      <H>If we can&apos;t match your payment</H>
      <p>If your screenshot doesn&apos;t match a payment we received, we message you on WhatsApp to sort it out before the session.</p>

      <H>The done-for-you service</H>
      <p>The refund terms for the service are agreed with you in writing on WhatsApp before you pay.</p>

      <H>How to ask for a refund</H>
      <Contact />
    </LegalPage>
  );
}
