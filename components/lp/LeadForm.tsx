"use client";

import { useState } from "react";
import { FOLLOWER_RANGES, RATE_RANGES, PAID_STATUS, type ApplyErrors } from "@/lib/apply.config";
import { whatsappLink } from "@/lib/site.config";
import { normalizePkPhone, cleanHandle } from "@/lib/format";
import { readAttribution } from "@/lib/attribution";
import { track } from "@/lib/track";
import { SERVICE_PLANS, type PlanKey } from "@/lib/plans.config";

const inputCls =
  "w-full min-h-12 rounded-xl border border-line bg-white px-4 text-base text-navy placeholder:text-muted/70 focus:border-navy focus:outline-none";

/**
 * The lead form on the light page. Posts to /api/apply with the chosen plan; the lead appears in /admin.
 * Validation mirrors the server so errors show before the round trip. Fires the Pixel "Lead" event on success.
 */
export function LeadForm({ plan }: { plan: PlanKey }) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [followers, setFollowers] = useState("");
  const [rate, setRate] = useState("");
  const [paid, setPaid] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<ApplyErrors>({});
  const [topError, setTopError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  function validate(): ApplyErrors {
    const e: ApplyErrors = {};
    if (name.trim().length < 2) e.name = "Your name, at least 2 letters.";
    if (!normalizePkPhone(whatsapp)) e.whatsapp = "Pakistani number like 03XX XXXXXXX.";
    if (cleanHandle(instagram).length < 2) e.instagram = "Your Instagram handle.";
    if (!followers) e.followers = "Pick your follower range.";
    if (!paid) e.paid_status = "Pick one.";
    if (!rate) e.rate = "Pick what you charge for one reel.";
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setTopError(null);
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.scrollIntoView({ block: "center" });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), whatsapp, instagram: cleanHandle(instagram), followers, rate, paid_status: paid, note: "", plan, website, attribution: readAttribution() }),
      });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: ApplyErrors };
      if (res.ok && j.ok) {
        track("Lead", { once: true });
        setDone(true);
        return;
      }
      if (j.fields) setErrors(j.fields);
      setTopError(j.fields ? "Please check the fields marked below." : "Could not send. Try again, or message us on WhatsApp.");
    } catch {
      setTopError("Network dropped. Try again, or message us on WhatsApp.");
    } finally {
      setBusy(false);
    }
  }

  const handle = cleanHandle(instagram);
  const wa = whatsappLink(`Hi, I just applied on DirectCollabs for the "${SERVICE_PLANS[plan].name}" plan.${handle ? ` My Instagram is @${handle}.` : ""}`);

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-sand p-6 text-center" role="status">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-olive">Got it</p>
        <p className="mt-2 font-serif text-3xl text-navy">Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}.</p>
        <p className="mt-3 text-muted">We&apos;ll look at your page and message you on WhatsApp within 24 hours.</p>
        {wa && (
          <a href={wa} className="mt-6 flex min-h-13 w-full items-center justify-center rounded-pill bg-navy text-[15px] font-semibold text-white">
            Message us on WhatsApp now
          </a>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="f-name" label="Your name" error={errors.name}>
          <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </Field>
        <Field id="f-whatsapp" label="WhatsApp number" error={errors.whatsapp}>
          <input className={inputCls} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="03XX XXXXXXX" />
        </Field>
        <Field id="f-instagram" label="Instagram handle" error={errors.instagram} className="sm:col-span-2">
          <input className={inputCls} value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="@yourhandle" autoCapitalize="none" autoCorrect="off" />
        </Field>
      </div>

      <Pills id="f-followers" label="How many followers do you have?" options={FOLLOWER_RANGES} value={followers} onChange={setFollowers} error={errors.followers} />
      <Pills id="f-paid_status" label="Do brands pay you for collabs today?" options={PAID_STATUS} value={paid} onChange={setPaid} error={errors.paid_status} />
      <Pills id="f-rate" label="What do you charge a brand for one reel?" options={RATE_RANGES} value={rate} onChange={setRate} error={errors.rate} />

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {topError && (
        <div role="alert" className="mt-5 rounded-xl border border-coral/40 bg-white p-4 text-sm">
          <p className="text-coral">{topError}</p>
          {wa && (
            <a href={wa} className="mt-2 inline-flex font-semibold text-navy underline underline-offset-4">
              Message us on WhatsApp
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={busy} className="mt-6 flex min-h-13 w-full items-center justify-center rounded-pill bg-navy text-[15px] font-semibold text-white disabled:opacity-60">
        {busy ? "Sending…" : "Send. We reply on WhatsApp within 24 hours"}
      </button>
      <p className="mt-3 text-center text-[13px] text-muted">No payment here. We only use your details to contact you about this.</p>
    </form>
  );
}

function Field({ id, label, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label id={id} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold text-navy">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-coral">{error}</span>}
    </label>
  );
}

function Pills({ id, label, options, value, onChange, error }: { id: string; label: string; options: readonly string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset id={id} className="mt-5">
      <legend className="mb-2 text-sm font-semibold text-navy">{label}</legend>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o)}
              className={`min-h-11 rounded-pill border px-4 text-sm transition-colors ${on ? "border-navy bg-navy font-semibold text-white" : "border-line bg-white text-navy hover:border-navy/50"}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-sm text-coral">{error}</p>}
    </fieldset>
  );
}
