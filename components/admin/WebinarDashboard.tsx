import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { PRESETS, type Dashboard, type DashDay } from "@/lib/webinar-dashboard";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { DashFilters } from "./DashFilters";

/**
 * Light, at-a-glance webinar dashboard: date range + source filters, money tiles, two daily charts.
 * Same layout as the Digital Lawyer dashboard. Ad tiles need META_ADS_TOKEN (see lib/meta-ads.ts).
 */

const fmtDay = (d: string, year = false) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}), timeZone: "UTC" });
const pct = (x: number) => `${Math.round(x * 100)}%`;

function Delta({ now, before, money = false, invert = false }: { now: number; before: number | null | undefined; money?: boolean; invert?: boolean }) {
  if (before === null || before === undefined) return null;
  const prevLabel = money ? rs(before) : String(before);
  if (before === 0) return <span className="text-muted">prev {prevLabel}</span>;
  const ch = (now - before) / before;
  const good = invert ? ch <= 0 : ch >= 0;
  return (
    <span>
      <span className={good ? "font-semibold text-[#2f7d4f]" : "font-semibold text-[#c0392b]"}>
        {ch >= 0 ? "+" : ""}
        {Math.round(ch * 100)}%
      </span>{" "}
      <span className="text-muted">vs prev {prevLabel}</span>
    </span>
  );
}

function Tile({ label, value, sub, tone = "plain", className = "" }: { label: string; value: ReactNode; sub?: ReactNode; tone?: "plain" | "gold" | "sand" | "alert"; className?: string }) {
  const bg =
    tone === "gold"
      ? "bg-[linear-gradient(135deg,#fdf6ea,#f6ead3)] border-[#e9d9b8]"
      : tone === "sand"
        ? "bg-[linear-gradient(135deg,#f7f3ec,#efe8dc)] border-[#e4dccd]"
        : tone === "alert"
          ? "bg-white border-rose/40"
          : "bg-white border-[#e8e1d4]";
  return (
    <div className={`rounded-2xl border p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)] sm:p-5 ${bg} ${className}`}>
      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6f675c] uppercase">{label}</p>
      <p className="mt-1.5 font-serif text-[30px] leading-tight text-navy tabular-nums sm:text-[34px]">{value}</p>
      {sub && <div className="mt-1 text-[13px] leading-snug text-[#6f675c]">{sub}</div>}
    </div>
  );
}

