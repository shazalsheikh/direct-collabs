import "server-only";
import { db } from "./db";
import { DbUnavailable } from "./orders";
import { WEBINAR } from "./webinar.config";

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
  fbp: string | null;
  fbc: string | null;
  fbclid: string | null;
}): Promise<{ id: string }> {
  const client = db();
  if (!client) throw new DbUnavailable();
  const path = `webinar/${WEBINAR.id}/${crypto.randomUUID()}.${r.receipt.ext}`;
  const up = await client.storage.from("receipts").upload(path, r.receipt.bytes, { contentType: r.receipt.type, upsert: false });
  if (up.error) throw new Error(up.error.message);
  const { data, error } = await client
    .from("applications")
    .insert({
      name: r.name,
      whatsapp: r.whatsapp,
      instagram: r.instagram,
      followers: "", // column is NOT NULL; the webinar form no longer asks for followers
      rate: "Webinar ticket",
      paid_status: `Paid ${WEBINAR.price}`,
      utm: { ...r.utm, city: r.city, kind: "webinar", webinar: WEBINAR.id, receipt: path, amount: String(WEBINAR.price) },
      fbp: r.fbp,
      fbc: r.fbc,
      fbclid: r.fbclid,
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return { id: data.id as string };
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
    .neq("status", "Not a fit");
  return error ? null : (count ?? 0);
}
