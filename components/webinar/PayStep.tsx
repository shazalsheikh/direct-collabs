"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { WEBINAR } from "@/lib/webinar.config";

/**
 * Shared state for /webinar/pay: which step the buyer is on.
 * Step 1 = details (saved as a hold), step 2 = send money + upload. Step 3 is the thank-you page.
 * Details are remembered on this phone, so coming back from the bank app the form is already filled in.
 */
export type Who = {
  name: string;
  whatsapp: string;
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
        instagram: h.instagram ?? "",
      };
  } catch {}
  return null;
}

/** When "Hold my seat" was last tapped on this phone (ms), or null. Cleared after a successful upload. */
export function heldAt(): number | null {
  try {
    const at = JSON.parse(localStorage.getItem(HOLD_KEY) || "null")?.at;
    return typeof at === "number" ? at : null;
  } catch {
    return null;
  }
}

/** True if "Hold my seat" was tapped on this phone in the last 3 hours (and no screenshot uploaded since). */
function heldRecently() {
  const at = heldAt();
  return at !== null && Date.now() - at < 3 * 3600_000;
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
  // Saved details fill the form in. If they held a seat in the last 3 hours (most likely they went to
  // JazzCash or their bank app and the browser reloaded), the payment section opens again right away.
  useEffect(() => {
    const h = readHold();
    if (h) queueMicrotask(() => {
      setWho(h);
      if (heldRecently()) setStep(2);
    });
  }, []);
  const go = (next: 1 | 2, w?: Who | null) => {
    if (w !== undefined) setWho(w);
    setStep(next);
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

/** "← Back" to the landing page. */
export function PayBack() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center text-[14px] text-muted hover:text-navy"
    >
      ← Back
    </Link>
  );
}
