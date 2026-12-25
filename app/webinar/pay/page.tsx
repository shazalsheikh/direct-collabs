import type { Metadata } from "next";
import { EARLY_BIRD, NOT_HAPPY, WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { PayForm } from "@/components/webinar/PayForm";
import { ViewTracker } from "@/components/webinar/ViewTracker";
import { WebinarFooter } from "@/components/webinar/WebinarFooter";
import { SeatsLeft } from "@/components/webinar/SeatsLeft";
import { asap, poppins } from "@/components/webinar/fonts";
import { PayBack, PayStepProvider } from "@/components/webinar/PayStep";
import { CreatorChips, RequestCards } from "@/components/webinar/Proof";

/** The pay-page roadmap: the class step by step, in plain words. */
const ROADMAP = [
  { t: "Why brands ignore you", d: "It's not your followers. You'll see what really stops them." },
  { t: "Let brands message you first", d: "No more DMing brands. See real DMs our creators got, live on screen." },
  { t: "Know your price", d: "What Pakistani brands pay creators, and what to charge so they say yes." },
  { t: "Close the deal yourself", d: "No agency. No cut, no commission. You keep 100% of every deal." },
  {
    t: "Ask me anything, live",
    d: WEBINAR.ticketRefund
      ? "Live Q&A. Not worth it? Full money back."
      : NOT_HAPPY
        ? "Live Q&A. Not happy? Join the next webinar free."
        : "Live Q&A at the end.",
  },
];

export const metadata: Metadata = {
  title: "Lock your seat",
  robots: { index: false, follow: false },
};

/**
 * Steps 1 and 2 of 3 (details, then pay + upload; step 3 is joining the group on the thank-you page). Built for someone who has never paid online for a class:
 * progress bar -> what she's buying (one small card) -> send money (with "how to send" help)
 * -> upload + 3 fields -> a short "what you get" for anyone still unsure.
 * No countdown: "10 days left" says "no rush" at the moment of paying. The real urgency is the seat count.
 * The WhatsApp button stays here on purpose: this is where payment questions come up.
 */
export default function WebinarPay() {
  return (
    <PayStepProvider>
      <div
        className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white font-poppins text-navy`}
      >
        <ViewTracker event="InitiateCheckout" />

        <header className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-8">
          <div className="mx-auto max-w-[585px] px-5">
            <div className="pt-3">
              <PayBack />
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
                    Get brand owners to message you directly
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
                  {EARLY_BIRD && (
                    <>
                      <s className="mt-1 block font-asap text-[15px] font-bold text-muted">
                        {rs(WEBINAR.regularPrice)}
                      </s>
                      <p className="mt-1 text-[10px] font-bold tracking-[1px] text-rose uppercase">
                        Early-bird
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* The class as a roadmap: what they walk away with, step by step. */}
              <div className="mt-3 border-t border-rose/15 pt-3">
                <p className="text-[11px] font-bold tracking-[1.2px] text-rose uppercase">
                  Your roadmap in the class
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-navy/80">
                  A strategy most creators in Pakistan have never seen
                </p>
                <ol className="mt-3">
                  {ROADMAP.map((s, i) => (
                    <li key={s.t} className="relative flex gap-3 pb-3 last:pb-0">
                      {i < ROADMAP.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute top-6 bottom-0 left-[11px] w-0.5 bg-rose/20"
                        />
                      )}
                      <span className="relative flex size-6 shrink-0 items-center justify-center rounded-full bg-rose text-[12px] font-bold text-white">
                        {i + 1}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-[14px] leading-[19px] font-bold">{s.t}</p>
                        <p className="mt-0.5 text-[13px] leading-[18px] text-navy/70">{s.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <SeatsLeft className="mt-2 text-center text-[13px] text-muted" />
          </div>
        </header>

        <main className="mx-auto max-w-[585px] px-5 pt-4 pb-16">
          <PayForm />
        </main>

        {/* Proof for anyone still unsure: below the form, so it never pushes the pay steps down. */}
        <section className="bg-blush/40 py-12">
          <div className="mx-auto max-w-[585px] px-5 text-center">
            <h2 className="font-asap text-[26px] leading-[32px] font-extrabold tracking-[-0.3px]">
              This is what it <span className="text-rose">looks like</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[22px] font-medium text-navy/75">
              Real requests that reached a creator once brands could see her. Contact details blurred.
            </p>
            <RequestCards />
            <CreatorChips />
          </div>
        </section>
        <WebinarFooter className="pb-12" />
      </div>
    </PayStepProvider>
  );
}
