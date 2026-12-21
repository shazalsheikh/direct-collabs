import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, H, UL, Contact } from "@/components/legal/LegalPage";
import { SITE } from "@/lib/site.config";
import { EARLY_BIRD, WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

export const metadata: Metadata = { title: "Terms", description: "Terms of use for DirectCollabs.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms" intro={`By buying a webinar ticket from ${SITE.name} or working with us, you agree to these terms. They are short on purpose.`}>
      <H>What we do</H>
      <p>
        {SITE.name} helps content creators get found by brand owners, so brands reach out to them directly. We run a paid live webinar on Zoom that
        explains how it works, and a done-for-you service for creators who want us to set it up. We do not sell brand deals, and we are not a talent agency.
      </p>

      <H>Webinar tickets</H>
      <UL>
        <li>
          The live webinar is on {WEBINAR.dateLabel} at {WEBINAR.timeLabel}, for about {WEBINAR.minutes} minutes, live on Zoom.
        </li>
        <li>
          {EARLY_BIRD
            ? <>The ticket costs {rs(WEBINAR.price)} for a limited number of early-bird seats. After that it costs {rs(WEBINAR.regularPrice)}.</>
            : <>The ticket costs {rs(WEBINAR.price)}.</>}
        </li>
        <li>You pay by JazzCash, Easypaisa or bank transfer and upload the payment screenshot on this website.</li>
        <li>Your seat is confirmed after we match your screenshot with the payment. Then we add you to the WhatsApp group, where we share the Zoom link.</li>
        <li>If a screenshot doesn&apos;t match a real payment, no seat is given.</li>
        <li>The session is live. There is no recording.</li>
        <li>Please don&apos;t share the Zoom link or the WhatsApp group link. They are for paid attendees only.</li>
        {WEBINAR.creditTowardService && (
          <li>If you join our done-for-you service after the webinar, the {rs(WEBINAR.price)} you paid comes off the service price.</li>
        )}
      </UL>
      {WEBINAR.ticketRefund && (
        <p>
          Refunds are explained on the{" "}
          <Link href="/refund-policy" className="text-bone underline underline-offset-4">
            refund policy
          </Link>{" "}
          page.
        </p>
      )}

      <H>The done-for-you service</H>
      <UL>
        <li>Joining the service is optional. The webinar does not commit you to anything else.</li>
        <li>If you join, the plan, the price, the refund terms and how long we work together are agreed with you in writing on WhatsApp before you pay anything.</li>
      </UL>

      <H>No income promise</H>
      <p>
        We teach and set up a way for brand owners to reach you. Whether they hire you depends on your content, your followers, your rate and how fast you reply. Nothing
        on this site, in the webinar or in our marketing is a guarantee of brand deals or earnings. Brand requests shown on the site are real examples with contact details
        hidden.
      </p>

      <H>Your deals are yours</H>
      <UL>
        <li>Brand owners deal with you directly. We take no percentage of your deals.</li>
        <li>Any agreement you make with a brand is between you and that brand. You are responsible for delivering the work, for your content and for your own taxes.</li>
      </UL>

      <H>Your account</H>
      <p>
        You stay the owner of your Instagram account and are responsible for following Instagram&apos;s rules. Instagram can limit or restrict accounts. We are not
        affiliated with Instagram, Meta or Zoom, and are not responsible for their decisions.
      </p>

      <H>Liability</H>
      <p>
        To the extent the law allows, our liability for any claim is limited to the amount you paid us. We are not liable for lost income, account restrictions or
        decisions you make in your dealings with brands.
      </p>

      <H>Law and changes</H>
      <p>
        These terms are governed by the laws of Pakistan. We may update them and the date at the top will change. What we agreed with you in writing applies to your work
        with us.
      </p>

      <H>Contact</H>
      <Contact />
      <p>
        {SITE.legal.entity}, {SITE.legal.city}.
      </p>
    </LegalPage>
  );
}
