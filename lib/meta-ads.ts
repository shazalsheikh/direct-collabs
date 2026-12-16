import "server-only";

/**
 * Ad spend + checkouts from the Meta Marketing API, for the /admin dashboard.
 *
 * Needs (Netlify env, Production):
 *   META_ADS_TOKEN       a System User token with ads_read on the ad account (secret)
 *   META_AD_ACCOUNT_ID   digits only, e.g. 1107581045224557 (defaults to the webinar ad account)
 * Optional:
 *   META_ADS_CAMPAIGN    only count campaigns whose name contains this (default "Webinar"),
 *                        so other campaigns in the same ad account don't inflate the cost
 *   AD_TAX_RATE          card tax added on top of Meta's spend, 0.05 = 5% (default 0.05)
 * Returns null when the token is missing or Meta refuses, and the dashboard shows "Connect Meta ads".
 */

const V = "v21.0";
const ACCOUNT = (process.env.META_AD_ACCOUNT_ID || "1107581045224557").replace(/^act_/, "");
const CAMPAIGN = process.env.META_ADS_CAMPAIGN ?? "Webinar";
export const AD_TAX_RATE = Number(process.env.AD_TAX_RATE ?? "0.05") || 0;

export type AdDay = { day: string; spend: number; checkouts: number };
export type AdInsights = { spend: number; checkouts: number; currency: string; days: AdDay[] };

type Row = { date_start: string; spend?: string; actions?: { action_type: string; value: string }[] };

/** Meta reports the same checkout under several names; take the first one present. */
function checkoutsOf(r: Row) {
  const a = r.actions ?? [];
  for (const t of ["omni_initiated_checkout", "offsite_conversion.fb_pixel_initiate_checkout", "initiate_checkout"]) {
    const hit = a.find((x) => x.action_type === t);
    if (hit) return Number(hit.value) || 0;
  }
  return 0;
}

async function get(path: string, params: Record<string, string>, token: string) {
  const q = new URLSearchParams({ ...params, access_token: token });
  const res = await fetch(`https://graph.facebook.com/${V}/${path}?${q}`, { cache: "no-store" });
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || j.error) {
    console.error("meta-ads", j?.error?.message ?? res.status);
    return null;
  }
  return j;
}

/** Daily spend and checkouts between two PKT dates (inclusive), in the ad account's currency. */
export async function adInsights(since: string, until: string): Promise<AdInsights | null> {
  const token = process.env.META_ADS_TOKEN;
  if (!token) return null;
  const params: Record<string, string> = {
    level: "account",
    fields: "spend,actions",
    time_range: JSON.stringify({ since, until }),
    time_increment: "1",
    limit: "400",
  };
  if (CAMPAIGN) params.filtering = JSON.stringify([{ field: "campaign.name", operator: "CONTAIN", value: CAMPAIGN }]);

  const [ins, acct] = await Promise.all([get(`act_${ACCOUNT}/insights`, params, token), get(`act_${ACCOUNT}`, { fields: "currency" }, token)]);
  if (!ins) return null;
  const days: AdDay[] = ((ins.data ?? []) as Row[]).map((r) => ({ day: r.date_start, spend: Number(r.spend ?? 0), checkouts: checkoutsOf(r) }));
  return {
    spend: days.reduce((s, d) => s + d.spend, 0),
    checkouts: days.reduce((s, d) => s + d.checkouts, 0),
    currency: acct?.currency ?? "PKR",
    days,
  };
}
