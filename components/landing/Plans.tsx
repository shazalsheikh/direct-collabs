"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Eyebrow, HonestLine } from "@/components/ui";
import { SERVICE_PLANS, AD_SPEND, SERVICE_GUARANTEE, type PlanKey } from "@/lib/plans.config";
import { rs } from "@/lib/format";
import { ApplyForm } from "./ApplyForm";

/**
 * The two plans. Picking one opens the lead form in a dialog with that plan already chosen.
 * No payment happens on the site: the lead lands in /admin and the owner follows up on WhatsApp.
 */
export function Plans() {
  const [open, setOpen] = useState<PlanKey | null>(null);
  const full = SERVICE_PLANS.full;
  const inst = SERVICE_PLANS.installments;

  return (
    <section id="plans" className="scroll-mt-4 bg-ink py-16 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Eyebrow lime>Choose your plan</Eyebrow>
        <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
          One month of brands coming to you. <span className="text-lime">Pick how you pay.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-bone-2">Both plans include everything above, and the same guarantee.</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* Pay in full: the recommended plan */}
          <article className="relative flex flex-col rounded-card border-2 border-lime bg-ink-2 p-6 sm:p-8">
            {full.badge && (
              <span className="absolute -top-3 left-6 rounded-pill bg-lime px-3 py-1 text-xs font-semibold text-ink">{full.badge}</span>
            )}
            <h3 className="display text-2xl">{full.name}</h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className="display tnum whitespace-nowrap text-[2.75rem] leading-none text-lime sm:text-5xl">{rs(full.amount)}</span>
              <span className="text-bone-3">one payment</span>
            </p>
            <p className="mt-2 text-[15px] text-bone-2">{full.schedule} You save Rs 6,000 compared with installments.</p>
            <PlanPoints />
            <button
              type="button"
              onClick={() => setOpen("full")}
              className="mt-8 flex min-h-14 w-full items-center justify-center rounded-pill bg-lime px-6 text-base font-semibold text-ink transition-[transform,background-color] duration-150 hover:bg-[#d6ff5c] active:scale-[0.98]"
            >
              Get started, pay in full
            </button>
          </article>

          {/* Installments */}
          <article className="flex flex-col rounded-card border border-ink-4 bg-ink-2 p-6 sm:p-8">
            <h3 className="display text-2xl">{inst.name}</h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className="display tnum whitespace-nowrap text-[2.75rem] leading-none sm:text-5xl">{rs(inst.amount)}</span>
              <span className="text-bone-3">× {inst.count} payments</span>
            </p>
            <p className="mt-2 text-[15px] text-bone-2">
              {rs(inst.total)} in total. {inst.schedule}
            </p>
            <PlanPoints />
            <button
              type="button"
              onClick={() => setOpen("installments")}
              className="mt-8 flex min-h-14 w-full items-center justify-center rounded-pill border border-bone-3 px-6 text-base font-semibold text-bone transition-[transform,border-color] duration-150 hover:border-lime active:scale-[0.98]"
            >
              Get started with installments
            </button>
          </article>
        </div>

        <div className="mt-6 rounded-card border border-ink-4 bg-ink-2 p-5 text-[15px]">
          <p className="text-bone">{AD_SPEND.line}</p>
          <p className="mt-2 text-bone-3">No payment on this page. Pick a plan, tell us about your page, and we&apos;ll message you on WhatsApp within 24 hours.</p>
        </div>
        <HonestLine className="mt-5 max-w-2xl" />
      </div>

      {open && <LeadDialog plan={open} onPlanChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function PlanPoints() {
  const points = [
    "Script, ad setup and daily tuning, all done for you",
    "Ads from your own profile, shown only to brand owners",
    "You keep 100% of every deal",
    `Guarantee: ${SERVICE_GUARANTEE.requests} brand requests in ${SERVICE_GUARANTEE.days} days, or your money back`,
  ];
  return (
    <ul className="mt-6 space-y-2.5 text-[15px] text-bone-2">
      {points.map((p) => (
        <li key={p} className="flex gap-2.5">
          <svg className="mt-1 h-4 w-4 shrink-0 text-lime" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {p}
        </li>
      ))}
    </ul>
  );
}

/** Modal with the lead form. Escape and the backdrop close it; the page behind does not scroll. */
function LeadDialog({ plan, onPlanChange, onClose }: { plan: PlanKey; onPlanChange: (p: PlanKey) => void; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [close]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="lead-title">
      <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        ref={panel}
        className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[1.5rem] border border-ink-4 bg-ink p-5 sm:max-w-xl sm:rounded-card sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">Get started</p>
            <h2 id="lead-title" className="display mt-2 text-3xl">
              Tell us about your page
            </h2>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-4 text-bone-2 hover:border-bone-3">
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Plan switch, so a visitor can change their mind without closing the form */}
        <div className="mt-5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Your plan">
          {(Object.keys(SERVICE_PLANS) as PlanKey[]).map((k) => {
            const on = plan === k;
            return (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onPlanChange(k)}
                className={`rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${on ? "border-lime bg-lime/10 text-bone" : "border-ink-4 text-bone-3 hover:border-bone-3"}`}
              >
                <span className="block font-semibold">{SERVICE_PLANS[k].name}</span>
                <span className="block text-[13px]">{SERVICE_PLANS[k].short}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <ApplyForm plan={plan} compact />
        </div>
      </div>
    </div>
  );
}
