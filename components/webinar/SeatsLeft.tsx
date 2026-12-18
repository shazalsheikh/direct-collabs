"use client";

import { useEffect, useState } from "react";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * Real early-bird scarcity from /api/webinar/seats. With few sales, "48 of 50 left" reads as
 * "nobody bought", so below 10 seats taken it shows the rule instead of the number.
 * `strike` puts the struck-through regular price in front ("Rs 999 · ...").
 * Every instance on a page shares one request.
 */
let pending: Promise<number | null> | null = null;
export function seatsLeft() {
  pending ??= fetch("/api/webinar/seats")
    .then((r) => r.json())
    .then((j) => (typeof j.left === "number" ? j.left : null))
    .catch(() => null);
  return pending;
}

export function SeatsLeft({ className = "", strike = false }: { className?: string; strike?: boolean }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    seatsLeft().then(setLeft);
  }, []);

  const total = WEBINAR.earlyBirdSeats;
  const showCount = left !== null && total - left >= 10;
  return (
    <p className={className}>
      {strike && (
        <>
          <s>{rs(WEBINAR.regularPrice)}</s> ·{" "}
        </>
      )}
      {showCount ? (
        <>
          Early-bird price · <strong className="text-rose">{left} of {total} seats left</strong>
        </>
      ) : (
        <>Early-bird price for the first {total} seats</>
      )}
    </p>
  );
}

/** "12 creators already booked" once at least 10 have, else nothing (a small number reads as "nobody bought"). */
export function BookedCount({ className = "" }: { className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    seatsLeft().then(setLeft);
  }, []);
  const booked = left === null ? 0 : WEBINAR.earlyBirdSeats - left;
  return booked >= 10 ? <span className={className}>✅ {booked} creators already booked</span> : null;
}
