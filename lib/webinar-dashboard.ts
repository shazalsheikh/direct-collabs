import "server-only";
import { connection } from "next/server";
import { db } from "./db";
import { WEBINAR } from "./webinar.config";
import { adInsights, AD_TAX_RATE } from "./meta-ads";
import { countWebinarSeatsTaken } from "./webinar";

/**
 * Numbers for the /admin webinar dashboard: a date range (in Pakistan time), the same-length
 * period before it for comparison, seat sales from Supabase and ad cost from Meta.
 * A "sale" is a verified seat (status Won). "To verify" is an uploaded screenshot not checked yet.
 */

export type Preset = "today" | "yesterday" | "7" | "30" | "month" | "lastmonth" | "all" | "custom";
export type Source = "all" | "meta" | "other";
export const PRESETS: [Preset, string][] = [
  ["today", "Today"],
  ["yesterday", "Yesterday"],
  ["7", "7 days"],
  ["30", "30 days"],
  ["month", "This month"],
  ["lastmonth", "Last month"],
  ["all", "All time"],
];

export type Totals = { revenue: number; sales: number; toVerify: number; toVerifyValue: number; rejected: number; uploads: number };
export type DashDay = { day: string; uploads: number; sales: number; revenue: number; adCost: number };
export type Dashboard = {
  configured: boolean;
  preset: Preset;
  source: Source;
  from: string;
  to: string;
  prevFrom: string | null;
  prevTo: string | null;
  cur: Totals;
  prev: Totals | null;
  days: DashDay[];
  seatsLeft: number | null;
  /** Every registration that wasn't rejected (holds included), same rule as seatsLeft. */
  seatsTaken: number | null;
  ads: null | {
    currency: string;
    taxRate: number;
    spend: number; // before tax
    cost: number; // with card tax
    tax: number;
    checkouts: number;
    prevCost: number | null;
  };
};

const PKT = 5 * 3600e3;
const today = () => new Date(Date.now() + PKT).toISOString().slice(0, 10);
const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const startUtc = (d: string) => new Date(Date.parse(`${d}T00:00:00+05:00`)).toISOString();
const pktDay = (iso: string) => new Date(Date.parse(iso) + PKT).toISOString().slice(0, 10);
const span = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5) + 1;
const isDay = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

type Reg = { status: string; created_at: string; utm: Record<string, string> | null; fbclid: string | null; fbc: string | null };

/** Came from a Meta ad: a click id, Meta's click cookie, or a Meta-ish utm_source. */
const fromMeta = (r: Reg) => !!(r.fbclid || r.fbc || /fb|facebook|ig|insta|meta/i.test(r.utm?.utm_source ?? ""));
const amountOf = (r: Reg) => Number(r.utm?.amount) || WEBINAR.price;

function totals(rows: Reg[]): Totals {
  const t: Totals = { revenue: 0, sales: 0, toVerify: 0, toVerifyValue: 0, rejected: 0, uploads: rows.length };
  for (const r of rows) {
    if (r.status === "Won") {
      t.sales += 1;
      t.revenue += amountOf(r);
    } else if (r.status === "Not a fit" || r.utm?.check === "fail") t.rejected += 1; // failed the screenshot check: no seat
    else {
      t.toVerify += 1;
      t.toVerifyValue += amountOf(r);
    }
  }
  return t;
}

