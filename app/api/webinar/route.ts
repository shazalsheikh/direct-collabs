import { NextResponse, after } from "next/server";
import { createHash } from "node:crypto";
import { saveWebinarRegistration, receiptAlreadyUsed, earlyBirdState } from "@/lib/webinar";
import { DbUnavailable } from "@/lib/orders";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { readReceipt } from "@/lib/receipt-read";
import { checkReceipt, type RuleConfig } from "@/lib/receipt-rules";
import { normalizePkPhone, cleanHandle } from "@/lib/format";
import { sendCapiEvent } from "@/lib/capi";
import { SITE } from "@/lib/site.config";
import { PIXEL_ID } from "@/lib/pixel";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
const MAX = 5 * 1024 * 1024;
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Who the money must reach. Names are matched in lower case; masked forms like "SHA*** ALI" also pass.
const RULES: Omit<RuleConfig, "price"> = {
  names: ["shazal"],
  // The numbers on the pay page, plus the Easypaisa account behind 0300 0132773: Easypaisa receipts
  // show it as "easypaisa Bank-8086" (confirmed against the Easypaisa statement, 18 Dec 2026).
  accounts: [...WEBINAR_PAY.map((p) => p.number.replace(/\D/g, "")), "8086"],
  maxAgeDays: 3,
};

function cookie(header: string | null, name: string) {
  const m = header?.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

/**
 * POST /api/webinar (multipart)
 * A paid webinar seat: details + payment screenshot.
 * The screenshot is read by Claude and checked (receiver, amount, success, transaction ID, date, reuse):
 *  - pass   -> saved as verified ("Won"), Purchase sent, buyer goes to the thank-you page with the group link
 *  - review -> looks genuine but something's missing: saved "to verify" with the reason, buyer goes through
 *  - block  -> clearly wrong: saved for the record (holds no seat), 422 with a plain message to upload again
 *  - can't check (no key, timeout, API error) -> saved "to verify" like before and let through;
 *    the admin check and WhatsApp group approval are the safety net.
 */
export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "bad form" }, { status: 400 });
  }
  if (str(form.get("website"), 200)) return NextResponse.json({ ok: true, ref: "ok" });

  const fields: Record<string, string> = {};
  const name = str(form.get("name"), 80);
  if (name.length < 2) fields.name = "Your name, please.";
  const whatsapp = normalizePkPhone(str(form.get("whatsapp"), 30));
  if (!whatsapp) fields.whatsapp = "WhatsApp number like 03XX XXXXXXX.";
  const city = str(form.get("city"), 60);
  // City is no longer asked; still stored if an older page sends it.
  const instagram = cleanHandle(str(form.get("instagram"), 60));
  if (instagram.length < 2) fields.instagram = "Your Insta username, please.";
  const file = form.get("receipt");
  if (!(file instanceof File) || file.size === 0) fields.receipt = "Upload your payment screenshot.";
  else if (!TYPES[file.type]) fields.receipt = "A photo (JPG, PNG) or PDF, please.";
  else if (file.size > MAX) fields.receipt = "That file is too big. Send a screenshot instead.";
  if (Object.keys(fields).length) return NextResponse.json({ error: "invalid", fields }, { status: 400 });

  let attr: { utm?: Record<string, unknown>; fbp?: string | null; fbc?: string | null; fbclid?: string | null } = {};
  try {
    attr = JSON.parse(str(form.get("attribution"), 4000) || "{}");
  } catch {}
  const utm: Record<string, string> = {};
  for (const [k, v] of Object.entries(attr.utm ?? {}).slice(0, 10)) if (typeof v === "string") utm[k.slice(0, 40)] = v.slice(0, 200);
  const short = (v: unknown) => (typeof v === "string" && v ? v.slice(0, 500) : null);
  const eventId = str(form.get("event_id"), 64) || crypto.randomUUID();

  try {
    const f = file as File;
    const bytes = await f.arrayBuffer();
    const hash = createHash("sha256").update(Buffer.from(bytes)).digest("hex");

    const [read, used, live] = await Promise.all([readReceipt(bytes, f.type), receiptAlreadyUsed(null, hash), earlyBirdState()]);
    // After the early-bird sells out the price is the regular one; an early-bird amount goes to "to verify", not blocked.
    const rules: RuleConfig = { ...RULES, price: live.price, reviewPrices: [...WEBINAR.oldPrices, WEBINAR.price, WEBINAR.regularPrice].filter((p) => p !== live.price) };
    let check: Record<string, string>;
    let verdict: ReturnType<typeof checkReceipt> | null = null;
    if (!read) {
      check = { check: "manual", check_reason: "Automatic check didn't run", hash };
    } else {
      const txn = read.txn_id?.replace(/\s+/g, "") || null;
      const txnUsed = txn ? (await receiptAlreadyUsed(txn, "-")).txnUsed : false;
      verdict = checkReceipt(read, rules, { now: new Date(), txnUsed, imageUsed: used.imageUsed });
      check = {
        check: verdict.result === "pass" ? "pass" : verdict.result === "review" ? "review" : "fail",
        check_reason: verdict.result === "pass" ? "" : verdict.reason,
        hash,
        txn: txn ?? "",
        read: JSON.stringify({ amount: read.amount, to: read.receiver_name, acct: read.receiver_account, date: read.date, status: read.status, notes: read.notes }).slice(0, 600),
      };
    }

    const { id } = await saveWebinarRegistration({
      name,
      whatsapp: whatsapp as string,
      instagram,
      city,
      receipt: { bytes, type: f.type, ext: TYPES[f.type] },
      utm,
      status: verdict?.result === "pass" ? "Won" : "New",
      check,
      fbp: short(attr.fbp),
      fbc: short(attr.fbc),
      fbclid: short(attr.fbclid),
      price: live.price,
    });

    if (verdict?.result === "block") {
      return NextResponse.json({ error: "receipt", kind: verdict.kind, fields: { receipt: verdict.message } }, { status: 422 });
    }

    // Server half of Purchase. No-op until META_CAPI_TOKEN is set.
    const ck = req.headers.get("cookie");
    const ip = req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    const ua = req.headers.get("user-agent");
    after(() =>
      sendCapiEvent({
        pixelId: PIXEL_ID,
        token: process.env.META_CAPI_TOKEN,
        eventName: "Purchase",
        eventId,
        value: live.price,
        currency: "PKR",
        phone: whatsapp,
        fbp: cookie(ck, "_fbp") ?? short(attr.fbp),
        fbc: cookie(ck, "_fbc") ?? short(attr.fbc),
        sourceUrl: `${SITE.url}/webinar/pay`,
        clientIp: ip,
        userAgent: ua,
      }).then(() => undefined),
    );

    return NextResponse.json({ ok: true, ref: id.slice(0, 8).toUpperCase() });
  } catch (err) {
    if (err instanceof DbUnavailable) return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
    console.error(err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
