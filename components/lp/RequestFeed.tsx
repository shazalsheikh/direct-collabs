"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Hero visual: brand requests arriving one by one, styled like Instagram notifications.
 * Every card is a SAMPLE (labelled below). Pure HTML/CSS; respects prefers-reduced-motion.
 */
const SAMPLES = [
  { brand: "@na••••wear", cat: "Clothing", ask: "Reel of our new lawn collection", budget: "Rs 20k to 40k", where: "Shipped to you", tint: "from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { brand: "@gl••••skin", cat: "Skincare", ask: "Unboxing and review video", budget: "Rs 15k to 25k", where: "Shipped to you", tint: "from-[#fbe4ea] via-[#f39bb4] to-[#b8325f]" },
  { brand: "@th••••cafe", cat: "Café", ask: "Visit and a 30-sec reel", budget: "Rs 8k to 12k", where: "Islamabad", tint: "from-[#ffd59a] via-[#f08a4b] to-[#b4472c]" },
  { brand: "@lu••••salon", cat: "Salon", ask: "Hair transformation video", budget: "Rs 12k to 18k", where: "Lahore", tint: "from-[#e0c3fc] via-[#b490f0] to-[#6a3fb5]" },
  { brand: "@ka••••jewels", cat: "Jewellery", ask: "Bridal jewellery shoot", budget: "Rs 30k to 50k", where: "Karachi", tint: "from-[#fff1c1] via-[#e6b54a] to-[#9b6b12]" },
];

const VISIBLE = 3;
const RM = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** `onDark`: solid card, no light glow and a light caption, for use on the navy webinar hero. */
export function RequestFeed({ onDark = false }: { onDark?: boolean } = {}) {
  const [count, setCount] = useState(VISIBLE);
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => true);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setCount((c) => c + 1), 2400);
    return () => clearInterval(t);
  }, [reduced]);

  const items = Array.from({ length: VISIBLE }, (_, i) => {
    const idx = count - 1 - i;
    return { ...SAMPLES[((idx % SAMPLES.length) + SAMPLES.length) % SAMPLES.length], key: idx, fresh: i === 0 };
  });

  return (
    <div className="relative mx-auto w-full max-w-[380px]" aria-hidden="true">
      {!onDark && <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blush via-paper to-sand blur-2xl" />}
      <div className={`rounded-[2rem] border p-4 shadow-[0_30px_70px_-35px_rgba(23,21,28,0.45)] ${onDark ? "border-white/10 bg-paper" : "border-line bg-white/80 backdrop-blur"}`}>
        {/* Toast */}
        <div key={`toast-${count}`} className={`flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white ${reduced ? "" : "animate-toast-in"}`}>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-[11px] font-bold">IG</span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold">New brand request</p>
            <p className="truncate text-[12px] text-white/70">A brand owner wants to work with you</p>
          </div>
          <span className="ml-auto text-[11px] text-white/50">now</span>
        </div>

        <div className="mt-4 flex items-center justify-between px-1">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">Your brand requests</p>
          <span className="flex items-center gap-1.5 text-[12px] text-rose">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" /> live
          </span>
        </div>

        <ul className="mt-3 space-y-2.5">
          {items.map((l) => (
            <li key={l.key} className={`rounded-2xl border border-line bg-white p-3.5 ${l.fresh && !reduced ? "animate-lead-in" : ""}`}>
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-tr ${l.tint} p-[2px]`}>
                  <span className="grid h-full w-full place-items-center rounded-full bg-white text-[11px] font-bold text-navy">{l.cat.slice(0, 2)}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-navy">
                    {l.cat} <span className="font-normal text-muted">{l.brand}</span>
                  </p>
                  <p className="truncate text-[13px] text-muted">{l.ask}</p>
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[12px]">
                <span className="rounded-pill bg-blush px-2.5 py-1 font-semibold text-rose">{l.budget}</span>
                <span className="text-muted">{l.where}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className={`mt-3 text-center text-[12px] ${onDark ? "text-white/45" : "text-muted"}`}>Sample requests, to show how they look.</p>
    </div>
  );
}
