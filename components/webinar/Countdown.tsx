"use client";

import { useEffect, useState } from "react";
import { WEBINAR, WEBINAR_END } from "@/lib/webinar.config";

/**
 * Counts down to the real start time in lib/webinar.config.ts. Not a fake "15 minutes left" timer:
 * every visitor sees the same clock, and it switches to "Live now" when the webinar starts.
 */
function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const start = Date.parse(WEBINAR.startsAt);
  const end = Date.parse(WEBINAR_END);
  // null on the server and first paint, so the static HTML never shows a stale time.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const dark = tone === "dark";
  if (now !== null && now >= start) {
    return (
      <p className={`inline-flex items-center gap-2 rounded-pill px-4 py-2 text-sm font-bold ${dark ? "bg-lime text-navy" : "bg-navy text-lime"}`}>
        <span className="h-2 w-2 animate-pulse rounded-full bg-rose" aria-hidden="true" />
        {now < end ? "We're live right now" : "This one has ended. The next one is coming soon."}
      </p>
    );
  }

  const p = now === null ? null : parts(start - now);
  const cells: [string, number | undefined][] = [
    ["days", p?.d],
    ["hrs", p?.h],
    ["min", p?.m],
    ["sec", p?.s],
  ];
  return (
    <div className="flex gap-2" role="timer" aria-label={`Starts ${WEBINAR.dateLabel}, ${WEBINAR.timeLabel}`}>
      {cells.map(([label, v]) => (
        <div
          key={label}
          className={`grid place-items-center rounded-2xl ${compact ? "h-14 w-14" : "h-[4.5rem] w-[4.25rem] sm:h-20 sm:w-20"} ${dark ? "bg-white/8 ring-1 ring-white/12" : "bg-white ring-1 ring-line"}`}
        >
          <span className={`tnum font-display font-extrabold leading-none ${compact ? "text-xl" : "text-[1.75rem] sm:text-3xl"} ${dark ? "text-white" : "text-navy"}`}>
            {v === undefined ? "--" : String(v).padStart(2, "0")}
          </span>
          <span className={`-mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-white/50" : "text-muted"}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}
