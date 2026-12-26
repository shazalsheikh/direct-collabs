import type { Metadata } from "next";
import { WEBINAR } from "@/lib/webinar.config";
import { waSend, whatsappLink } from "@/lib/site.config";
import { PurchaseFire } from "@/components/webinar/PurchaseFire";
import { asap, poppins } from "@/components/webinar/fonts";

export const metadata: Metadata = {
  title: "You're in",
  robots: { index: false, follow: false },
};

/**
 * Step 3: confirmation, built to fit one phone screen with no scrolling:
 * you're in -> three things -> join the WhatsApp group -> "you did".
 * PurchaseFire sends the browser Purchase (same event_id as the server one).
 */
export default function WebinarThankYou() {
  const wa = whatsappLink(
    `Hi! I just paid for the ${WEBINAR.dateShort} live class and uploaded my screenshot.`,
  );
  const join = WEBINAR.groupLink || wa;
  const day = WEBINAR.dateLabel.replace("Sunday, ", "");
  // Opens WhatsApp with the link ready to forward. No seat number: the count is kept private.
  const share = waSend(
    `I just booked this live class for creators: how to get brands to DM you for paid collabs. ${WEBINAR.dateShort}, ${WEBINAR.timeLabel}. Seats are limited. directcollabs.online`,
  );

  return (
    <div
      className={`lp ${asap.variable} ${poppins.variable} flex min-h-svh flex-col justify-center bg-[radial-gradient(120%_60%_at_50%_0%,#f7c3d4_0%,#fde8ef_40%,#ffffff_75%)] font-poppins text-navy`}
    >
      <main className="mx-auto w-full max-w-[480px] px-5 py-6 text-center">
        <h1 className="font-asap text-[24px] leading-[30px] font-extrabold uppercase italic sm:text-[32px] sm:leading-[40px]">
          🎉 You&apos;re in. Your seat for{" "}
          <span className="text-rose">{day}</span> is booked.
        </h1>
        <p className="mt-2 text-[14px] leading-[21px] text-navy/70">
          We check your payment and confirm on WhatsApp within a few hours.
        </p>
        <PurchaseFire />

        <h2 className="mt-6 font-asap text-[20px] font-bold tracking-[1.5px] uppercase">
          Three <span className="text-rose">things</span>
        </h2>
        <ul className="mt-2 space-y-1 text-[15px] leading-[22px]">
          <li>
            <strong>Show up live.</strong> There&apos;s no recording.
          </li>
          <li>
            <strong>Bring one question.</strong> I&apos;ll answer it live.
          </li>
          <li>
            <strong>Join 5 minutes early.</strong>
          </li>
        </ul>

        <h2 className="mt-6 font-asap text-[20px] font-bold tracking-[1.5px] uppercase">
          Join the <span className="text-[#1faa53]">WhatsApp</span> group
        </h2>
        <p className="mt-1 text-[14px] leading-[21px] text-navy/70">
          The Zoom link and reminders go out here first.
        </p>
        {join && (
          <p className="mt-3 text-[15px] font-bold text-[#1faa53]">
            Tap the button to join{" "}
            <span className="inline-block motion-safe:animate-bounce" aria-hidden="true">
              👇
            </span>
          </p>
        )}
        {join && (
          <a
            href={join}
            target="_blank"
            rel="noopener"
            className="mt-1.5 inline-flex w-full max-w-[335px] items-center justify-center rounded-[50px] bg-[#1faa53] px-6 py-4 font-sans text-[16px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(31,170,83,0.7)] active:scale-[0.98]"
          >
            {WEBINAR.groupLink
              ? "👉 Join the WhatsApp group"
              : "Message us on WhatsApp"}
          </a>
        )}

        <p className="mt-7 font-asap text-[19px] leading-[25px] font-bold uppercase">
          Most creators who saw the ad <span className="text-rose">never</span>{" "}
          made it here.
        </p>
        <p className="mt-1 font-asap text-[24px] font-extrabold text-rose uppercase">
          You did.
        </p>
        <p className="mt-3 text-[14px] font-semibold">
          ✨ See you {WEBINAR.dateShort},{" "}
          {WEBINAR.timeLabel.replace(" (PKT)", "")} ✨
        </p>
        <a
          href={share}
          target="_blank"
          rel="noopener"
          className="mt-3 inline-flex min-h-10 items-center text-[13px] font-semibold text-rose underline underline-offset-4"
        >
          Know a creator who needs this? Send it to her →
        </a>
      </main>
    </div>
  );
}
