import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { SITE } from "@/lib/site.config";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { ViewTracker } from "./ViewTracker";

/**
 * The webinar sales page (homepage). One centred column, one action, repeated:
 * headline -> date box -> Register -> short sections, each ending in Register.
 * Same simple structure as the best-selling Pakistani webinar pages; our words, our offer.
 */

const PAY = "/webinar/pay";

function Register() {
  return (
    <div className="mt-10 flex flex-col items-center">
      <Link
        href={PAY}
        className="inline-flex min-h-16 w-full max-w-md items-center justify-center rounded-2xl bg-lime px-6 text-[17px] font-extrabold uppercase tracking-wide text-navy shadow-[0_12px_40px_-12px_rgba(200,255,46,0.6)] transition-[transform,background-color] hover:bg-white active:scale-[0.98]"
      >
        Register now – {rs(WEBINAR.price)}
      </Link>
      <p className="mt-3 text-[13px] text-white/55">
        <s>{rs(WEBINAR.regularPrice)}</s> · Early-bird price for the first {WEBINAR.earlyBirdSeats} seats
      </p>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-lime text-navy">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  );
}

function DateBox() {
  const items = [
    { d: "M7 3v3M17 3v3M3.5 9h17M5 5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 5z", t: WEBINAR.dateLabel },
    { d: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", t: WEBINAR.timeLabel },
    { d: "M15 10l5-3v10l-5-3M4 6h11v12H4z", t: `Live online on ${WEBINAR.platform}` },
  ];
  return (
    <div className="mx-auto mt-10 grid max-w-2xl gap-6 rounded-3xl border-2 border-lime/70 px-6 py-8 sm:grid-cols-3 sm:gap-4">
      {items.map((i) => (
        <div key={i.t} className="flex flex-col items-center gap-3 text-center">
          <Icon d={i.d} />
          <p className="text-[15px] font-bold uppercase tracking-[0.08em] text-white">{i.t}</p>
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <h2 className="display text-[2rem] leading-[1.08] text-white sm:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <div className="mt-7 space-y-4 text-[18px] leading-relaxed text-white/80">
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}

const COVER = [
  "Why brands skip you (and why it's not your followers)",
  "The Reverse Pitch: how brand owners end up in your DMs",
  "Live demo: real brand requests coming in, on screen",
  "Which brands pay creators, and how much",
  "How to quote your rate so brands say yes",
  "The 3 barter traps that keep you working for free",
  "How creators with 5k to 50k followers get paid collabs",
  "Live Q&A. Ask me anything, even “is this a scam?”",
  "Bonus: my creator rate card, yours to keep",
  "Your exact next step, so you leave knowing what to do this week",
];

const FAQ: [string, string][] = [
  ["Is this a scam?", `Fair question. It's a live ${WEBINAR.platform} with my face on camera, and you can ask me anything.${WEBINAR.ticketRefund ? ` If you show up and feel it wasn't worth ${rs(WEBINAR.price)}, WhatsApp me and I'll send it back.` : ""}`],
  ["Will you give me brand collabs?", "No. We're not an agency, and we don't hand out collabs or pay you for content. I'll show you how brand owners find you and contact you directly. You make the deal and keep 100%."],
  ["How many followers do I need?", "No magic number. Creators with 5k to 50k followers get paid collabs all the time. Brands care if your content sells."],
  [`Is ${rs(WEBINAR.price)} all I pay?`, `Yes. ${rs(WEBINAR.price)} gets you the live session, the Q&A and the bonus. Nothing hidden.`],
  ["Will you sell something at the end?", `Yes, honestly. If you'd rather we do it for you, I'll tell you about our service at the end, and your ${rs(WEBINAR.price)} comes off it. Zero pressure.`],
  ["Do I have to turn my camera on?", "No. Camera off is fine. Just show up and listen."],
  ["What if I can't make it live?", "Then don't register yet. The value is being there and asking your own questions. There's no recording."],
  ["How do I pay?", "JazzCash, Easypaisa or bank transfer. Send the money, upload the screenshot, done. Takes 2 minutes."],
];

export function WebinarLanding() {
  return (
    <div className="lp lp-dark min-h-screen bg-navy text-white">
      <ViewTracker />

      {/* HERO */}
      <header id="top" className="relative overflow-hidden pb-16 sm:pb-20">
        <div className="pointer-events-none absolute -top-56 left-1/2 h-[30rem] w-[40rem] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <p className="flex items-center justify-center gap-2 border-b border-white/8 py-5 text-[16px] font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[13px] font-extrabold text-navy">
              D<span className="text-rose">C</span>
            </span>
            DirectCollabs
          </p>
          <p className="mt-10 inline-flex rounded-xl border-2 border-lime/70 px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
            Live webinar for creators
          </p>
          <h1 className="display mt-7 text-[2.5rem] leading-[1.02] uppercase sm:text-6xl">
            How to get brands to <span className="text-lime">DM you</span> for paid collabs
          </h1>
          <DateBox />
          <Register />
        </div>
      </header>

      <Section title={<>Here&apos;s what&apos;s happening</>}>
        <Lines
          lines={[
            "Brands in Pakistan need content every single day.",
            "Clothing, skincare, cafés, salons, jewellery. They all need creators.",
            "But they can't find you. Most brands don't even know you exist.",
            "So you DM them. They leave you on seen, or offer barter.",
            "In this session, I'll show you how to flip it, so brands come to you.",
          ]}
        />
        <Register />
      </Section>

      <Section title="Why you're not getting paid collabs">
        <Lines
          lines={["It's not your content.", "It's not your follower count either.", "Brands only collab with the creators they see.", "If they never see you, they never pick you."]}
        />
        <p className="mt-6 text-[20px] font-bold text-lime">That&apos;s what this webinar fixes.</p>
        <Register />
        <DateBox />
      </Section>

      <Section title="What this actually requires">
        <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left text-[18px]">
          {["Your phone", "Your Instagram account", "60 minutes on a Sunday night", rs(WEBINAR.price)].map((x) => (
            <li key={x} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
              <span className="text-lime" aria-hidden="true">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-7 text-[20px] font-bold">That&apos;s the whole list. Nothing hidden.</p>
        <p className="mt-2 text-[17px] text-white/70">If you post content on Instagram, you can follow everything in this session.</p>
        <Register />
      </Section>

      <Section title={<>What I&apos;ll cover on {WEBINAR.dateLabel.replace("Sunday, ", "")}</>}>
        <ol className="mt-8 space-y-3 text-left">
          {COVER.map((c, i) => (
            <li key={c} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="display shrink-0 text-2xl text-lime">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[17px] leading-snug">{c}</span>
            </li>
          ))}
        </ol>
        <Register />
        <DateBox />
      </Section>

      <Section title="About me">
        <div className="mx-auto mt-8 w-56 overflow-hidden rounded-3xl border-2 border-lime/70 sm:w-64">
          <Image src={SITE.owner.photo} alt={SITE.owner.name} width={506} height={900} className="h-auto w-full" />
        </div>
        <p className="mt-6 text-[22px] font-bold">Hey, I&apos;m {SITE.owner.name}.</p>
        <Lines
          lines={[
            "For 3 years, I've done digital marketing for brands.",
            "Every day I saw the same thing. Brands need content every day. They want creators. But they can't find them.",
            "Most brands don't even know you exist.",
            "So I built DirectCollabs. I put creators in front of brand owners, and the brands reach out first.",
            `On ${WEBINAR.dateShort}, I'll show you exactly how it works. Live.`,
          ]}
        />
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            ["3+ yrs", "marketing brands"],
            ["0%", "cut on your deals"],
            ["Live", "real requests on screen"],
          ].map(([a, b]) => (
            <div key={a} className="rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-4">
              <p className="display text-2xl text-lime sm:text-3xl">{a}</p>
              <p className="mt-1 text-[13px] text-white/60">{b}</p>
            </div>
          ))}
        </div>
        <Register />
      </Section>

      <Section title="This is for you if">
        <ul className="mx-auto mt-7 max-w-md space-y-3 text-left text-[17px]">
          {["You post content and want paid collabs, not barter", "You're tired of pitching brands who never reply", "You want brands to come to you, on your terms"].map((x) => (
            <li key={x} className="flex gap-3">
              <span className="text-lime" aria-hidden="true">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
        <h3 className="display mt-12 text-[1.75rem] text-white sm:text-4xl">This isn&apos;t for you if</h3>
        <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-[17px] text-white/80">
          {["You want “lakhs overnight” promises", "You register for things and never show up", "You're not ready to reply to brands fast"].map((x) => (
            <li key={x} className="flex gap-3">
              <span className="text-rose" aria-hidden="true">
                ✕
              </span>
              {x}
            </li>
          ))}
        </ul>
        <Register />
      </Section>

      <Section title="Real brand requests">
        <p className="mt-5 text-[17px] text-white/70">This is what lands in a creator&apos;s inbox when brands can see her. Contact details blurred.</p>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {[
            ["/proof/lead-11-nov.jpg", "Jewellery brand, budget 100k+"],
            ["/proof/lead-12-nov.jpg", "Clothing brand, budget 20k to 40k"],
            ["/proof/lead-13-nov.jpg", "Makeup and skincare brand, budget 20k to 40k"],
          ].map(([src, alt]) => (
            <div key={src} className="w-[70%] shrink-0 snap-center overflow-hidden rounded-2xl bg-white sm:w-auto">
              <Image src={src} alt={`Brand request: ${alt}`} width={540} height={820} unoptimized loading="lazy" className="h-auto w-full" />
            </div>
          ))}
        </div>
        <p className="mt-10 text-[13px] font-bold uppercase tracking-[0.18em] text-white/50">Creators we work with</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            ["Laraib Masood", "laraib_masood", "/creators/laraib.jpg", "106K"],
            ["Huda Khan", "by.hudakhan", "/creators/huda.jpg", "83.8K"],
            ["Fatima", "by.fatimakhaan", "/creators/fatima.jpg", "44.9K"],
          ].map(([n, h, p, f]) => (
            <a key={h} href={`https://instagram.com/${h}`} target="_blank" rel="noopener" className="flex items-center gap-2.5 rounded-full bg-white/5 py-1.5 pr-4 pl-1.5 ring-1 ring-white/10">
              <Image src={p} alt={n} width={64} height={64} className="h-9 w-9 rounded-full object-cover" />
              <span className="text-left text-[13px] leading-tight">
                <span className="block font-semibold">{n}</span>
                <span className="text-white/55">{f} followers</span>
              </span>
            </a>
          ))}
        </div>
        <Register />
      </Section>

      <Section title="Frequently asked questions">
        <div className="mt-8 space-y-3 text-left">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                {q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-lg text-navy transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[16px] leading-relaxed text-white/70">{a}</p>
            </details>
          ))}
        </div>
        {WEBINAR.ticketRefund && (
          <p className="mt-8 rounded-2xl border-2 border-dashed border-lime/60 px-5 py-4 text-[16px] leading-relaxed">
            🛡️ <strong>Zero risk.</strong> Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp me after the session and get it back.
          </p>
        )}
        <Register />
        <DateBox />
      </Section>

      <footer className="border-t border-white/8 px-5 pt-10 pb-28 text-center text-[13px] text-white/50">
        <p className="font-bold uppercase tracking-[0.16em] text-white/70">Customer service</p>
        <p className="mt-1">{WEBINAR_PAY[0].display} | WhatsApp only</p>
        <p className="mt-5 space-x-3">
          <Link href="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
          <span>|</span>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
          <span>|</span>
          <Link href="/refund-policy" className="hover:text-white">
            Refund Policy
          </Link>
        </p>
        <p className="mt-4">
          © 2026 {SITE.name}, {SITE.legal.city}
        </p>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}
