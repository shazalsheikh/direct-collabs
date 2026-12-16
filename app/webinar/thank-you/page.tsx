import type { Metadata } from "next";
import { WEBINAR, calendarLink } from "@/lib/webinar.config";
import { whatsappLink } from "@/lib/site.config";
import { Wrap } from "@/components/lp/ui";
import { Countdown } from "@/components/webinar/Countdown";
import { PurchaseFire } from "@/components/webinar/PurchaseFire";

export const metadata: Metadata = { title: "You're in", robots: { index: false, follow: false } };

/** Step 3: confirmation. Fires Purchase, gets her into the WhatsApp group and her calendar. */
export default function WebinarThankYou() {
  const wa = whatsappLink(`Hi! I just paid for the ${WEBINAR.dateShort} live Zoom and uploaded my screenshot.`);
  const join = WEBINAR.groupLink || wa;

  return (
    <div className="lp min-h-screen bg-paper pb-16 text-navy">
      <div className="bg-navy text-white">
        <Wrap className="max-w-xl py-10 text-center sm:py-14">
          <p className="text-5xl" aria-hidden="true">
            🎉
          </p>
          <h1 className="display mt-4 text-[2.6rem] leading-[1] sm:text-6xl">
            You&apos;re in<span className="text-lime">!</span>
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-white/75">
            We got your screenshot. We check every payment and confirm your seat on WhatsApp within a few hours.
          </p>
          <PurchaseFire />
          <div className="mt-7 flex justify-center">
            <Countdown />
          </div>
        </Wrap>
      </div>

      <Wrap className="max-w-xl pt-8">
        <p className="text-center text-[13px] font-bold uppercase tracking-[0.2em] text-rose">Don&apos;t close this page yet</p>
        <ol className="mt-5 space-y-3">
          <li className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[17px] font-bold">1. {WEBINAR.groupLink ? "Join the WhatsApp group" : "Say hi on WhatsApp"}</p>
            <p className="mt-1 text-[15px] text-muted">The Zoom link, reminders and your bonus come here.</p>
            {join && (
              <a
                href={join}
                target="_blank"
                rel="noopener"
                className="mt-4 flex min-h-13 items-center justify-center gap-2 rounded-pill bg-[#25D366] text-[16px] font-bold text-white active:scale-[0.98]"
              >
                {WEBINAR.groupLink ? "Join the WhatsApp group" : "Message us on WhatsApp"} →
              </a>
            )}
          </li>
          <li className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[17px] font-bold">2. Put it in your calendar</p>
            <p className="mt-1 text-[15px] text-muted">
              {WEBINAR.dateLabel}, {WEBINAR.timeLabel}. Set it now so you don&apos;t forget.
            </p>
            <a
              href={calendarLink()}
              target="_blank"
              rel="noopener"
              className="mt-4 flex min-h-13 items-center justify-center rounded-pill border border-navy text-[16px] font-bold active:scale-[0.98]"
            >
              Add to Google Calendar
            </a>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5">
            <p className="text-[17px] font-bold">3. Bring one question</p>
            <p className="mt-1 text-[15px] text-muted">The thing that&apos;s stopping you from getting paid collabs right now. I&apos;ll answer it live.</p>
          </li>
        </ol>
      </Wrap>
    </div>
  );
}
