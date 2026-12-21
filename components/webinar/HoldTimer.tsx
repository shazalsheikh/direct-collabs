"use client";

import { useEffect, useState } from "react";
import { heldAt } from "./PayStep";

/** How long the seat is "held" after tapping Hold my seat. */
const HOLD_MS = 10 * 60_000;

/**
 * Top of the payment section: "Your seat is held for 09:42".
 * Counts from the moment they tapped Hold my seat (saved on the phone), so leaving for JazzCash
 * and coming back doesn't restart it. At zero it goes soft: payment still works.
 */
export function HoldTimer() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const at = heldAt() ?? Date.now();
    const tick = () => setLeft(Math.max(0, at + HOLD_MS - Date.now()));
    queueMicrotask(tick);
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left === null) return null;

  if (left === 0)
    return (
      <p className="rounded-2xl bg-blush px-4 py-3 text-center text-[14px] leading-snug font-semibold">
        ⏳ Hold time is over, but seats are still open. Pay now to lock yours.
      </p>
    );

  const s = Math.ceil(left / 1000);
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (
    <div className="rounded-2xl border-2 border-rose/30 bg-blush px-4 py-3 text-center" role="timer" aria-live="off">
      <p className="text-[15px] font-semibold">
        Hurry up ⏳ Your seat is held for{" "}
        <span className="font-asap text-[22px] font-extrabold text-rose tabular-nums">
          {mm}:{ss}
        </span>
      </p>
      <p className="mt-0.5 text-[13px] text-muted">Send the payment and upload the screenshot before the time runs out.</p>
    </div>
  );
}