export async function loadDashboard(sp: Record<string, string | string[] | undefined>): Promise<Dashboard> {
  await connection(); // "today" and the Meta numbers are per request, never prerendered
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]?.[0] : sp[k]) as string | undefined;
  const source: Source = one("src") === "meta" || one("src") === "other" ? (one("src") as Source) : "all";
  let preset = (PRESETS.some(([p]) => p === one("p")) ? one("p") : "month") as Preset;
  const t = today();
  let from = t;
  let to = t;

  if (isDay(one("from")) && isDay(one("to"))) {
    preset = "custom";
    [from, to] = [one("from")!, one("to")!].sort();
  } else if (preset === "yesterday") from = to = addDays(t, -1);
  else if (preset === "7") from = addDays(t, -6);
  else if (preset === "30") from = addDays(t, -29);
  else if (preset === "month") from = `${t.slice(0, 8)}01`;
  else if (preset === "lastmonth") {
    const firstThis = `${t.slice(0, 8)}01`;
    to = addDays(firstThis, -1);
    from = `${to.slice(0, 8)}01`;
  }

  const client = db();
  const base: Dashboard = { configured: !!client, preset, source, from, to, prevFrom: null, prevTo: null, cur: totals([]), prev: null, days: [], seatsLeft: null, seatsTaken: null, ads: null };
  if (!client) return base;

  // All time starts at the first registration.
  if (preset === "all") {
    const { data } = await client.from("applications").select("created_at").eq("utm->>kind", "webinar").order("created_at", { ascending: true }).limit(1);
    from = data?.[0]?.created_at ? pktDay(data[0].created_at) : t;
  }
  const n = span(from, to);
  const prevTo = preset === "all" ? null : addDays(from, -1);
  const prevFrom = prevTo ? addDays(prevTo, -(n - 1)) : null;

  const [regsRes, seatsTaken, ads, prevAds] = await Promise.all([
    client
      .from("applications")
      .select("status,created_at,utm,fbclid,fbc")
      .eq("utm->>kind", "webinar")
      .gte("created_at", startUtc(prevFrom ?? from))
      .lt("created_at", startUtc(addDays(to, 1)))
      .limit(20000),
    countWebinarSeatsTaken(),
    adInsights(from, to),
    prevFrom && prevTo ? adInsights(prevFrom, prevTo) : Promise.resolve(null),
  ]);
  if (regsRes.error) console.error(regsRes.error);

  const all = ((regsRes.data ?? []) as Reg[])
    .filter((r) => r.utm?.stage !== "hold") // step-1 holds: no payment yet, not an upload or a sale
    .filter((r) => source === "all" || (source === "meta" ? fromMeta(r) : !fromMeta(r)));
  const inCur = all.filter((r) => pktDay(r.created_at) >= from);
  const inPrev = prevFrom ? all.filter((r) => pktDay(r.created_at) < from) : null;

  // One point per day, capped at ~6 months so "All time" stays readable.
  const days: DashDay[] = [];
  for (let d = n > 183 ? addDays(to, -182) : from; d <= to; d = addDays(d, 1)) days.push({ day: d, uploads: 0, sales: 0, revenue: 0, adCost: 0 });
  const byDay = new Map(days.map((d) => [d.day, d]));
  for (const r of inCur) {
    const p = byDay.get(pktDay(r.created_at));
    if (!p) continue;
    p.uploads += 1;
    if (r.status === "Won") {
      p.sales += 1;
      p.revenue += amountOf(r);
    }
  }
  const withTax = (x: number) => Math.round(x * (1 + AD_TAX_RATE));
  for (const a of ads?.days ?? []) {
    const p = byDay.get(a.day);
    if (p) p.adCost = withTax(a.spend);
  }

  return {
    ...base,
    from,
    to,
    prevFrom,
    prevTo,
    cur: totals(inCur),
    prev: inPrev ? totals(inPrev) : null,
    days,
    seatsLeft: seatsTaken === null ? null : Math.max(0, WEBINAR.earlyBirdSeats - seatsTaken),
    seatsTaken,
    ads: ads
      ? {
          currency: ads.currency,
          taxRate: AD_TAX_RATE,
          spend: Math.round(ads.spend),
          cost: withTax(ads.spend),
          tax: withTax(ads.spend) - Math.round(ads.spend),
          checkouts: ads.checkouts,
          prevCost: prevAds ? withTax(prevAds.spend) : null,
        }
      : null,
  };
}
