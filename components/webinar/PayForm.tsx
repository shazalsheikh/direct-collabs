"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { readAttribution } from "@/lib/attribution";
import { whatsappLink } from "@/lib/site.config";
import { track } from "@/lib/track";
import { saveHold, usePayStep, type Who } from "./PayStep";

type Errors = Partial<
  Record<"name" | "whatsapp" | "instagram" | "receipt" | "form", string>
>;

const PHONE_OK = (v: string) =>
  /^(\+?92|0)?3\d{9}$/.test(v.replace(/[\s-]/g, ""));
const DETAIL_KEYS = ["name", "whatsapp", "instagram"] as const;

/** Same rules as the server. */
function checkDetails(w: Who): Errors {
  const e: Errors = {};
  if (w.name.length < 2) e.name = "Your name, please.";
  if (!PHONE_OK(w.whatsapp))
    e.whatsapp = "WhatsApp number like 03XX XXXXXXX. The Zoom link comes here.";
  if (w.instagram.replace("@", "").length < 2)
    e.instagram = "Your Insta username, please.";
  return e;
}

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
    const out = await new Promise<Blob | null>((r) =>
      c.toBlob(r, "image/jpeg", 0.82),
    );
    return out && out.size < file.size ? out : file;
  } catch {
    return file;
  }
}

