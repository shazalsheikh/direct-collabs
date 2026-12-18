"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { readAttribution } from "@/lib/attribution";
import { whatsappLink } from "@/lib/site.config";
import { track } from "@/lib/track";
import { BookedCount } from "./SeatsLeft";

/** Step-1 details, remembered on this phone so leaving for the bank app and coming back skips step 1. */
type Who = { name: string; whatsapp: string };
const HOLD_KEY = "dc_hold";
function readHold(): Who | null {
  try {
    const h = JSON.parse(localStorage.getItem(HOLD_KEY) || "null");
    if (h?.webinar === WEBINAR.id && Date.now() - h.at < 7 * 864e5 && h.name && h.whatsapp) return { name: h.name, whatsapp: h.whatsapp };
  } catch {}
  return null;
}
const PHONE_OK = (v: string) => /^(\+?92|0)?3\d{9}$/.test(v.replace(/[\s-]/g, ""));

type Errors = Partial<Record<"name" | "whatsapp" | "city" | "instagram" | "receipt" | "form", string>>;

/** Suggestions while typing the city. Any city can still be typed. */
const CITIES = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Hyderabad", "Sialkot", "Gujranwala", "Bahawalpur", "Sargodha", "Abbottabad", "Sukkur"];

/** Shrinks a phone screenshot to a light JPEG before upload, so slow mobile data never fails the form. */
async function compress(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d")?.drawImage(bmp, 0, 0, c.width, c.height);
    const out = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.82));
    return out && out.size < file.size ? out : file;
  } catch {
    return file;
  }
}

function CopyRow({ label, title, value, display }: { label: string; title: string; value: string; display: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose/15 bg-white p-4 shadow-[0_10px_30px_-22px_rgba(184,50,95,0.5)]">
      <div className="min-w-0">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-rose">{label}</p>
        <p className="tnum mt-1 truncate text-[19px] font-bold tracking-wide">{display}</p>
        <p className="text-[13px] text-muted">{title}</p>
      </div>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {}
        }}
        className={`min-h-11 shrink-0 rounded-pill px-4 text-[14px] font-bold transition-colors ${copied ? "bg-navy text-white" : "bg-rose text-white"}`}
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}

const field =
  "mt-1.5 block min-h-13 w-full rounded-2xl border border-rose/20 bg-white px-4 text-[16px] text-navy placeholder:text-muted/70 focus:border-rose focus:outline-none";

