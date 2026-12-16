"use client";

import { useEffect, useState } from "react";

/**
 * Hero "Message requests" card. Shows 3 requests; every few seconds a new one slides in at the top,
 * the oldest drops off and the "new" count goes up, like a real inbox filling.
 * Budgets are realistic Pakistani ranges. The card is an example, and its caption says so.
 * Height stays fixed (always 3 rows), so nothing on the page jumps.
 */
const FEED = [
  { brand: "Clothing brand", budget: "Rs 20k – 40k", tint: "from-[#7f7fd5] to-[#86a8e7]" },
  { brand: "Skincare brand", budget: "Rs 20k – 40k", tint: "from-[#e0607e] to-[#b8325f]" },
  { brand: "Jewellery brand", budget: "Rs 25k – 50k", tint: "from-[#f7b267] to-[#e0607e]" },
  { brand: "Café", budget: "Rs 10k – 15k", tint: "from-[#8d6e63] to-[#c49a6c]" },
  { brand: "Salon", budget: "Rs 15k – 25k", tint: "from-[#ec77ab] to-[#7873f5]" },
  { brand: "Perfume brand", budget: "Rs 15k – 30k", tint: "from-[#43cea2] to-[#185a9d]" },
];
const SHOWN = 3;
const EVERY_MS = 2800;

type Row = (typeof FEED)[number] & { key: number };

export function Inbox() {
  // First render (server + client): the first three, entering one by one.
  const [rows, setRows] = useState<Row[]>(() => FEED.slice(0, SHOWN).map((f, i) => ({ ...f, key: i })));
  const [count, setCount] = useState(SHOWN);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = SHOWN;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const next = { ...FEED[n % FEED.length], key: n };
      n += 1;
      setRows((r) => [next, ...r].slice(0, SHOWN));
      setCount((c) => Math.min(c + 1, 99));
    }, EVERY_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mx-auto mt-10 max-w-[360px] text-left">
      <div className="rounded-[28px] border border-rose/15 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(184,50,95,0.55)]">
        <div className="flex items-center justify-between px-1 pb-3">
          <p className="text-[15px] font-bold">Message requests</p>
          <span key={count} className="animate-dm-in rounded-full bg-rose px-2.5 py-0.5 text-[12px] font-bold text-white">
            {count} new
          </span>
        </div>
        <ul className="space-y-2" aria-live="off">
          {rows.map((r) => (
            <li
              key={r.key}
              className="flex animate-dm-in items-center gap-3 rounded-2xl bg-[#fff6f8] p-3"
              style={r.key < SHOWN ? { animationDelay: `${400 + r.key * 700}ms` } : undefined}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[17px] font-bold text-white ${r.tint}`}>
                {r.brand[0]}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[15px] font-bold">{r.brand}</span>
                <span className="block text-[13px] text-navy/70">Wants a paid collab</span>
                <span className="block text-[13px] font-bold text-rose">Budget {r.budget}</span>
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose" aria-label="unread" />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-center text-[12px] text-muted">Example of what your inbox can look like.</p>
    </div>
  );
}