function CopyRow({
  label,
  title,
  value,
  display,
}: {
  label: string;
  title: string;
  value: string;
  display: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose/15 bg-white p-4 shadow-[0_10px_30px_-22px_rgba(184,50,95,0.5)]">
      <div className="min-w-0">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-rose">
          {label}
        </p>
        <p className="tnum mt-1 truncate text-[19px] font-bold tracking-wide">
          {display}
        </p>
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

const cta =
  "flex min-h-14 w-full items-center justify-center gap-2 rounded-[50px] bg-rose font-sans text-[16px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(184,50,95,0.65)] transition-[transform,opacity] hover:bg-[#9c2650] active:scale-[0.98] disabled:opacity-60";

/** "Hold my seat" once the seat is held: navy instead of rose, still tappable to save changed details. */
const held = cta
  .replace("bg-rose", "bg-navy")
  .replace("hover:bg-[#9c2650]", "hover:bg-navy/90");

/**
 * The pay page form, one scrolling page:
 * 1. Your details (name, WhatsApp, Insta) -> "Hold my seat" saves a hold so you can follow up if they never pay.
 * 2. The payment section then appears below and the page scrolls to it: send money + upload the screenshot.
 * The details stay visible above (and can be fixed and saved again).
 */
export function PayForm() {
  const router = useRouter();
  const { who, step, go } = usePayStep();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [already, setAlready] = useState(false);

  // When the payment section appears (after "Hold my seat", or on coming back with saved details), scroll to it.
  useEffect(() => {
    if (step === 2)
      requestAnimationFrame(() =>
        document
          .getElementById("pay-now")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
  }, [step, who]);

  /** Step 1: save the details as a hold, then show the payment step. A server hiccup never blocks them. */
  async function hold(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const w = Object.fromEntries(
      DETAIL_KEYS.map((k) => [k, String(fd.get(k) ?? "").trim()]),
    ) as Who;
    const errs = checkDetails(w);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() =>
        document
          .querySelector("[data-err]")
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
      return;
    }
    setBusy(true);
    let wasBooked = false;
    try {
      const res = await fetch("/api/webinar/hold", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...w,
          website: fd.get("website"),
          attribution: readAttribution(),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 400 && j.fields) {
        setErrors(j.fields);
        setBusy(false);
        return;
      }
      wasBooked = Boolean(j.already);
    } catch {}
    track("Lead", {
      once: true,
      value: WEBINAR.price,
      contentName: `Webinar ${WEBINAR.id}`,
    });
    saveHold(w);
    setAlready(wasBooked);
    setBusy(false);
    go(2, w);
  }

  function pick(f: File | null) {
    setFile(f);
    setErrors((e) => ({ ...e, receipt: undefined }));
    if (preview) URL.revokeObjectURL(preview);
    setPreview(
      f && f.type.startsWith("image/") ? URL.createObjectURL(f) : null,
    );
  }

  /** Step 2: upload. Details come from step 1; if the server rejects one, send them back to fix it. */
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !who) return;
    if (!file) {
      setErrors({ receipt: "Upload your payment screenshot." });
      return;
    }
    const fd = new FormData(e.currentTarget);
    for (const k of DETAIL_KEYS) fd.set(k, who[k]);
    setBusy(true);
    const eventId = crypto.randomUUID();
    fd.set("event_id", eventId);
    fd.set("attribution", JSON.stringify(readAttribution()));
    const blob = await compress(file);
    fd.set("receipt", blob, blob === file ? file.name : "receipt.jpg");
    try {
      const res = await fetch("/api/webinar", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fields = (j.fields ?? {}) as Errors;
        setBusy(false);
        if (DETAIL_KEYS.some((k) => fields[k])) {
          // A detail is wrong: take them up to the details box to fix it.
          setErrors(fields);
          requestAnimationFrame(() =>
            document
              .querySelector("[data-err]")
              ?.scrollIntoView({ behavior: "smooth", block: "center" }),
          );
          return;
        }
        setErrors({
          ...fields,
          form: j.fields
            ? undefined
            : "Something went wrong. Try again, or WhatsApp us your screenshot.",
        });
        // The screenshot check failed: take them back up to the upload box.
        requestAnimationFrame(() =>
          document
            .querySelector("[data-err]")
            ?.scrollIntoView({ behavior: "smooth", block: "center" }),
        );
        return;
      }
      saveHold(null);
      router.push(
        `/webinar/thank-you?r=${encodeURIComponent(j.ref)}&e=${encodeURIComponent(eventId)}`,
      );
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

  return (
    <div className="space-y-8">
      <form
        key={who ? "saved" : "new"}
        onSubmit={hold}
        noValidate
        className="rounded-[1.5rem] border-2 border-rose/25 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)] sm:p-6"
      >
        <p className="font-asap text-[22px] leading-tight font-bold">
          Your details
        </p>
        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="text-[15px] font-semibold">Your name</span>
            <input
              name="name"
              defaultValue={who?.name}
              autoComplete="name"
              placeholder="Ayesha Khan"
              className={field}
            />
            {err("name")}
          </label>
          <label className="block">
            <span className="text-[15px] font-semibold">WhatsApp number</span>
            <input
              name="whatsapp"
              defaultValue={who?.whatsapp}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="03XX XXXXXXX"
              className={field}
            />
            <span className="mt-1 block text-[13px] text-muted">
              The Zoom link and reminders come here.
            </span>
            {err("whatsapp")}
          </label>
          <label className="block">
            <span className="text-[15px] font-semibold">
              Your Insta username
            </span>
            <input
              name="instagram"
              defaultValue={who?.instagram}
              autoCapitalize="none"
              autoCorrect="off"
              placeholder="ayesha.creates"
              className={field}
            />
            {err("instagram")}
          </label>
          {/* Honeypot: hidden from people, bots fill it. */}
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <button
            type="submit"
            disabled={busy}
            className={step === 2 ? held : cta}
          >
            {busy && step === 1
              ? "Saving…"
              : step === 2
                ? "✓ Seat held"
                : "Hold my seat →"}
          </button>
        </div>
      </form>

      {step === 2 && (
        <div id="pay-now" className="scroll-mt-4 space-y-8">
          {already && (
            <p className="rounded-2xl bg-blush px-4 py-3 text-[14px] font-medium">
              You&apos;ve already sent us a screenshot with this number. Check
              WhatsApp for your confirmation, or upload again below if you paid
              again.
            </p>
          )}
          <section>
            <p className="flex items-center gap-3 font-asap text-[22px] leading-tight font-bold">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose font-poppins text-[15px] text-white">
                1
              </span>
              Send {rs(WEBINAR.price)} to any account
            </p>
            <div className="mt-4 space-y-3">
              {WEBINAR_PAY.map((a) => (
                <CopyRow
                  key={a.number}
                  label={a.method}
                  title={a.title}
                  value={a.number}
                  display={a.display}
                />
              ))}
            </div>
            <p className="mt-3 text-[14px] text-muted">
              Take a screenshot of the payment. You&apos;ll upload it below.
            </p>
          </section>

          <form onSubmit={submit} noValidate>
            <p className="flex items-center gap-3 font-asap text-[22px] leading-tight font-bold">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose font-poppins text-[15px] text-white">
                2
              </span>
              Upload it and lock your seat
            </p>

            <div className="mt-4 space-y-4 rounded-[1.5rem] border-2 border-rose/25 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)] sm:p-6">
              <p className="text-[13px] leading-snug text-muted">
                We confirm your seat after matching your screenshot.
              </p>
              <label className="block">
                <span className="text-[15px] font-semibold">
                  Payment screenshot
                </span>
                <input
                  ref={fileRef}
                  type="file"
                  name="_file"
                  accept="image/*,application/pdf"
                  className="sr-only"
                  onChange={(e) => pick(e.target.files?.[0] ?? null)}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className={`mt-1.5 flex min-h-28 w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-4 py-4 text-[15px] font-semibold ${
                    file
                      ? "border-rose bg-white"
                      : "border-rose/50 bg-blush/30 text-rose"
                  }`}
                >
                  {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={preview}
                      alt="Your payment screenshot"
                      className="h-24 w-auto rounded-lg object-contain"
                    />
                  ) : file ? (
                    <span>📄 {file.name}</span>
                  ) : (
                    <span>📸 Tap to upload screenshot</span>
                  )}
                  {file && (
                    <span className="text-[14px] text-muted">Change</span>
                  )}
                </button>
                {err("receipt")}
                {errors.receipt?.includes("WhatsApp") &&
                  whatsappLink(
                    "Hi, here is my payment screenshot for the class.",
                  ) && (
                    <a
                      href={whatsappLink(
                        "Hi, here is my payment screenshot for the class.",
                      )}
                      target="_blank"
                      rel="noopener"
                      className="mt-1 inline-block text-[14px] font-bold text-rose underline underline-offset-2"
                    >
                      Send it on WhatsApp →
                    </a>
                  )}
              </label>
              {/* Honeypot: hidden from people, bots fill it. */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {errors.form && (
                <p
                  data-err
                  className="rounded-xl bg-blush px-4 py-3 text-[14px] font-semibold text-rose"
                >
                  {errors.form}
                </p>
              )}
              <p className="space-y-0.5 text-center text-[13px] font-medium text-navy/75">
                <span className="block">
                  🔥 Limited seats. Creators are booking now.
                </span>
                {WEBINAR.ticketRefund && (
                  <span className="block">
                    🛡️ Money back if it&apos;s not worth it
                  </span>
                )}
              </p>
              {/* Two lines: the action, then what happens next (step 3 of 3). */}
              <button
                type="submit"
                disabled={busy}
                className={`${cta} flex-col gap-0 py-2.5`}
              >
                {busy ? (
                  "Checking your payment…"
                ) : (
                  <>
                    <span>I&apos;ve paid. Lock my seat →</span>
                    <span className="text-[12px] font-semibold tracking-[0.5px] text-white/80">
                      &amp; join the WhatsApp group
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