export function PayForm() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [who, setWho] = useState<Who | null>(null);
  const [already, setAlready] = useState(false);
  // Read after hydration (the page is static, so the server can't know what's saved on this phone).
  useEffect(() => {
    const h = readHold();
    if (h) queueMicrotask(() => setWho(h));
  }, []);

  /** Step 1: save name + WhatsApp as a hold, then show the payment steps. Never blocks on a server error. */
  async function hold(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const whatsapp = String(fd.get("whatsapp") ?? "").trim();
    const errs: Errors = {};
    if (name.length < 2) errs.name = "Your name, please.";
    if (!PHONE_OK(whatsapp)) errs.whatsapp = "WhatsApp number like 03XX XXXXXXX. The Zoom link comes here.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    let wasBooked = false;
    try {
      const res = await fetch("/api/webinar/hold", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, whatsapp, website: fd.get("website"), attribution: readAttribution() }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 400 && j.fields) {
        setErrors(j.fields);
        setBusy(false);
        return;
      }
      wasBooked = Boolean(j.already);
    } catch {}
    track("Lead", { once: true, value: WEBINAR.price, contentName: `Webinar ${WEBINAR.id}` });
    try {
      localStorage.setItem(HOLD_KEY, JSON.stringify({ name, whatsapp, webinar: WEBINAR.id, at: Date.now() }));
    } catch {}
    setAlready(wasBooked);
    setWho({ name, whatsapp });
    setBusy(false);
    requestAnimationFrame(() => document.getElementById("pay-steps")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function changeWho() {
    try {
      localStorage.removeItem(HOLD_KEY);
    } catch {}
    setWho(null);
    setAlready(false);
    setErrors({});
  }

  function pick(f: File | null) {
    setFile(f);
    setErrors((e) => ({ ...e, receipt: undefined }));
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f && f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const errs: Errors = {};
    if (who) {
      fd.set("name", who.name);
      fd.set("whatsapp", who.whatsapp);
    }
    if (String(fd.get("name") ?? "").trim().length < 2) errs.name = "Your name, please.";
    if (!PHONE_OK(String(fd.get("whatsapp") ?? ""))) errs.whatsapp = "WhatsApp number like 03XX XXXXXXX. The Zoom link comes here.";
    if (String(fd.get("city") ?? "").trim().length < 2) errs.city = "Your city, please.";
    if (String(fd.get("instagram") ?? "").replace("@", "").trim().length < 2) errs.instagram = "Your Insta username, please.";
    if (!file) errs.receipt = "Upload your payment screenshot.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector("[data-err]")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setBusy(true);
    const eventId = crypto.randomUUID();
    fd.set("event_id", eventId);
    fd.set("attribution", JSON.stringify(readAttribution()));
    const blob = await compress(file as File);
    fd.set("receipt", blob, blob === file ? (file as File).name : "receipt.jpg");
    try {
      const res = await fetch("/api/webinar", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors({ ...(j.fields ?? {}), form: j.fields ? undefined : "Something went wrong. Try again, or WhatsApp us your screenshot." });
        setBusy(false);
        // The screenshot check failed: take them back up to the upload box.
        requestAnimationFrame(() => document.querySelector("[data-err]")?.scrollIntoView({ behavior: "smooth", block: "center" }));
        return;
      }
      try {
        localStorage.removeItem(HOLD_KEY);
      } catch {}
      router.push(`/webinar/thank-you?r=${encodeURIComponent(j.ref)}&e=${encodeURIComponent(eventId)}`);
    } catch {
      setErrors({ form: "No internet? Check your connection and tap again." });
      setBusy(false);
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p data-err className="mt-1.5 text-[14px] font-semibold text-rose">
        {errors[k]}
      </p>
    ) : null;

  if (!who)
    return (
      <form onSubmit={hold} noValidate className="rounded-[1.5rem] border-2 border-rose/25 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)] sm:p-6">
        <p className="font-asap text-[22px] leading-tight font-bold">Where do we send your Zoom link?</p>
        <p className="mt-1 text-[14px] text-muted">Takes 10 seconds. Next you&apos;ll see where to send {rs(WEBINAR.price)}.</p>
        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="text-[15px] font-semibold">Your name</span>
            <input name="name" autoComplete="name" placeholder="Ayesha Khan" className={field} />
            {err("name")}
          </label>
          <label className="block">
            <span className="text-[15px] font-semibold">WhatsApp number</span>
            <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="03XX XXXXXXX" className={field} />
            <span className="mt-1 block text-[13px] text-muted">The Zoom link and reminders come here.</span>
            {err("whatsapp")}
          </label>
          {/* Honeypot: hidden from people, bots fill it. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button
            type="submit"
            disabled={busy}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-[50px] bg-rose font-sans text-[16px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(184,50,95,0.65)] transition-[transform,opacity] hover:bg-[#9c2650] active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Saving…" : "Hold my seat →"}
          </button>
        </div>
      </form>
    );

  return (
    <div id="pay-steps" className="scroll-mt-4 space-y-8">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-blush/40 px-4 py-3 text-[14px]">
        <p className="min-w-0 truncate">
          ✅ Seat held for <strong>{who.name}</strong> · {who.whatsapp}
        </p>
        <button type="button" onClick={changeWho} className="min-h-9 shrink-0 text-[13px] font-semibold text-rose underline underline-offset-2">
          Change
        </button>
      </div>
      {already && (
        <p className="rounded-2xl bg-blush px-4 py-3 text-[14px] font-medium">
          You&apos;ve already sent us a screenshot with this number. Check WhatsApp for your confirmation, or upload again below if you paid again.
        </p>
      )}
      {/* Step 1 */}
      <section>
        <p className="flex items-center gap-3 font-asap text-[22px] leading-tight font-bold">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose font-poppins text-[15px] text-white">1</span>
          Send {rs(WEBINAR.price)} to any account
        </p>
        <div className="mt-4 space-y-3">
          {WEBINAR_PAY.map((a) => (
            <CopyRow key={a.number} label={a.method} title={a.title} value={a.number} display={a.display} />
          ))}
        </div>
        {/* For first-time senders: the exact taps, in the apps they already have */}
        <details className="group mt-3 rounded-2xl bg-blush/40 px-4 py-3">
          <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between text-[15px] font-semibold">
            Never sent money like this? Tap here
            <span className="text-rose transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[14px] leading-[21px] text-navy/80">
            <li>Tap <strong>Copy</strong> next to the number above.</li>
            <li>
              Open <strong>JazzCash</strong> or <strong>Easypaisa</strong>. Tap <strong>Send Money</strong>, then <strong>Mobile Account</strong>.
            </li>
            <li>Paste the number. Type <strong>{WEBINAR.price}</strong>. Send.</li>
            <li>Take a <strong>screenshot</strong> of the &ldquo;successful&rdquo; screen.</li>
          </ol>
          <p className="mt-2 text-[13px] text-muted">Using a bank app? Send to the Allied Bank account above instead.</p>
        </details>
        <p className="mt-3 text-[14px] text-muted">Take a screenshot of the payment. You&apos;ll upload it below.</p>
      </section>

      {/* Step 2 */}
      <form onSubmit={submit} noValidate>
        <p className="flex items-center gap-3 font-asap text-[22px] leading-tight font-bold">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose font-poppins text-[15px] text-white">2</span>
          Upload it and lock your seat
        </p>

        <div className="mt-4 space-y-4 rounded-[1.5rem] border-2 border-rose/25 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)] sm:p-6">
          <p className="text-[13px] leading-snug text-muted">We confirm your seat after matching your screenshot.</p>
          <label className="block">
            <span className="text-[15px] font-semibold">Payment screenshot</span>
            <input ref={fileRef} type="file" name="_file" accept="image/*,application/pdf" className="sr-only" onChange={(e) => pick(e.target.files?.[0] ?? null)} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className={`mt-1.5 flex min-h-28 w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-4 py-4 text-[15px] font-semibold ${
                file ? "border-rose bg-white" : "border-rose/50 bg-blush/30 text-rose"
              }`}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Your payment screenshot" className="h-24 w-auto rounded-lg object-contain" />
              ) : file ? (
                <span>📄 {file.name}</span>
              ) : (
                <span>📸 Tap to upload screenshot</span>
              )}
              {file && <span className="text-[14px] text-muted">Change</span>}
            </button>
            {err("receipt")}
            {errors.receipt?.includes("WhatsApp") && whatsappLink("Hi, here is my payment screenshot for the class.") && (
              <a
                href={whatsappLink("Hi, here is my payment screenshot for the class.")}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-block text-[14px] font-bold text-rose underline underline-offset-2"
              >
                Send it on WhatsApp →
              </a>
            )}
          </label>

          {(errors.name || errors.whatsapp) && (
            <p data-err className="rounded-xl bg-blush px-4 py-3 text-[14px] font-semibold text-rose">
              {errors.name ?? errors.whatsapp} Tap Change at the top.
            </p>
          )}
          <label className="block">
            <span className="text-[15px] font-semibold">Your city</span>
            <input name="city" list="pk-cities" autoComplete="address-level2" placeholder="Lahore" className={field} />
            <datalist id="pk-cities">
              {CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            {err("city")}
          </label>
          <label className="block">
            <span className="text-[15px] font-semibold">Your Insta username</span>
            <input name="instagram" autoCapitalize="none" autoCorrect="off" placeholder="ayesha.creates" className={field} />
            {err("instagram")}
          </label>
          {/* Honeypot: hidden from people, bots fill it. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {errors.form && (
            <p data-err className="rounded-xl bg-blush px-4 py-3 text-[14px] font-semibold text-rose">
              {errors.form}
            </p>
          )}
          <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-center text-[13px] font-medium text-navy/75">
            <BookedCount />
            {WEBINAR.ticketRefund && <span>🛡️ Money back if it&apos;s not worth it</span>}
          </p>
          <button
            type="submit"
            disabled={busy}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-[50px] bg-rose font-sans text-[16px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(184,50,95,0.65)] transition-[transform,opacity] hover:bg-[#9c2650] active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Checking your payment…" : "Lock my seat →"}
          </button>
        </div>
      </form>
    </div>
  );
}
