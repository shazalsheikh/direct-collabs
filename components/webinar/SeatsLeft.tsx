"use client";

import { EARLY_BIRD, WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { useLivePrice } from "./LivePrice";

/**
 * The early-bird line under the price. Shows the real number of early-bird seats left
 * (WEBINAR.earlyBirdSeats minus seats taken, counted live), e.g.
 * "🔥 Only 15 early-bird seats left at Rs 799. Then Rs 999."
 * Until the count arrives (or if it can't be read) it shows "Early-bird price · Limited seats".
 * `strike` puts the struck-through regular price in front of that fallback line.
 */
export function SeatsLeft({ className = "", strike = false }: { className?: string; strike?: boolean }) {
  const { left, earlyBird } = useLivePrice();

  // No early-bird configured at all: one price, nothing to count.
  if (!EARLY_BIRD) return <p className={className}><strong className="text-rose">Limited seats</strong></p>;
  if (!earlyBird) return <p className={className}>Early-bird sold out. <strong className="text-rose">Price is now {rs(WEBINAR.regularPrice)}</strong></p>;

  if (left !== null && left > 0)
    return (
      <p className={className}>
        <strong className="inline-block rounded-full bg-rose px-3.5 py-1.5 text-[14px] font-bold text-white shadow-[0_8px_20px_-10px_rgba(184,50,95,0.8)]">
          🔥 Only {left} early-bird seat{left === 1 ? "" : "s"} left at {rs(WEBINAR.price)}
        </strong>
        <span className="mt-1 block">Then the price goes up to {rs(WEBINAR.regularPrice)}.</span>
      </p>
    );

  return (
    <p className={className}>
      {strike && (
        <>
          <s>{rs(WEBINAR.regularPrice)}</s> ·{" "}
        </>
      )}
      Early-bird price · <strong className="text-rose">Limited seats</strong>
    </p>
  );
}
