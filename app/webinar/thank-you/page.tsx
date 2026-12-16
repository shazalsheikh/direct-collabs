import type { Metadata } from "next";
import { WEBINAR, calendarLink } from "@/lib/webinar.config";
import { whatsappLink } from "@/lib/site.config";
import { Countdown } from "@/components/webinar/Countdown";
import { PurchaseFire } from "@/components/webinar/PurchaseFire";
import { asap, poppins } from "@/components/webinar/fonts";

export const metadata: Metadata = { title: "You're in", robots: { index: false, follow: false } };

const FADE = "bg-[radial-gradient(75%_55%_at_50%_0%,#fbd9e4_0%,#fff6f8_45%,#ffffff_80%)]";

/**
 * Step 3: confirmation, in the same structure as the best-selling Pakistani webinar funnels:
 * you're in -> three things (show up live, bring a question, join early) -> WhatsApp group -> "you did".
 * Fires Purchase, and adds a calendar button so more buyers actually show up.
 */
export default function WebinarThankYou() {
  const wa = whatsappLink(`Hi! I just paid for the ${WEBINAR.dateShort} live Zoom and uploaded my screenshot.`);
  const join = WEBINAR.groupLink || wa;
  const day = WEBINAR.dateLabel.replace("Sunday, ", "");

  return (
    <div className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white pb-16 font-poppins text-navy`}>
      <header className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-12">
        <div className="mx-auto max-w-[585px] px-5 pt-12 text-center">
          <p className="text-5xl" aria-hidden="true">
            🎉
          </p>
          <h1 className="mt-4 font-asap text-[30px] leading-[39px] font-extrabold uppercase italic sm:text-[44px] sm:leading-[54px]">
            You&apos;re in. Your seat for <span className="text-rose">{day}</span> is booked.
          </h1>
          <p className="mt-4 text-[16px] leading-[25px] text-navy/70">We check every payment and confirm your seat on WhatsApp within a few hours.</p>
          <PurchaseFire />
          <div className="mt-7 flex justify-center">
            <Countdown tone="light" />
          </div>
        </div>
      </header>

      <section className={`${FADE} py-14`}>
        <div className="mx-auto max-w-[585px] px-5 text-center">
          <h2 className="font-asap text-[30px] leading-[39px] font-bold tracking-[1.5px] uppercase">
            Three <span className="text-rose">things</span>
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-[27px]">
            <p>
              <strong>Show up live.</strong> There&apos;s no recording. The Q&amp;A is the whole point.
            </p>
            <p>
              <strong>Come with one question.</strong> I&apos;ll answer it honestly, even if the answer is &quot;this isn&apos;t for you&quot;.
            </p>
            <p>
              <strong>Join 5 minutes early.</strong>
            </p>
          </div>
          <a
            href={calendarLink()}
            target="_blank"
            rel="noopener"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-[50px] border-2 border-navy px-6 text-[15px] font-bold"
          >
            📅 Add it to my calendar
          </a>
        </div>
      </section>

      <section className={`${FADE} py-14`}>
        <div className="mx-auto max-w-[585px] px-5 text-center">
          <h2 className="font-asap text-[30px] leading-[39px] font-bold tracking-[1.5px] uppercase">
            Join the <span className="text-[#1faa53]">WhatsApp</span> group
          </h2>
          <p className="mt-5 text-[17px] leading-[27px]">Everyone attending gets added here.</p>
          <p className="mt-2 text-[17px] leading-[27px]">The Zoom link, reminders and updates go out in this group first.</p>
          {join && (
            <a
              href={join}
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex w-full max-w-[335px] items-center justify-center gap-2 rounded-[50px] bg-[#1faa53] px-6 py-4 font-sans text-[16px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(37,211,102,0.7)] active:scale-[0.98]"
            >
              {WEBINAR.groupLink ? "Join the WhatsApp group" : "Message us on WhatsApp"}
            </a>
          )}
        </div>
      </section>

      <section className="px-5 pt-12 text-center">
        <p className="font-asap text-[26px] leading-[34px] font-bold uppercase">
          Most creators who saw the ad <span className="text-rose">never</span> made it here.
        </p>
        <p className="mt-3 font-asap text-[30px] font-extrabold text-rose uppercase">You did.</p>
        <p className="mt-6 text-[17px] font-semibold">✨ See you on {WEBINAR.dateLabel} ✨</p>
      </section>
    </div>
  );
}
