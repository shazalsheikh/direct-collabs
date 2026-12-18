import type { Metadata } from "next";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { PayForm } from "@/components/webinar/PayForm";
import { ViewTracker } from "@/components/webinar/ViewTracker";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { SeatsLeft } from "@/components/webinar/SeatsLeft";
import { BONUS, COVER } from "@/components/webinar/content";
import { asap, poppins } from "@/components/webinar/fonts";
import {
  PayBack,
  PayProgress,
  PayStepProvider,
  StepOnly,
} from "@/components/webinar/PayStep";

export const metadata: Metadata = {
  title: "Lock your seat",
  robots: { index: false, follow: false },
};

/**
 * Steps 1 and 2 of 3 (details, then pay + upload; step 3 is joining the group on the thank-you page). Built for someone who has never paid online for a class:
 * progress bar -> what she's buying (one small card) -> send money (with "how to send" help)
 * -> upload + 3 fields -> the money-back promise -> a short "what you get" for anyone still unsure.
 * No countdown: "10 days left" says "no rush" at the moment of paying. The real urgency is the seat count.
 * The WhatsApp button stays here on purpose: this is where payment questions come up.
 */
export default function WebinarPay() {
  return (
    <PayStepProvider>
      <div
        className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white pb-24 font-poppins text-navy`}
      >
        <ViewTracker event="InitiateCheckout" />

        <header className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-8">
          <div className="mx-auto max-w-[585px] px-5">
            <div className="flex items-start justify-between gap-4 pt-3">
              <PayBack />
              <div className="w-[62%] pt-3">
                <PayProgress />
              </div>
            </div>

            <h1 className="mt-7 text-center font-asap text-[34px] leading-[38px] font-extrabold uppercase sm:text-[46px] sm:leading-[52px]">
              Almost there. <span className="text-rose">Lock your seat.</span>
            </h1>
            <p className="mt-3 text-center text-[17px] leading-[25px] font-medium text-navy/75">
              Send {rs(WEBINAR.price)}. Upload the screenshot.
              <br />
              Done in 2 minutes.
            </p>

            {/* What she's buying: the promise, when, the price with its reason, then the value stack (approved COVER lines). */}
            <div className="mt-6 rounded-3xl border-2 border-rose/30 bg-white px-5 py-4 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)]">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[12px] font-bold tracking-[1.2px] text-rose uppercase">
                    🔴 Live on Zoom · {WEBINAR.minutes} min
                  </p>
                  <p className="mt-1 text-[16px] leading-[21px] font-bold">
                    Get brand owners to message you first
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold text-rose">
                    With a budget. Not barter.
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    {WEBINAR.dateShort} ·{" "}
                    {WEBINAR.timeLabel.replace(" (PKT)", "")}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-asap text-[28px] leading-none font-extrabold">
                    {rs(WEBINAR.price)}
                  </p>
                  <s className="mt-1 block font-asap text-[15px] font-bold text-muted">
                    {rs(WEBINAR.regularPrice)}
                  </s>
                  <p className="mt-1 text-[10px] font-bold tracking-[1px] text-rose uppercase">
                    Early-bird
                  </p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 border-t border-rose/15 pt-3 text-[13px] leading-[18px] font-medium">
                {[
                  COVER[0],
                  COVER[3],
                  COVER[4],
                  COVER[5],
                  "Live Q&A. Ask me anything",
                  ...(WEBINAR.ticketRefund
                    ? ["Money back if it's not worth it"]
                    : []),
                ].map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="font-bold text-rose" aria-hidden="true">
                      ✓
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <SeatsLeft className="mt-2 text-center text-[13px] text-muted" />
          </div>
        </header>

        <main className="mx-auto max-w-[585px] px-5 pt-4">
          <PayForm />

          {WEBINAR.ticketRefund && (
            <div className="mt-8 flex items-start gap-4 rounded-2xl border-2 border-dashed border-rose/40 bg-white p-5">
              <span className="text-[30px] leading-none" aria-hidden="true">
                🛡️
              </span>
              <p className="text-[15px] leading-[23px] font-medium">
                <strong className="block font-asap text-[19px]">
                  Money-back promise
                </strong>
                Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp
                us after the class and get every rupee back.
              </p>
            </div>
          )}

          {/* For anyone still deciding: on the payment step only, the details step stays short */}
          <StepOnly step={2}>
            <section className="mt-12">
              <h2 className="text-center font-asap text-[26px] leading-[32px] font-extrabold">
                What you get for{" "}
                <span className="text-rose">{rs(WEBINAR.price)}</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {COVER.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-[15px] leading-[22px] font-medium"
                  >
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose text-[11px] text-white"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    {c}
                  </li>
                ))}
                <li className="flex gap-3 rounded-xl bg-blush/60 p-3 text-[15px] leading-[22px] font-semibold">
                  <span aria-hidden="true">🎁</span>
                  <span>
                    <span className="text-rose">Free bonus:</span> {BONUS}
                  </span>
                </li>
              </ul>
            </section>
          </StepOnly>
        </main>
        <WhatsAppFloat low />
      </div>
    </PayStepProvider>
  );
}
