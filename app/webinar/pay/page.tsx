import type { Metadata } from "next";
import Link from "next/link";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { Wrap } from "@/components/lp/ui";
import { PayForm } from "@/components/webinar/PayForm";
import { ViewTracker } from "@/components/webinar/ViewTracker";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";

export const metadata: Metadata = { title: "Lock your seat", robots: { index: false, follow: false } };

/** Step 2 of the webinar funnel: pay by JazzCash, Easypaisa or bank, upload the screenshot. */
export default function WebinarPay() {
  return (
    <div className="lp min-h-screen bg-paper pb-24 text-navy">
      <ViewTracker event="InitiateCheckout" />
      <div className="bg-navy text-white">
        <Wrap className="max-w-xl py-8 sm:py-10">
          <Link href="/" className="text-[14px] text-white/60 hover:text-white">
            ← Back
          </Link>
          <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.2em] text-lime">Almost in · one last step</p>
          <h1 className="display mt-2 text-[2.4rem] leading-[1] sm:text-5xl">Your seat isn&apos;t locked yet.</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-white/75">
            Send <strong className="text-white">{rs(WEBINAR.price)}</strong>, upload the screenshot, done. Takes 2 minutes.
          </p>
          <p className="mt-4 inline-flex flex-wrap gap-x-3 gap-y-1 rounded-2xl bg-white/8 px-4 py-3 text-[14px] ring-1 ring-white/12">
            <span>📅 {WEBINAR.dateLabel}</span>
            <span>⏰ {WEBINAR.timeLabel}</span>
            <span>🎥 Live on {WEBINAR.platform}</span>
          </p>
        </Wrap>
      </div>
      <Wrap className="max-w-xl pt-8">
        <PayForm />
        {WEBINAR.ticketRefund && (
          <p className="mt-6 rounded-2xl bg-blush/70 px-5 py-4 text-[15px] leading-relaxed">
            🛡️ <strong>Zero risk.</strong> Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp us after the session and get it back.
          </p>
        )}
      </Wrap>
      <WhatsAppFloat />
    </div>
  );
}
