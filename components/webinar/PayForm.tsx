"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { WEBINAR, WEBINAR_PAY, WEBINAR_FOLLOWERS } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { readAttribution } from "@/lib/attribution";

type Errors = Partial<Record<"name" | "whatsapp" | "instagram" | "followers" | "receipt" | "form", string>>;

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
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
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
        className={`min-h-11 shrink-0 rounded-pill px-4 text-[14px] font-bold transition-colors ${copied ? "bg-lime text-navy" : "bg-navy text-white"}`}
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}

const field =
  "mt-1.5 block min-h-13 w-full rounded-2xl border border-line bg-white px-4 text-[16px] text-navy placeholder:text-muted/70 focus:border-navy focus:outline-none";

export function PayForm() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [followers, setFollowers] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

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
    if (String(fd.get("name") ?? "").trim().length < 2) errs.name = "Your name, please.";
    if (!/^(\+?92|0)?3\d{9}$/.test(String(fd.get("whatsapp") ?? "").replace(/[\s-]/g, ""))) errs.whatsapp = "WhatsApp number like 03XX XXXXXXX. The Zoom link comes here.";
    if (String(fd.get("instagram") ?? "").replace("@", "").trim().length < 2) errs.instagram = "Your Instagram handle.";
    if (!followers) errs.followers = "Tap one.";
    if (!file) errs.receipt = "Upload your payment screenshot.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector("[data-err]")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setBusy(true);
    const eventId = crypto.randomUUID();
    fd.set("followers", followers);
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
        return;
      }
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

  return (
    <div className="space-y-8">
      {/* Step 1 */}
      <section>
        <p className="flex items-center gap-3 text-[18px] font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-[14px] text-white">1</span>
          Send {rs(WEBINAR.price)} to any account
        </p>
        <div className="mt-4 space-y-3">
          {WEBINAR_PAY.map((a) => (
            <CopyRow key={a.number} label={a.method} title={a.title} value={a.number} display={a.display} />
          ))}
        </div>
        <p className="mt-3 text-[14px] text-muted">Take a screenshot of the payment. You&apos;ll upload it below.</p>
      </section>

      {/* Step 2 */}
      <form onSubmit={submit} noValidate>
        <p className="flex items-center gap-3 text-[18px] font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-[14px] text-white">2</span>
          Upload it and lock your seat
        </p>

        <div className="mt-4 space-y-4 rounded-[1.5rem] border border-line bg-sand/60 p-4 sm:p-6">
          <label className="block">
            <span className="text-[15px] font-semibold">Payment screenshot</span>
            <input ref={fileRef} type="file" name="_file" accept="image/*,application/pdf" className="sr-only" onChange={(e) => pick(e.target.files?.[0] ?? null)} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className={`mt-1.5 flex min-h-28 w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-4 py-4 text-[15px] font-semibold ${
                file ? "border-navy bg-white" : "border-rose/50 bg-white text-rose"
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
          </label>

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
          <label className="block">
            <span className="text-[15px] font-semibold">Instagram handle</span>
            <input name="instagram" autoCapitalize="none" autoCorrect="off" placeholder="@yourhandle" className={field} />
            {err("instagram")}
          </label>
          <fieldset>
            <legend className="text-[15px] font-semibold">Your followers</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {WEBINAR_FOLLOWERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFollowers(f);
                    setErrors((e) => ({ ...e, followers: undefined }));
                  }}
                  aria-pressed={followers === f}
                  className={`min-h-11 rounded-pill border px-4 text-[14px] font-semibold ${followers === f ? "border-navy bg-navy text-white" : "border-line bg-white text-navy"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            {err("followers")}
          </fieldset>
          <label className="block">
            <span className="text-[15px] font-semibold">
              Transaction ID <span className="font-normal text-muted">(optional)</span>
            </span>
            <input name="txn" placeholder="From your JazzCash / bank receipt" className={field} />
          </label>
          {/* Honeypot: hidden from people, bots fill it. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {errors.form && (
            <p data-err className="rounded-xl bg-blush px-4 py-3 text-[14px] font-semibold text-rose">
              {errors.form}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-pill bg-rose text-[17px] font-bold text-white transition-[transform,opacity] active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Locking your seat…" : `Lock my seat →`}
          </button>
          <p className="text-center text-[13px] text-muted">Only upload your real payment screenshot. We check every one.</p>
        </div>
      </form>
    </div>
  );
}
