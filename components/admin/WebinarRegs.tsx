"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { WebinarReg } from "@/lib/webinar";
import { EARLY_BIRD, NOT_HAPPY, WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { waSend } from "@/lib/site.config";
import { HoldAlerts, markCalled, useCalled } from "./HoldAlerts";

/**
 * Paid webinar seats for the current webinar, newest first, in tabs: To verify / Verified / Rejected / All.
 * Open the screenshot, check it against your JazzCash / bank app, then Verify (or Reject).
 * Verify opens WhatsApp with the confirmation message ready to send.
 * Stored statuses: New = to verify, Won = verified, Not a fit = rejected.
 * "Didn't pay yet" = filled step 1 (name + WhatsApp) but never uploaded: utm.stage = "hold".
 * Contacted on a hold = you've sent the reminder.
 */
const LABEL: Record<string, string> = { New: "To verify", Won: "Verified", "Not a fit": "Rejected", fail: "Failed check" };
type Tab = "New" | "Won" | "Not a fit" | "fail" | "hold" | "all";
/** Which tab a row sits in. A failed screenshot still waiting has its own tab; removed holds are hidden. */
const tabOf = (r: WebinarReg) =>
  r.utm?.stage === "hold" ? (r.status === "Not a fit" ? "removed" : "hold") : r.status === "New" && r.utm?.check === "fail" ? "fail" : r.status;

function ago(iso: string) {
  const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (m < 60) return `${m}m`;
  const h = Math.round(m / 60);
  return h < 48 ? `${h}h` : `${Math.round(h / 24)}d`;
}

/** " today" / " yesterday" (Pakistan calendar days) for the reminder text; nothing if older. */
function startedWhen(iso: string) {
  const day = (t: number) => new Date(t + 5 * 3600_000).toISOString().slice(0, 10);
  const days = Math.round((Date.parse(day(Date.now())) - Date.parse(day(Date.parse(iso)))) / 86_400_000);
  return days === 0 ? " today" : days === 1 ? " yesterday" : "";
}

export function WebinarRegs({ regs }: { regs: WebinarReg[] | null }) {
  const mine = (regs ?? []).filter((r) => r.utm?.webinar === WEBINAR.id);
  const uploads = mine.filter((r) => r.utm?.stage !== "hold");
  const [tab, setTab] = useState<Tab>(mine.some((r) => tabOf(r) === "New") ? "New" : "all");
  if (!regs) return null;
  const count = (t: Tab) => (t === "all" ? uploads.length : mine.filter((r) => tabOf(r) === t).length);
  const list = tab === "all" ? uploads : mine.filter((r) => tabOf(r) === tab);

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="font-asap text-[24px] font-extrabold text-navy">
          Seats for {WEBINAR.dateShort}
          <span className="ml-2 text-[14px] text-muted">{uploads.length} uploads</span>
        </p>
      </div>
      <HoldAlerts holds={mine.filter((r) => tabOf(r) === "hold")} />
      <div className="mt-3 flex gap-1 overflow-x-auto rounded-full border border-rose/20 bg-white p-1 text-[14px] font-semibold">
        {(
          [
            ["New", "To verify"],
            ["Won", "Verified"],
            ["Not a fit", "Rejected"],
            ["fail", "Failed check"],
            ["hold", "Didn't pay yet"],
            ["all", "All"],
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 ${tab === t ? "bg-rose text-white" : "text-navy/70"}`}
          >
            {label}
            <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${tab === t ? "bg-white/15" : t === "New" && count(t) ? "bg-rose text-white" : "bg-blush"}`}>{count(t)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {list.length === 0 && <li className="rounded-2xl border border-dashed border-rose/20 bg-white p-6 text-center text-sm text-muted">Nothing here.</li>}
        {list.map((r) => (r.utm?.stage === "hold" ? <HoldRow key={r.id} r={r} /> : <Row key={r.id} r={r} />))}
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
  const wa = waSend(confirmMsg, r.whatsapp);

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
    <li className={`rounded-2xl border bg-white p-4 ${status === "New" ? "border-rose/40" : "border-rose/15"}`}>
      <div className="flex gap-4">
        {r.receiptUrl ? (
          <a href={r.receiptUrl} target="_blank" rel="noopener" className="shrink-0" title="Open the full screenshot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.receiptUrl} alt={`Payment screenshot from ${r.name}`} className="h-28 w-20 rounded-lg bg-blush object-cover" loading="lazy" />
          </a>
        ) : (
          <div className="grid h-28 w-20 shrink-0 place-items-center rounded-lg bg-blush text-[11px] text-muted">No image</div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate font-semibold text-navy">{r.name}</p>
            <span className="shrink-0 text-[12px] text-muted">{ago(r.created_at)} ago</span>
          </div>
          <a href={`https://instagram.com/${r.instagram}`} target="_blank" rel="noopener" className="text-sm text-navy/80 underline underline-offset-4">
            @{r.instagram}
          </a>
          <p className="mt-1 text-[13px] text-muted">
            {r.utm?.city ? `📍 ${r.utm.city} · ` : ""}{r.followers ? `${r.followers} · ` : ""}+{r.whatsapp}
            {r.note ? ` · ${r.note}` : ""}
          </p>
          <p
            className={`mt-2 inline-flex rounded-md px-2 py-0.5 text-[12px] font-semibold ${status === "Won" ? "bg-[#2f7d4f]/10 text-[#2f7d4f]" : status === "Not a fit" ? "bg-[#c0392b]/10 text-[#c0392b]" : "bg-rose/10 text-rose"}`}
          >
            {LABEL[status === "New" && r.utm?.check === "fail" ? "fail" : status] ?? status}
          </p>
          <Check r={r} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {status !== "Won" && (
          <button type="button" disabled={pending} onClick={() => set("Won")} className="min-h-10 rounded-full bg-rose px-4 text-sm font-semibold text-white hover:bg-[#9c2650]">
            Verify + WhatsApp {first}
          </button>
        )}
        {status === "Won" && (
          <a href={wa} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center rounded-full bg-[#1faa53] px-4 text-sm font-semibold text-white">
            WhatsApp {first} again
          </a>
        )}
        {status !== "Not a fit" && (
          <button type="button" disabled={pending} onClick={() => set("Not a fit")} className="min-h-10 rounded-full border border-rose/20 px-4 text-sm text-navy/70">
            Reject
          </button>
        )}
        {status !== "New" && (
          <button type="button" disabled={pending} onClick={() => set("New")} className="min-h-10 rounded-full px-3 text-sm text-muted">
            Undo
          </button>
        )}
        {err && <span className="self-center text-[13px] text-[#c0392b]">{err}</span>}
      </div>
    </li>
  );
}

/** What the automatic screenshot check found. */
function Check({ r }: { r: WebinarReg }) {
  const u = r.utm ?? {};
  if (!u.check) return null;
  let read: { amount?: number | null; to?: string | null; acct?: string | null; date?: string | null } = {};
  try {
    read = JSON.parse(u.read || "{}");
  } catch {}
  const seen = [read.amount != null ? `Rs ${read.amount}` : "", read.to ?? "", read.acct ?? "", u.txn ? `TID ${u.txn}` : ""].filter(Boolean).join(" · ");
  const tone = u.check === "pass" ? "text-[#2f7d4f]" : u.check === "fail" ? "text-[#c0392b]" : u.check === "review" ? "text-[#b7791f]" : "text-muted";
  const head =
    u.check === "pass"
      ? "✅ Auto-verified"
      : u.check === "fail"
        ? `⛔ ${u.check_reason || "Failed check"}`
        : u.check === "review"
          ? `🔎 Check by hand: ${u.check_reason}`
          : "🕑 Not auto-checked, check by hand";
  return (
    <div className="mt-1.5 text-[12px] leading-snug">
      <p className={`font-semibold ${tone}`}>{head}</p>
      {seen && <p className="text-muted">Read: {seen}</p>}
    </div>
  );
}

/** Filled step 1 but never uploaded: one tap opens WhatsApp with a reminder and marks them reminded. */
function HoldRow({ r }: { r: WebinarReg }) {
  const router = useRouter();
  const [status, setStatus] = useState(r.status);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const first = r.name.split(" ")[0];
  const pay = WEBINAR_PAY[0];
  // The one reminder message, word for word. Name and "today"/"yesterday" fill in per lead.
  const msg = [
    `Hi ${first}! Team Sheikh Shazal here 👋`,
    `You started booking${startedWhen(r.created_at)} but didn't finish.`,
    `Imagine opening Instagram and a brand has messaged YOU:\n"Love your content! We want a paid collab. What's your rate?"`,
    `No more DMing brands. No more "seen". No more barter.\nOn Sunday, I'll show you exactly how.`,
    `📅 ${WEBINAR.dateShort} · 8:30 PM · Live on Zoom\n💰 ${rs(WEBINAR.price)}${EARLY_BIRD ? ` (normally ${rs(WEBINAR.regularPrice)})` : ""}${WEBINAR.ticketRefund ? "\n🛡️ Not worth it? Full money back." : NOT_HAPPY ? `\n${NOT_HAPPY}` : ""}`,
    `Send ${rs(WEBINAR.price)} to ${pay.method} ${pay.display} (${pay.title}) and send the screenshot here.`,
    `I'll add you to the group right away.`,
  ].join("\n\n");
  const wa = waSend(msg, r.whatsapp);
  const called = useCalled().has(r.id);

  async function set(next: "Contacted" | "Not a fit") {
    const prev = status;
    setStatus(next);
    setErr(null);
    try {
      const res = await fetch(`/api/admin/application/${r.id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: next }) });
      if (!res.ok) throw new Error(String(res.status));
      start(() => router.refresh());
    } catch {
      setStatus(prev);
      setErr("Could not save. Try again.");
    }
  }

  return (
    <li className={`rounded-2xl border bg-white p-4 ${status === "Contacted" ? "border-rose/15" : "border-rose/40"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-semibold text-navy">{r.name}</p>
          <p className="text-[13px] text-muted">+{r.whatsapp}</p>
        </div>
        <span className="shrink-0 text-[12px] text-muted">{ago(r.created_at)} ago</span>
      </div>
      <p className={`mt-2 inline-flex rounded-md px-2 py-0.5 text-[12px] font-semibold ${status === "Contacted" ? "bg-[#2f7d4f]/10 text-[#2f7d4f]" : "bg-[#b7791f]/10 text-[#b7791f]"}`}>
        {status === "Contacted" ? "Reminder sent" : "Didn't pay yet"}
      </p>
      {called && <span className="mt-2 ml-1.5 inline-flex rounded-md bg-[#2f7d4f]/10 px-2 py-0.5 text-[12px] font-semibold text-[#2f7d4f]">📞 Called</span>}
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          href={`tel:+${r.whatsapp}`}
          onClick={() => markCalled(r.id)}
          className="inline-flex min-h-10 items-center rounded-full bg-[#2f7d4f] px-4 text-sm font-semibold text-white"
        >
          📞 Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener"
          onClick={() => status !== "Contacted" && set("Contacted")}
          className="inline-flex min-h-10 items-center rounded-full bg-rose px-4 text-sm font-semibold text-white hover:bg-[#9c2650]"
        >
          {`Send message to ${first}`}
        </a>
        <button type="button" disabled={pending} onClick={() => set("Not a fit")} className="min-h-10 rounded-full border border-rose/20 px-4 text-sm text-navy/70">
          Remove
        </button>
        {err && <span className="self-center text-[13px] text-[#c0392b]">{err}</span>}
      </div>
    </li>
  );
}
