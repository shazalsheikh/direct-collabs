"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { WebinarReg } from "@/lib/webinar";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * Paid webinar seats, newest first. Open the screenshot, check it against your JazzCash / bank app,
 * then Verify (or Reject). Verify opens WhatsApp with the confirmation message ready to send.
 * Stored statuses: New = to verify, Won = verified, Not a fit = rejected.
 */
const LABEL: Record<string, string> = { New: "To verify", Won: "Verified", "Not a fit": "Rejected" };

function ago(iso: string) {
  const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (m < 60) return `${m}m`;
  const h = Math.round(m / 60);
  return h < 48 ? `${h}h` : `${Math.round(h / 24)}d`;
}

export function WebinarRegs({ regs }: { regs: WebinarReg[] | null }) {
  if (!regs) return null;
  const mine = regs.filter((r) => r.utm?.webinar === WEBINAR.id);
  const toVerify = mine.filter((r) => r.status === "New").length;
  const verified = mine.filter((r) => r.status === "Won").length;
  const seatsTaken = mine.filter((r) => r.status !== "Not a fit").length;
  const seatsLeft = Math.max(0, WEBINAR.earlyBirdSeats - seatsTaken);
  return (
    <section className="mt-5">
      <div className="rounded-card border border-lime bg-ink-2 p-5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-bone-3">
          Webinar {WEBINAR.dateShort} · {rs(WEBINAR.price)} seats
        </p>
        <div className="mt-2 grid grid-cols-3 gap-3">
          <div>
            <p className={`display tnum text-4xl ${toVerify ? "text-lime" : ""}`}>{toVerify}</p>
            <p className="text-[12px] text-bone-3">to verify</p>
          </div>
          <div>
            <p className="display tnum text-4xl">{verified}</p>
            <p className="text-[12px] text-bone-3">verified ({rs(verified * WEBINAR.price)})</p>
          </div>
          <div>
            <p className={`display tnum text-4xl ${seatsLeft === 0 ? "text-coral" : ""}`}>{seatsLeft}</p>
            <p className="text-[12px] text-bone-3">early-bird seats left</p>
          </div>
        </div>
        {seatsLeft === 0 && WEBINAR.price < WEBINAR.regularPrice && (
          <p className="mt-3 text-[13px] text-coral">
            Early-bird seats are gone. Change WEBINAR.price to {WEBINAR.regularPrice} in lib/webinar.config.ts and push, so the page stays honest.
          </p>
        )}
      </div>
      <ul className="mt-3 space-y-2">
        {mine.length === 0 && <li className="rounded-card border border-dashed border-ink-4 p-6 text-center text-sm text-bone-3">No webinar seats yet.</li>}
        {mine.map((r) => (
          <Row key={r.id} r={r} />
        ))}
      </ul>
    </section>
  );
}

function Row({ r }: { r: WebinarReg }) {
  const router = useRouter();
  const [status, setStatus] = useState(r.status);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const first = r.name.split(" ")[0];
  const confirmMsg = `Hi ${first}! ✅ Your seat for the live Zoom class on ${WEBINAR.dateLabel} at ${WEBINAR.timeLabel} is confirmed. I'll send the Zoom link here on the day.${WEBINAR.groupLink ? ` Join the group for reminders: ${WEBINAR.groupLink}` : ""} See you there!`;
  const wa = `https://wa.me/${r.whatsapp}?text=${encodeURIComponent(confirmMsg)}`;

  async function set(next: "Won" | "Not a fit" | "New") {
    const prev = status;
    setStatus(next);
    setErr(null);
    try {
      const res = await fetch(`/api/admin/application/${r.id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: next }) });
      if (!res.ok) throw new Error(String(res.status));
      if (next === "Won") window.open(wa, "_blank", "noopener");
      start(() => router.refresh());
    } catch {
      setStatus(prev);
      setErr("Could not save. Try again.");
    }
  }

  return (
    <li className={`rounded-card border bg-ink-2 p-4 ${status === "New" ? "border-lime" : "border-ink-4"}`}>
      <div className="flex gap-4">
        {r.receiptUrl ? (
          <a href={r.receiptUrl} target="_blank" rel="noopener" className="shrink-0" title="Open the full screenshot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.receiptUrl} alt={`Payment screenshot from ${r.name}`} className="h-28 w-20 rounded-lg bg-ink object-cover" loading="lazy" />
          </a>
        ) : (
          <div className="grid h-28 w-20 shrink-0 place-items-center rounded-lg bg-ink text-[11px] text-bone-3">No image</div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate font-semibold">{r.name}</p>
            <span className="shrink-0 text-[12px] text-bone-3">{ago(r.created_at)} ago</span>
          </div>
          <a href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noopener" className="text-sm text-bone-2 underline underline-offset-4">
            @{r.instagram}
          </a>
          <p className="mt-1 text-[13px] text-bone-3">
            {r.followers ? `${r.followers} · ` : ""}+{r.whatsapp}
            {r.note ? ` · ${r.note}` : ""}
          </p>
          <p className={`mt-2 inline-flex rounded-md px-2 py-0.5 text-[12px] font-semibold ${status === "Won" ? "bg-lime/15 text-lime" : status === "Not a fit" ? "bg-coral/15 text-coral" : "bg-bone/10 text-bone"}`}>
            {LABEL[status] ?? status}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {status !== "Won" && (
          <button type="button" disabled={pending} onClick={() => set("Won")} className="min-h-10 rounded-pill bg-lime px-4 text-sm font-semibold text-ink">
            Verify + WhatsApp {first}
          </button>
        )}
        {status === "Won" && (
          <a href={wa} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center rounded-pill bg-lime px-4 text-sm font-semibold text-ink">
            WhatsApp {first} again
          </a>
        )}
        {status !== "Not a fit" && (
          <button type="button" disabled={pending} onClick={() => set("Not a fit")} className="min-h-10 rounded-pill border border-ink-4 px-4 text-sm text-bone-2">
            Reject
          </button>
        )}
        {status !== "New" && (
          <button type="button" disabled={pending} onClick={() => set("New")} className="min-h-10 rounded-pill px-3 text-sm text-bone-3">
            Undo
          </button>
        )}
        {err && <span className="self-center text-[13px] text-coral">{err}</span>}
      </div>
    </li>
  );
}
