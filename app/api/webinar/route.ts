import { NextResponse, after } from "next/server";
import { saveWebinarRegistration } from "@/lib/webinar";
import { DbUnavailable } from "@/lib/orders";
import { WEBINAR, WEBINAR_FOLLOWERS } from "@/lib/webinar.config";
import { normalizePkPhone, cleanHandle } from "@/lib/format";
import { sendCapiEvent } from "@/lib/capi";
import { SITE } from "@/lib/site.config";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
const MAX = 5 * 1024 * 1024;
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function cookie(header: string | null, name: string) {
  const m = header?.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}

/**
 * POST /api/webinar (multipart)
 * A paid webinar seat: details + payment screenshot. Saves the screenshot privately, stores the
 * registration for /admin, and sends the server half of the Purchase event (same event_id as the
 * thank-you page, so Meta counts it once).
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
  const instagram = cleanHandle(str(form.get("instagram"), 60));
  if (instagram.length < 2) fields.instagram = "Your Instagram handle.";
  const followers = str(form.get("followers"), 40);
  if (!(WEBINAR_FOLLOWERS as readonly string[]).includes(followers)) fields.followers = "Tap one.";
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
    const { id } = await saveWebinarRegistration({
      name,
      whatsapp: whatsapp as string,
      instagram,
      followers,
      txn: str(form.get("txn"), 80),
      receipt: { bytes: await f.arrayBuffer(), type: f.type, ext: TYPES[f.type] },
      utm,
      fbp: short(attr.fbp),
      fbc: short(attr.fbc),
      fbclid: short(attr.fbclid),
    });

    // Server half of Purchase. No-op until NEXT_PUBLIC_PIXEL_ID and META_CAPI_TOKEN are set.
    const ck = req.headers.get("cookie");
    const ip = req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    const ua = req.headers.get("user-agent");
    after(() =>
      sendCapiEvent({
        pixelId: process.env.NEXT_PUBLIC_PIXEL_ID,
        token: process.env.META_CAPI_TOKEN,
        eventName: "Purchase",
        eventId,
        value: WEBINAR.price,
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