/** Two bar series per day. SVG, no JS: hover a bar for its exact number. */
function Bars({
  title,
  days,
  a,
  b,
  fmt,
}: {
  title: string;
  days: DashDay[];
  a: { key: keyof DashDay; label: string; color: string };
  b: { key: keyof DashDay; label: string; color: string };
  fmt: (n: number) => string;
}) {
  const max = Math.max(1, ...days.flatMap((d) => [Number(d[a.key]), Number(d[b.key])]));
  const W = 1000;
  const H = 220;
  const slot = W / Math.max(1, days.length);
  const bw = Math.max(2, Math.min(28, slot * 0.32));
  const y = (v: number) => H - (v / max) * (H - 8);
  return (
    <div className="rounded-2xl border border-[#e8e1d4] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-serif text-[20px] text-navy">{title}</p>
        <p className="flex gap-4 text-[13px] text-[#6f675c]">
          {[a, b].map((s) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </p>
      </div>
      <div className="relative mt-4 pl-10">
        {[1, 0.66, 0.33].map((f) => (
          <span key={f} className="absolute left-0 w-9 text-right text-[11px] text-[#9a9184] tabular-nums" style={{ top: `${(1 - f) * 100}%`, transform: "translateY(-50%)" }}>
            {fmt(Math.round(max * f))}
          </span>
        ))}
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-48 w-full" role="img" aria-label={title}>
          {[0.33, 0.66, 1].map((f) => (
            <line key={f} x1="0" x2={W} y1={y(max * f)} y2={y(max * f)} stroke="#eee8de" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {days.map((d, i) => {
            const cx = i * slot + slot / 2;
            return (
              <g key={d.day}>
                {[a, b].map((s, j) => {
                  const v = Number(d[s.key]);
                  return (
                    <rect key={s.label} x={cx + (j ? 1 : -bw - 1)} width={bw} y={y(v)} height={H - y(v)} rx="2" fill={s.color}>
                      <title>{`${fmtDay(d.day)} · ${s.label}: ${fmt(v)}`}</title>
                    </rect>
                  );
                })}
              </g>
            );
          })}
        </svg>
        <div className="mt-1 flex justify-between text-[11px] text-[#9a9184]">
          <span>{days[0] ? fmtDay(days[0].day) : ""}</span>
          {days.length > 2 && <span>{fmtDay(days[Math.floor(days.length / 2)].day)}</span>}
          <span>{days.length > 1 ? fmtDay(days[days.length - 1].day) : ""}</span>
        </div>
      </div>
    </div>
  );
}

export function WebinarDashboard({ d }: { d: Dashboard }) {
  const { cur, prev, ads } = d;
  const n = d.days.length;
  const q = (p: string) => `/admin?${new URLSearchParams({ p, ...(d.source !== "all" ? { src: d.source } : {}) })}`;
  const updated = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });
  const profit = ads ? cur.revenue - ads.cost : null;
  const prevProfit = ads && prev && ads.prevCost !== null ? prev.revenue - ads.prevCost : null;
  const cps = ads && cur.sales ? Math.round(ads.cost / cur.sales) : null;
  const prevCps = ads && prev && prev.sales && ads.prevCost !== null ? Math.round(ads.prevCost / prev.sales) : null;
  const roas = ads && ads.cost ? cur.revenue / ads.cost : null;
  const prevRoas = ads && prev && ads.prevCost ? prev.revenue / ads.prevCost : null;
  const noAds = <span>Connect Meta ads to see this</span>;

  return (
    <section>
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-[14px] font-bold text-white">
            D<span className="text-[#ff7aa8]">C</span>
          </span>
          <div className="leading-tight">
            <p className="font-serif text-[22px] text-navy">DirectCollabs</p>
            <p className="text-[12px] tracking-[0.12em] text-[#6f675c] uppercase">Updated {updated}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/admin?${new URLSearchParams({ ...(d.preset === "custom" ? { from: d.from, to: d.to } : { p: d.preset }), ...(d.source !== "all" ? { src: d.source } : {}) })}`} className="inline-flex min-h-11 items-center rounded-full border border-[#e4dccd] bg-white px-4 text-[14px] font-semibold text-navy">
            Refresh
          </Link>
          <form method="post" action="/api/admin/logout">
            <button className="min-h-11 rounded-full border border-[#e4dccd] bg-white px-4 text-[14px] font-semibold text-navy">Sign out</button>
          </form>
        </div>
      </header>

      <div className="mt-5 rounded-2xl border border-[#e8e1d4] bg-white/70 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map(([p, label]) => (
            <Link
              key={p}
              href={q(p)}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-[14px] font-semibold ${d.preset === p ? "border-navy bg-navy text-white" : "border-[#e4dccd] bg-white text-navy"}`}
            >
              {label}
            </Link>
          ))}
        </div>
        <Suspense>
          <DashFilters source={d.source} from={d.from} to={d.to} custom={d.preset === "custom"} />
        </Suspense>
        <p className="mt-3 text-[13px] text-[#6f675c]">
          {fmtDay(d.from)} to {fmtDay(d.to, true)}
          {d.prevFrom ? ` · compared with the previous ${n} day${n === 1 ? "" : "s"}` : ""}
          {d.source !== "all" ? ` · ${d.source === "meta" ? "Meta ads only" : "non-ad traffic only"}` : ""}
        </p>
      </div>

      {/* Row 1: money in */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Tile
          tone="gold"
          className="col-span-2"
          label="Revenue (verified)"
          value={rs(cur.revenue)}
          sub={
            <>
              <Delta now={cur.revenue} before={prev?.revenue} money />
              {cur.rejected > 0 && (
                <>
                  {" · "}
                  <span className="font-semibold text-[#c0392b]">{cur.rejected} rejected</span> not counted
                </>
              )}
            </>
          }
        />
        <Tile label="Seats sold" value={cur.sales} sub={<Delta now={cur.sales} before={prev?.sales} />} />
        <Tile
          tone={cur.toVerify ? "alert" : "plain"}
          label="To verify"
          value={<span className={cur.toVerify ? "text-rose" : ""}>{cur.toVerify}</span>}
          sub={cur.toVerify ? `${rs(cur.toVerifyValue)} waiting · check below` : "All checked"}
        />
        <Tile
          label="Early-bird left"
          value={d.seatsLeft === null ? "–" : `${d.seatsLeft}`}
          sub={d.seatsLeft === 0 ? <span className="font-semibold text-[#c0392b]">Sold out: raise price to {rs(WEBINAR.regularPrice)}</span> : `of ${WEBINAR.earlyBirdSeats} at ${rs(WEBINAR.price)}`}
        />
      </div>

      {/* Row 2: what the ads cost and what's left */}
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Tile
          tone="sand"
          label="Ad cost"
          value={ads ? rs(ads.cost) : "–"}
          sub={ads ? `incl. ${rs(ads.tax)} card tax${ads.checkouts ? ` · ${rs(Math.round(ads.cost / ads.checkouts))} per checkout` : ""}${ads.currency !== "PKR" ? ` · in ${ads.currency}` : ""}` : noAds}
        />
        <Tile
          tone="sand"
          label="Profit after ads"
          value={profit === null ? "–" : <span className={profit < 0 ? "text-[#c0392b]" : "text-[#2f7d4f]"}>{rs(profit)}</span>}
          sub={profit === null ? noAds : `${cur.revenue ? `margin ${pct(profit / cur.revenue)}` : "no revenue yet"}${prevProfit !== null ? ` · prev ${rs(prevProfit)}` : ""}`}
        />
        <Tile tone="sand" label="Cost per sale" value={cps === null ? "–" : rs(cps)} sub={ads ? (prevCps !== null ? `prev ${rs(prevCps)}` : cur.sales ? "" : "no verified sales yet") : noAds} />
        <Tile tone="sand" label="ROAS" value={roas === null ? "–" : `${roas.toFixed(2)}x`} sub={ads ? (prevRoas !== null ? `prev ${prevRoas.toFixed(2)}x` : "revenue ÷ ad cost") : noAds} />
        <Tile
          tone="sand"
          className="col-span-2 lg:col-span-1"
          label="Checkout to sale"
          value={ads && ads.checkouts ? pct(cur.sales / ads.checkouts) : "–"}
          sub={ads ? `${ads.checkouts} checkouts from ads` : noAds}
        />
      </div>

      {/* Charts */}
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Bars
          title="Uploads and sales by day"
          days={d.days}
          a={{ key: "uploads", label: "Uploads", color: "#6f86a6" }}
          b={{ key: "sales", label: "Verified", color: "#1c1a17" }}
          fmt={(v) => String(v)}
        />
        <Bars
          title="Revenue vs ad cost by day"
          days={d.days}
          a={{ key: "revenue", label: "Revenue", color: "#b8913f" }}
          b={{ key: "adCost", label: "Ad cost", color: "#a7b0bf" }}
          fmt={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))}
        />
      </div>
    </section>
  );
}
