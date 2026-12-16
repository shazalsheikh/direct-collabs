"use client";

import { useEffect, useState } from "react";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * Real early-bird scarcity from /api/webinar/seats. With few sales, "48 of 50 left" reads as
 * "nobody bought", so below 10 seats taken it shows the rule instead of the number.
 */
export function SeatsLeft({ className = "" }: { className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/webinar/seats")
      .then((r) => r.json())
      .then((j) => setLeft(typeof j.left === "number" ? j.left : null))
      .catch(() => {});
  }, []);

  const total = WEBINAR.earlyBirdSeats;
  const showCount = left !== null && total - left >= 10;
  return (
    <p className={className}>
      {showCount ? (
        <>
          🔥 Only <strong className="text-rose">{left} of {total}</strong> early-bird seats left
        </>
      ) : (
        <>🔥 Price goes to {rs(WEBINAR.regularPrice)} after the first {total} seats</>
      )}
    </p>
  );
}
