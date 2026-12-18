import { NextResponse } from "next/server";
import { saveWebinarHold } from "@/lib/webinar";
import { DbUnavailable } from "@/lib/orders";
import { normalizePkPhone, cleanHandle } from "@/lib/format";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * POST /api/webinar/hold  { name, whatsapp, city, instagram, attribution, website }
 * Step 1 of the pay page: saves name + WhatsApp before the buyer leaves to pay, so you can follow up
 * if they never upload. Takes no seat. Returns { ok, already } (already = they've uploaded before).
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "bad body" }, { status: 400 });
  if (str(body.website, 200)) return NextResponse.json({ ok: true, already: false });

  const fields: Record<string, string> = {};
  const name = str(body.name, 80);
  if (name.length < 2) fields.name = "Your name, please.";
  const whatsapp = normalizePkPhone(str(body.whatsapp, 30));
  if (!whatsapp) fields.whatsapp = "WhatsApp number like 03XX XXXXXXX. The Zoom link comes here.";
  // City and Insta are asked on step 1 too; optional here so a page opened before this change still works.
  const city = str(body.city, 60);
  const instagram = cleanHandle(str(body.instagram, 60));
  if (Object.keys(fields).length) return NextResponse.json({ error: "invalid", fields }, { status: 400 });

  const attr = (body.attribution && typeof body.attribution === "object" ? body.attribution : {}) as {
    utm?: Record<string, unknown>;
    fbp?: unknown;
    fbc?: unknown;
    fbclid?: unknown;
  };
  const utm: Record<string, string> = {};
  for (const [k, v] of Object.entries(attr.utm ?? {}).slice(0, 10)) if (typeof v === "string") utm[k.slice(0, 40)] = v.slice(0, 200);
  const short = (v: unknown) => (typeof v === "string" && v ? v.slice(0, 500) : null);

  try {
    const { already } = await saveWebinarHold({ name, whatsapp: whatsapp as string, city, instagram, utm, fbp: short(attr.fbp), fbc: short(attr.fbc), fbclid: short(attr.fbclid) });
    return NextResponse.json({ ok: true, already });
  } catch (err) {
    if (err instanceof DbUnavailable) return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
    console.error(err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
