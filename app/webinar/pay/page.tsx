import type { Metadata } from "next";
import Link from "next/link";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { PayForm } from "@/components/webinar/PayForm";
import { ViewTracker } from "@/components/webinar/ViewTracker";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { Countdown } from "@/components/webinar/Countdown";
import { SeatsLeft } from "@/components/webinar/SeatsLeft";
import { COVER } from "@/components/webinar/content";
import { asap, poppins } from "@/components/webinar/fonts";

export const metadata: Metadata = { title: "Lock your seat", robots: { index: false, follow: false } };

/**
 * Step 2 of the webinar funnel: price + real urgency, pay by JazzCash / Easypaisa / bank, upload the
 * screenshot, then a reminder of what she gets for anyone still hesitating. Same look as the landing page.
 * The WhatsApp button stays here on purpose: this is where payment questions come up.
 */
export default function WebinarPay() {
  return (
    <div className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white pb-24 font-poppins text-navy`}>
      <ViewTracker event="InitiateCheckout" />

      <header className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-10">
        <div className="mx-auto max-w-[585px] px-5 text-center">
          <div className="flex items-center justify-between border-b border-rose/15 py-5">
            <Link href="/" className="text-[14px] text-muted hover:text-navy">
              ← Back
            </Link>
            <span className="text-[13px] font-semibold tracking-[1.2px] text-rose uppercase">Almost done · one last step</span>
          </div>

          <h1 className="mt-8 font-asap text-[30px] leading-[39px] font-extrabold uppercase sm:text-[44px] sm:leading-[54px]">
            Your seat isn&apos;t <span className="text-rose">locked</span> yet
          </h1>
          <p className="mt-3 text-[17px] leading-[25.5px] font-medium text-navy/75">Send {rs(WEBINAR.price)}, upload the screenshot, done. Takes 2 minutes.</p>

          {/* Price box */}
          <div className="mt-7 rounded-3xl border-2 border-rose/40 bg-white px-5 py-5 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)]">
            <p className="font-asap text-[26px] leading-tight font-extrabold uppercase sm:text-[30px]">
              {rs(WEBINAR.price)} only <span className="text-rose">|</span> <s className="text-[20px] font-bold text-muted">{rs(WEBINAR.regularPrice)}</s>
            </p>
            <SeatsLeft className="mt-2 text-[15px] font-medium" />
          </div>

          {/* Real countdown to the session, not a resetting timer */}
          <p className="mt-6 text-[13px] font-semibold tracking-[1.2px] text-muted uppercase">Live session starts in</p>
          <div className="mt-3 flex justify-center">
            <Countdown tone="light" />
          </div>
          <p className="mt-4 text-[15px] font-bold tracking-[1px] uppercase">
            {WEBINAR.dateLabel} · {WEBINAR.timeLabel}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[585px] px-5 pt-4">
        <PayForm />

        {/* For anyone still deciding: what the Rs 499 gets her */}
        <section className="mt-14 text-center">
          <h2 className="font-asap text-[28px] leading-[36px] font-bold">
            What you get for <span className="text-rose">{rs(WEBINAR.price)}</span>
          </h2>
          <ul className="mt-6 space-y-3 text-left">
            {COVER.map((c) => (
              <li key={c} className="flex gap-3 text-[16px] leading-[24px] font-medium">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose text-[12px] text-white" aria-hidden="true">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </section>

        {WEBINAR.ticketRefund && (
          <p className="mt-10 rounded-2xl border-2 border-dashed border-rose/40 bg-white px-5 py-4 text-[16px] leading-relaxed font-medium">
            🛡️ <strong>Zero risk.</strong> Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp us after the session and get it back.
          </p>
        )}
      </main>
      <WhatsAppFloat />
    </div>
  );
}
