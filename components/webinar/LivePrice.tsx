"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * The live ticket price and early-bird seats left (from /api/webinar/seats).
 * Pages render with the early-bird price, then update once the count arrives: if the early-bird
 * has sold out, every price on the page switches to the regular price.
 */
type Live = { price: number; left: number | null };
const START: Live = { price: WEBINAR.price, left: null };
const Ctx = createContext<Live>(START);

export function LivePriceProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState<Live>(START);
  useEffect(() => {
    let on = true;
    fetch("/api/webinar/seats")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: Partial<Live> | null) => {
        if (on && j && typeof j.price === "number") setLive({ price: j.price, left: typeof j.left === "number" ? j.left : null });
      })
      .catch(() => {}); // offline or server hiccup: keep the early-bird price shown
    return () => {
      on = false;
    };
  }, []);
  return <Ctx.Provider value={live}>{children}</Ctx.Provider>;
}

/** { price, left, earlyBird }. Outside a provider: the early-bird price, count unknown. */
export function useLivePrice() {
  const live = useContext(Ctx);
  return { ...live, earlyBird: live.price < WEBINAR.regularPrice };
}

/** The early-bird price (e.g. "Rs 799") while seats are left, "Rs 999" once it has sold out. */
export function Price() {
  return <>{rs(useLivePrice().price)}</>;
}

/** The struck-through regular price, only while the early-bird lasts. */
export function Strike({ className = "" }: { className?: string }) {
  return useLivePrice().earlyBird ? <s className={className}>{rs(WEBINAR.regularPrice)}</s> : null;
}

/** The small "Early-bird" label, only while the early-bird lasts. */
export function EarlyBirdLabel({ className = "" }: { className?: string }) {
  return useLivePrice().earlyBird ? <p className={className}>Early-bird</p> : null;
}
