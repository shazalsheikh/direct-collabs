import "server-only";
import { db } from "./db";
import { DbUnavailable } from "./orders";
import { EARLY_BIRD, WEBINAR } from "./webinar.config";

/**
 * Webinar registrations live in the `applications` table (no migration needed):
 * utm.kind = "webinar", the receipt path and amount sit in `utm`, and the status
 * reads as New = "to verify", Won = "verified", Not a fit = "rejected".
 * Screenshots go to the private "receipts" bucket and are shown in /admin by signed URL.
 */

export type WebinarReg = {
  id: string;
  name: string;
  whatsapp: string;
  instagram: string;
  followers: string;
  note: string | null;
  utm: Record<string, string>;
  status: string;
  created_at: string;
  receiptUrl: string | null;
};

export async function saveWebinarRegistration(r: {
  name: string;
  whatsapp: string;
  instagram: string;
  /** Stored in utm.city: the applications table has no city column. */
  city: string;
  receipt: { bytes: ArrayBuffer; type: string; ext: string };
  utm: Record<string, string>;
  /** "Won" when the screenshot check passed, else "New" (to verify). */
  status: "Won" | "New";
  /** Screenshot check results, kept in utm: check (pass | fail | manual), check_reason, txn, hash, read. */
  check: Record<string, string>;
  fbp: string | null;
  fbc: string | null;
  fbclid: string | null;
  /** The ticket price when they uploaded (the early-bird price, or the regular price once it sold out). */
  price: number;
}): Promise<{ id: string }> {
  const client = db();
  if (!client) throw new DbUnavailable();
  const path = `webinar/${WEBINAR.id}/${crypto.randomUUID()}.${r.receipt.ext}`;
  const up = await client.storage.from("receipts").upload(path, r.receipt.bytes, { contentType: r.receipt.type, upsert: false });
  if (up.error) throw new Error(up.error.message);
  const row = {
      name: r.name,
      whatsapp: r.whatsapp,
      instagram: r.instagram,
      followers: "", // column is NOT NULL; the webinar form no longer asks for followers
      rate: "Webinar ticket",
      paid_status: `Paid ${r.price}`,
      utm: { ...r.utm, ...r.check, city: r.city, kind: "webinar", webinar: WEBINAR.id, receipt: path, amount: String(r.price) },
      fbp: r.fbp,
      fbc: r.fbc,
      fbclid: r.fbclid,
      status: r.status,
  };
  // One row per person: the upload fills in their step-1 hold, or replaces a failed attempt.
  const { data: prev } = await client
    .from("applications")
    .select("id")
    .eq("whatsapp", r.whatsapp)
    .eq("utm->>webinar", WEBINAR.id)
    .neq("status", "Not a fit")
    .or("utm->>stage.eq.hold,and(utm->>check.eq.fail,status.eq.New)")
    .order("created_at", { ascending: false })
    .limit(1);
  const res = prev?.[0]
    ? // created_at moves to the upload time so the dashboard counts the sale on the day they paid.
      await client.from("applications").update({ ...row, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("id", prev[0].id).select("id").single()
    : await client.from("applications").insert(row).select("id").single();
  if (res.error) throw new Error(res.error.message);
  return { id: res.data.id as string };
}

/**
 * Step 1 of the pay page: name + WhatsApp before they leave to pay. Saved as a "hold" (utm.stage = "hold"),
 * which takes no seat and isn't a sale. It shows in /admin under "Didn't pay yet" so you can send a reminder.
 * The upload later fills in this same row. Repeat taps update the hold instead of adding rows.
 */
export async function saveWebinarHold(h: {
  name: string;
  whatsapp: string;
  city: string;
  instagram: string;
  utm: Record<string, string>;
  fbp: string | null;
  fbc: string | null;
  fbclid: string | null;
}): Promise<{ id: string; already: boolean }> {
  const client = db();
  if (!client) throw new DbUnavailable();
  const { data: existing } = await client
    .from("applications")
    .select("id,utm")
    .eq("whatsapp", h.whatsapp)
    .eq("utm->>kind", "webinar")
    .eq("utm->>webinar", WEBINAR.id)
    .neq("status", "Not a fit")
    .order("created_at", { ascending: false })
    .limit(1);
  const row = existing?.[0] as { id: string; utm: Record<string, string> } | undefined;
  // Already uploaded a screenshot: nothing to hold.
  if (row && row.utm?.stage !== "hold") return { id: row.id, already: true };
  if (row) {
    const { error } = await client
      .from("applications")
      .update({ name: h.name, instagram: h.instagram, utm: { ...row.utm, city: h.city }, updated_at: new Date().toISOString() })
      .eq("id", row.id);
    if (error) throw new Error(error.message);
    return { id: row.id, already: false };
  }
  const { data, error } = await client
    .from("applications")
    .insert({
      name: h.name,
      whatsapp: h.whatsapp,
      instagram: h.instagram,
      followers: "",
      rate: "Webinar ticket",
      paid_status: "Not paid yet",
      utm: { ...h.utm, city: h.city, kind: "webinar", webinar: WEBINAR.id, stage: "hold" },
      fbp: h.fbp,
      fbc: h.fbc,
      fbclid: h.fbclid,
      status: "New",
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return { id: data.id as string, already: false };
}

/**
 * Has this transaction ID or image already been used for a seat? Failed and rejected attempts don't count,
 * so a person can re-upload the same genuine screenshot after fixing something else.
 */
export async function receiptAlreadyUsed(txn: string | null, hash: string): Promise<{ txnUsed: boolean; imageUsed: boolean }> {
  const client = db();
  if (!client) return { txnUsed: false, imageUsed: false };
  const base = () =>
    client
      .from("applications")
      .select("id", { count: "exact", head: true })
      .eq("utm->>kind", "webinar")
      .neq("status", "Not a fit")
      .or("status.neq.New,utm->>check.is.null,utm->>check.neq.fail");
  const [t, h] = await Promise.all([
    txn ? base().eq("utm->>txn", txn) : Promise.resolve({ count: 0 }),
    base().eq("utm->>hash", hash),
  ]);
  return { txnUsed: (t.count ?? 0) > 0, imageUsed: (h.count ?? 0) > 0 };
}

/** This webinar's registrations, newest first, each with a 6-hour link to its screenshot. */
export async function listWebinarRegistrations(): Promise<WebinarReg[] | null> {
  const client = db();
  if (!client) return null;
  const { data, error } = await client
    .from("applications")
    .select("id,name,whatsapp,instagram,followers,note,utm,status,created_at")
    .eq("utm->>kind", "webinar")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) return null;
  const rows = (data ?? []) as Omit<WebinarReg, "receiptUrl">[];
  const paths = rows.map((r) => r.utm?.receipt).filter(Boolean) as string[];
  const urls = new Map<string, string>();
  if (paths.length) {
    const { data: signed } = await client.storage.from("receipts").createSignedUrls(paths, 6 * 3600);
    for (const s of signed ?? []) if (s.path && s.signedUrl) urls.set(s.path, s.signedUrl);
  }
  return rows.map((r) => ({ ...r, receiptUrl: urls.get(r.utm?.receipt) ?? null }));
}

/** Early-bird seats taken for this webinar: every registration that wasn't rejected (same rule as /admin). */
export async function countWebinarSeatsTaken(): Promise<number | null> {
  const client = db();
  if (!client) return null;
  const { count, error } = await client
    .from("applications")
    .select("id", { count: "exact", head: true })
    .eq("utm->>kind", "webinar")
    .eq("utm->>webinar", WEBINAR.id)
    .neq("status", "Not a fit")
    // A screenshot that failed the automatic check holds no seat, unless you verify it by hand.
    .or("status.neq.New,utm->>check.is.null,utm->>check.neq.fail")
    // Step-1 holds (no payment yet) never take a seat.
    .or("utm->>stage.is.null,utm->>stage.neq.hold");
  return error ? null : (count ?? 0);
}

/**
 * The live price. Early-bird (WEBINAR.price) until WEBINAR.earlyBirdSeats seats are taken, then the
 * regular price, automatically. `left` is null when there's no early-bird or the count can't be read;
 * a failed count keeps the early-bird price, so a database hiccup never blocks or overcharges a sale.
 */
export async function earlyBirdState(): Promise<{ price: number; left: number | null }> {
  if (!EARLY_BIRD) return { price: WEBINAR.price, left: null };
  const taken = await countWebinarSeatsTaken();
  if (taken === null) return { price: WEBINAR.price, left: null };
  const left = Math.max(0, WEBINAR.earlyBirdSeats - taken);
  return { price: left > 0 ? WEBINAR.price : WEBINAR.regularPrice, left };
}
