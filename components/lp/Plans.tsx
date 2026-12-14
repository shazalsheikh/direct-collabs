"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SERVICE_PLANS, AD_SPEND, SERVICE_GUARANTEE, type PlanKey } from "@/lib/plans.config";
import { rs } from "@/lib/format";
import { Check, Kicker, Seal, Shield, Title, Wrap } from "./ui";
import { LeadForm } from "./LeadForm";

/**
 * Two plans, side by side. Picking one opens the lead form with that plan chosen.
 * No payment on the site: the lead lands in /admin and the owner follows up on WhatsApp.
 */
export function Plans() {
  const [open, setOpen] = useState<PlanKey | null>(null);
  const full = SERVICE_PLANS.full;
  const inst = SERVICE_PLANS.installments;
  const points = [
    "Script, ad setup and daily tuning, done for you",
    "Ads from your own profile, shown only to brand owners",
    "You keep 100% of every deal",
    "WhatsApp support all month",
  ];

  return (
    <section id="plans" className="scroll-mt-16 bg-paper py-16 sm:py-24">
      <Wrap>
        <Kicker>Pick your plan</Kicker>
        <Title accent="Two ways to pay.">One month of brands coming to you.</Title>
        <p className="mt-4 max-w-2xl text-[17px] text-muted">Both plans include everything, and the same money-back guarantee.</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="relative flex flex-col rounded-[1.5rem] border-2 border-navy bg-white p-7 sm:p-8">
            <span className="absolute -top-3 left-7 rounded-pill bg-navy px-3 py-1 text-[12px] font-semibold text-lime">Recommended · save Rs 6,000</span>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">{full.name}</p>
            <p className="mt-3 font-serif text-5xl text-navy">{rs(full.amount)}</p>
            <p className="mt-1 text-[15px] text-muted">One payment for one month.</p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-navy">
              {points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="mt-0.5 h-5 w-5" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 rounded-xl bg-blush px-3 py-2.5 text-[14px] font-semibold text-rose">
              <Shield className="h-5 w-5" /> 10 requests in 7 days, or your money back
            </p>
            <button type="button" onClick={() => setOpen("full")} className="mt-8 flex min-h-13 w-full items-center justify-center rounded-pill bg-navy text-[15px] font-semibold text-white transition-colors hover:bg-black">
              Choose pay in full
            </button>
          </article>

          <article className="flex flex-col rounded-[1.5rem] border border-line bg-white p-7 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">{inst.name}</p>
            <p className="mt-3 font-serif text-5xl text-navy">
              {rs(inst.amount)} <span className="text-2xl text-muted">× {inst.count}</span>
            </p>
            <p className="mt-1 text-[15px] text-muted">
              {rs(inst.total)} in total. {inst.schedule}
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-navy">
              {points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="mt-0.5 h-5 w-5" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 rounded-xl bg-blush px-3 py-2.5 text-[14px] font-semibold text-rose">
              <Shield className="h-5 w-5" /> 10 requests in 7 days, or your money back
            </p>
            <button type="button" onClick={() => setOpen("installments")} className="mt-8 flex min-h-13 w-full items-center justify-center rounded-pill border border-navy text-[15px] font-semibold text-navy transition-colors hover:bg-sand">
              Choose installments
            </button>
          </article>
        </div>

        <a href="#guarantee" className="mt-6 flex flex-col items-center gap-5 rounded-[1.5rem] bg-navy p-6 text-white sm:flex-row sm:p-7">
          <Seal size="sm" />
          <div className="text-center sm:text-left">
            <p className="font-serif text-2xl leading-snug sm:text-3xl">
              {SERVICE_GUARANTEE.requests} brand requests in {SERVICE_GUARANTEE.days} days. <em className="text-lime">Or every rupee back.</em>
            </p>
            <p className="mt-1 text-[14px] text-white/60">Both plans are covered. See the details below.</p>
          </div>
        </a>

        <div className="mt-4 grid gap-3 text-[14px] sm:grid-cols-2">
          <p className="rounded-xl bg-sand px-4 py-3 text-navy">{AD_SPEND.line}</p>
          <p className="rounded-xl bg-sand px-4 py-3 text-navy">No payment on this page. We message you on WhatsApp within 24 hours.</p>
        </div>
      </Wrap>

      {open && <LeadDialog plan={open} onPlanChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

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
      <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 bg-navy/50 backdrop-blur-sm" />
      <div ref={panel} className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[1.5rem] bg-paper p-5 sm:max-w-xl sm:rounded-[1.5rem] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-rose">Get started</p>
            <h2 id="lead-title" className="mt-1 font-serif text-3xl text-navy">
              Tell us about your page
            </h2>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white text-navy hover:border-navy">
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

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
                className={`rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${on ? "border-navy bg-white text-navy" : "border-line text-muted hover:border-navy/40"}`}
              >
                <span className="block font-semibold">{SERVICE_PLANS[k].name}</span>
                <span className="block text-[13px]">{SERVICE_PLANS[k].short}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <LeadForm plan={plan} />
        </div>
      </div>
    </div>
  );
}
