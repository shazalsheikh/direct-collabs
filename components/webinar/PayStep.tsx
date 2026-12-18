"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { WEBINAR } from "@/lib/webinar.config";

/**
 * Shared state for /webinar/pay: which step the buyer is on.
 * Step 1 = details (saved as a hold), step 2 = send money + upload. Step 3 is the thank-you page.
 * Details are remembered on this phone, so coming back from the bank app lands straight on step 2.
 */
export type Who = {
  name: string;
  whatsapp: string;
  city: string;
  instagram: string;
};

const HOLD_KEY = "dc_hold";

export function readHold(): Who | null {
  try {
    const h = JSON.parse(localStorage.getItem(HOLD_KEY) || "null");
    if (
      h?.webinar === WEBINAR.id &&
      Date.now() - h.at < 7 * 864e5 &&
      h.name &&
      h.whatsapp
    )
      return {
        name: h.name,
        whatsapp: h.whatsapp,
        city: h.city ?? "",
        instagram: h.instagram ?? "",
      };
  } catch {}
  return null;
}

export function saveHold(w: Who | null) {
  try {
    if (w)
      localStorage.setItem(
        HOLD_KEY,
        JSON.stringify({ ...w, webinar: WEBINAR.id, at: Date.now() }),
      );
    else localStorage.removeItem(HOLD_KEY);
  } catch {}
}

type State = {
  who: Who | null;
  step: 1 | 2;
  go: (step: 1 | 2, who?: Who | null) => void;
};
const Ctx = createContext<State>({ who: null, step: 1, go: () => {} });
export const usePayStep = () => useContext(Ctx);

export function PayStepProvider({ children }: { children: React.ReactNode }) {
  // who = details already given (kept when going back, so step 1 opens filled in).
  const [who, setWho] = useState<Who | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  // Read after hydration: the page is static, so the server can't know what's saved on this phone.
  useEffect(() => {
    const h = readHold();
    if (h)
      queueMicrotask(() => {
        setWho(h);
        setStep(2);
      });
  }, []);
  const go = (next: 1 | 2, w?: Who | null) => {
    if (w !== undefined) setWho(w);
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <Ctx.Provider value={{ who, step, go }}>{children}</Ctx.Provider>;
}

/** Renders its children only on the given step of the pay page. */
export function StepOnly({
  step,
  children,
}: {
  step: 1 | 2;
  children: React.ReactNode;
}) {
  return usePayStep().step === step ? <>{children}</> : null;
}

/** "← Back": on step 2 it returns to the details (to fix a typo); on step 1 it goes to the landing page. */
export function PayBack() {
  const { step, go } = usePayStep();
  const cls =
    "inline-flex min-h-11 items-center text-[14px] text-muted hover:text-navy";
  return step === 2 ? (
    <button type="button" onClick={() => go(1)} className={cls}>
      ← Back
    </button>
  ) : (
    <Link href="/" className={cls}>
      ← Back
    </Link>
  );
}

const STEPS = ["Your details", "Pay", "Join group"];

/** "Step 2 of 3" with a 3-part bar. On the pay page the step follows the form; pass `step` elsewhere. */
export function PayProgress({ step }: { step?: 1 | 2 | 3 }) {
  const ctx = usePayStep();
  const n = step ?? ctx.step;
  return (
    <div className="min-w-0">
      <p className="text-right text-[12px] font-bold tracking-[1.2px] text-rose uppercase">
        Step {n} of 3 · {STEPS[n - 1]}
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`h-1.5 rounded-full ${i < n ? "bg-rose" : "bg-rose/15"}`}
          />
        ))}
      </div>
    </div>
  );
}
