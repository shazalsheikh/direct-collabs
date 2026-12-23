"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { WebinarReg } from "@/lib/webinar";

/**
 * Live "call them now" panel for /admin.
 * - Re-loads the admin data every 45s, so new holds show up without a manual refresh.
 * - A hold younger than 10 minutes (their pay-page timer is still running) is shown on top with a Call button.
 * - When a new hold arrives: a sound, a browser notification (after "Turn on alerts") and a count in the tab title.
 * Seen ids live in localStorage, so a reload never re-alerts old holds. "Called" is also kept in this browser only.
 */
const REFRESH_MS = 45_000;
const FRESH_MS = 10 * 60_000;
const SEEN_KEY = "dc_seen_holds";
const CALLED_KEY = "dc_called_holds";

const readSet = (k: string) => {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(k) ?? "[]"));
  } catch {
    return new Set<string>();
  }
};
const writeSet = (k: string, s: Set<string>) => localStorage.setItem(k, JSON.stringify([...s].slice(-500)));

/** Marks a hold as called in this browser (shared with the Call button on each hold row). */
export function markCalled(id: string) {
  const s = readSet(CALLED_KEY);
  s.add(id);
  writeSet(CALLED_KEY, s);
  window.dispatchEvent(new Event("dc-called"));
}

/** Ids marked "called" in this browser; updates when any Call button is tapped. */
export function useCalled() {
  const [called, setCalled] = useState<Set<string>>(new Set());
  useEffect(() => {
    const load = () => setCalled(readSet(CALLED_KEY));
    queueMicrotask(load);
    window.addEventListener("dc-called", load);
    return () => window.removeEventListener("dc-called", load);
  }, []);
  return called;
}

function beep() {
  try {
    const ctx = new AudioContext();
    [0, 0.25].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.2, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.2);
    });
  } catch {
    /* no sound available: the notification and title still work */
  }
}

export function HoldAlerts({ holds }: { holds: WebinarReg[] }) {
  const router = useRouter();
  const [now, setNow] = useState<number | null>(null);
  const [perm, setPerm] = useState<NotificationPermission | "none">("none");
  const [unseen, setUnseen] = useState(0);
  const called = useCalled();
  const baseTitle = useRef("");

  // Clock (for "3m ago" and the 10-minute window) and the auto refresh.
  useEffect(() => {
    queueMicrotask(() => {
      setNow(Date.now());
      setPerm("Notification" in window ? Notification.permission : "none");
    });
    baseTitle.current = document.title;
    const tick = setInterval(() => setNow(Date.now()), 15_000);
    const refresh = setInterval(() => router.refresh(), REFRESH_MS);
    const back = () => {
      if (document.visibilityState === "visible") {
        setUnseen(0);
        document.title = baseTitle.current;
      }
    };
    document.addEventListener("visibilitychange", back);
    return () => {
      clearInterval(tick);
      clearInterval(refresh);
      document.removeEventListener("visibilitychange", back);
    };
  }, [router]);

  // Alert on holds we haven't seen before. The very first visit only records what's there.
  useEffect(() => {
    const first = localStorage.getItem(SEEN_KEY) === null;
    const seen = readSet(SEEN_KEY);
    const fresh = holds.filter((h) => !seen.has(h.id) && Date.now() - Date.parse(h.created_at) < 30 * 60_000);
    holds.forEach((h) => seen.add(h.id));
    writeSet(SEEN_KEY, seen);
    if (first || fresh.length === 0) return;
    beep();
    if ("Notification" in window && Notification.permission === "granted") {
      fresh.forEach((h) => new Notification(`📞 New seat held: ${h.name}`, { body: "Call now while their 10-minute timer runs.", tag: h.id }));
    }
    if (document.visibilityState !== "visible") {
      queueMicrotask(() =>
        setUnseen((n) => {
          const next = n + fresh.length;
          document.title = `(${next}) New hold · ${baseTitle.current}`;
          return next;
        }),
      );
    }
  }, [holds]);

  const live = now === null ? [] : holds.filter((h) => now - Date.parse(h.created_at) < FRESH_MS);

  return (
    <div className="mt-4 rounded-2xl border border-rose/30 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[15px] font-bold text-navy">
          🔥 Call now <span className="font-medium text-muted">· held a seat in the last 10 min</span>
          {unseen > 0 && <span className="ml-2 rounded-full bg-rose px-2 text-[12px] text-white">{unseen} new</span>}
        </p>
        {perm === "default" && (
          <button
            type="button"
            onClick={() => Notification.requestPermission().then(setPerm)}
            className="min-h-9 rounded-full border border-rose/30 px-3 text-[13px] font-semibold text-rose"
          >
            🔔 Turn on alerts
          </button>
        )}
        {perm === "granted" && <span className="text-[12px] text-muted">🔔 Alerts on · checks every 45s</span>}
        {perm === "denied" && <span className="text-[12px] text-muted">Alerts blocked in this browser. Sound still plays.</span>}
      </div>
      {live.length === 0 ? (
        <p className="mt-2 text-[13px] text-muted">No one right now. Keep this tab open and you&apos;ll hear a sound when someone holds a seat.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {live.map((h) => {
            const left = Math.max(0, Math.ceil((FRESH_MS - ((now ?? 0) - Date.parse(h.created_at))) / 60_000));
            return (
              <li key={h.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-blush/50 px-3 py-2">
                <span className="min-w-0 text-[14px]">
                  <span className="font-semibold text-navy">{h.name}</span>{" "}
                  <span className="text-muted">
                    +{h.whatsapp} · timer {left}m left
                  </span>
                </span>
                <a
                  href={`tel:+${h.whatsapp}`}
                  onClick={() => markCalled(h.id)}
                  className="inline-flex min-h-10 items-center rounded-full bg-[#2f7d4f] px-4 text-sm font-semibold text-white"
                >
                  {called.has(h.id) ? "📞 Call again" : "📞 Call"}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
