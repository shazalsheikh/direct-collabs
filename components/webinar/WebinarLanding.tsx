import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { SITE } from "@/lib/site.config";
import { ViewTracker } from "./ViewTracker";
import { SeatsLeft } from "./SeatsLeft";
import { StickyCta } from "./StickyCta";
import { asap, poppins } from "./fonts";
import { BONUS, COVER, REQUESTS } from "./content";

/**
 * The webinar sales page (homepage). Creative idea: "the inbox".
 * A creator's DMs today (seen, seen, barter) vs the DMs this class is about (brands asking, with a budget).
 *
 * Belief order (cold traffic from Instagram ads):
 *   hero: the dream + real requests in an inbox  ->  pain: "your DMs right now"
 *   -> 3 lies (follower myth, keep DMing, barter first)  ->  mechanism: the Reverse Pitch
 *   -> proof  ->  offer + bonus + guarantee  ->  who I am  ->  fit  ->  FAQ  ->  two choices.
 * One action everywhere (Book my seat), repeated, plus a sticky bar once the hero button is gone.
 *
 * Simple English on purpose: short words, one idea per line, big type. Mobile first (375px).
 * Type: Asap 800 for headlines, Poppins 500 for body, Inter 800 for buttons.
 */

const PAY = "/webinar/pay";
const FADE = "bg-[radial-gradient(75%_55%_at_50%_0%,#fbd9e4_0%,#fff6f8_45%,#ffffff_80%)]";
const card = "rounded-2xl border border-rose/15 bg-white shadow-[0_10px_30px_-22px_rgba(184,50,95,0.5)]";

/* ---------- small building blocks ---------- */

function Book({ withPrice = false, strike = true }: { withPrice?: boolean; strike?: boolean }) {
  return (
    <div className="mt-9 flex flex-col items-center">
      <Link
        href={PAY}
        data-cta
        className="inline-flex min-h-[58px] w-full max-w-[335px] items-center justify-center rounded-[50px] bg-rose px-6 font-sans text-[17px] font-extrabold text-white uppercase shadow-[0_14px_34px_-12px_rgba(184,50,95,0.65)] transition-[transform,background-color] hover:bg-[#9c2650] active:scale-[0.98]"
      >
        {withPrice ? `Book my seat – ${rs(WEBINAR.price)}` : "Book my seat →"}
      </Link>
      <SeatsLeft className="mt-3 text-[13px] text-muted" strike={strike} />
    </div>
  );
}

/** Headline with one part in pink. */
function H2({ children, pink, after }: { children?: ReactNode; pink: string; after?: ReactNode }) {
  return (
    <h2 className="font-asap text-[32px] leading-[38px] font-extrabold tracking-[-0.3px] sm:text-[48px] sm:leading-[56px]">
      {children} <span className="text-rose">{pink}</span>
      {after}
    </h2>
  );
}

function Section({ children, tint = false, id }: { children: ReactNode; tint?: boolean; id?: string }) {
  return (
    <section id={id} className={`${tint ? "bg-blush/40" : FADE} py-16 sm:py-20`}>
      <div className="mx-auto max-w-[585px] px-5 text-center">{children}</div>
    </section>
  );
}

function Lines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <div className={`space-y-3 text-[18px] leading-[27px] font-medium text-navy/80 ${className}`}>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}

function Tick({ no = false }: { no?: boolean }) {
  return (
    <span
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-bold ${no ? "bg-navy/10 text-navy/50" : "bg-rose text-white"}`}
      aria-hidden="true"
    >
      {no ? "✕" : "✓"}
    </span>
  );
}

/* ---------- hero: the inbox she wants ---------- */

function Inbox() {
  const avatar = ["from-[#f7b267] to-[#e0607e]", "from-[#7f7fd5] to-[#86a8e7]", "from-[#e0607e] to-[#b8325f]"];
  return (
    <div className="mx-auto mt-10 max-w-[360px] text-left">
      <div className="rounded-[28px] border border-rose/15 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(184,50,95,0.55)]">
        <div className="flex items-center justify-between px-1 pb-3">
          <p className="text-[15px] font-bold">Message requests</p>
          <span className="rounded-full bg-rose px-2.5 py-0.5 text-[12px] font-bold text-white">{REQUESTS.length} new</span>
        </div>
        <ul className="space-y-2">
          {REQUESTS.map((r, i) => (
            <li
              key={r.brand}
              className="flex animate-dm-in items-center gap-3 rounded-2xl bg-[#fff6f8] p-3"
              style={{ animationDelay: `${400 + i * 700}ms` }}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[17px] font-bold text-white ${avatar[i]}`}>
                {r.brand[0]}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[15px] font-bold">{r.brand}</span>
                <span className="block text-[13px] text-navy/70">Wants a paid collab</span>
                <span className="block text-[13px] font-bold text-rose">Budget {r.budget}</span>
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose" aria-label="unread" />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-center text-[12px] text-muted">Real brand requests from November. Contact details hidden.</p>
    </div>
  );
}

/* ---------- pain: the inbox she has ---------- */

function Seen() {
  return <p className="mt-1 pr-1 text-right text-[11px] text-muted">Seen</p>;
}

function YourDms() {
  const me = "ml-auto max-w-[80%] rounded-[20px] rounded-br-md bg-navy px-4 py-2.5 text-[15px] leading-snug text-white";
  return (
    <div className="mx-auto mt-8 max-w-[360px] rounded-[28px] border border-navy/10 bg-white p-4 text-left shadow-[0_24px_50px_-30px_rgba(23,21,28,0.45)]">
      <p className="border-b border-navy/10 px-1 pb-3 text-[15px] font-bold">Your DMs</p>
      <div className="mt-4 space-y-3">
        <div>
          <p className={me}>Hi! Love your brand 😍 Can we collab?</p>
          <Seen />
        </div>
        <div>
          <p className={me}>Sharing my media kit 📎</p>
          <Seen />
        </div>
        <div>
          <p className={me}>Hi, just following up 🙏</p>
          <Seen />
        </div>
        <p className="max-w-[80%] rounded-[20px] rounded-bl-md bg-[#efedf1] px-4 py-2.5 text-[15px] leading-snug">
          Hi dear, we can send you a free product. Can you post a reel? 🎁
        </p>
      </div>
    </div>
  );
}

const LIES: [string, string][] = [
  ["You need 100k followers first.", "Brands pay for content that sells. Creators with 5k to 50k followers get paid collabs all the time."],
  ["Keep DMing brands. One will reply.", "Brand owners pick the creators they see. Not the ones who beg in their DMs."],
  ["Do barter first. Paid will come later.", "Barter teaches brands you work for free. Most never start paying."],
];

const STEPS: [string, string][] = [
  ["Brands see you", "Your page gets in front of brand owners who need content right now."],
  ["Brands DM you", "They message you first, with their product and their budget."],
  ["You set the price", "You quote your rate. You say yes or no. You keep 100%."],
];

const FAQ: [string, string][] = [
  [
    "Is this a scam?",
    `Fair question. It's live, my face is on camera, and you can ask me anything.${WEBINAR.ticketRefund ? ` If you show up and feel it wasn't worth ${rs(WEBINAR.price)}, WhatsApp me and I'll send it back.` : ""}`,
  ],
  ["Will you give me brand collabs?", "No. We're not an agency. I'll show you how brand owners find you and message you directly. You make the deal and keep 100%."],
  ["How many followers do I need?", "No magic number. Creators with 5k to 50k followers get paid collabs all the time. Brands care if your content sells."],
  ["Will you sell something at the end?", `Yes, honestly. If you want us to do it for you, I'll tell you about our service at the end, and your ${rs(WEBINAR.price)} comes off it. Zero pressure.`],
  ["Do I have to turn my camera on?", "No. Camera off is fine. Just show up and listen."],
  ["What if I can't come live?", "Then don't book yet. There's no recording. The value is being there and asking your own question."],
  ["How do I pay?", "JazzCash, Easypaisa or bank transfer. Send the money, upload the screenshot, done. Takes 2 minutes."],
];

/* ---------- page ---------- */

export function WebinarLanding() {
  const day = WEBINAR.dateLabel.replace("Sunday, ", "");
  return (
    <div className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white font-poppins text-navy`}>
      <ViewTracker />

      {/* 1. HERO: who it's for, the dream, when, one button, then the inbox she wants */}
      <header className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-14 sm:pb-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <div className="flex items-center justify-between border-b border-rose/15 py-4">
            <p className="flex items-center gap-2 text-[15px] font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-[12px] font-bold text-white">
                D<span className="text-[#ff7aa8]">C</span>
              </span>
              DirectCollabs
            </p>
            <p className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-[12px] font-bold tracking-[1px] uppercase">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5383b] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e5383b]" />
              </span>
              Live · {WEBINAR.dateShort}
            </p>
          </div>

          <p className="mt-8 text-[13px] font-bold tracking-[1.5px] text-rose uppercase">Live class for Pakistani creators</p>
          <h1 className="mx-auto mt-3 max-w-[640px] font-asap text-[42px] leading-[44px] font-extrabold tracking-[-0.5px] uppercase sm:text-[72px] sm:leading-[74px]">
            Stop begging brands. <span className="text-rose">Make them DM you.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[480px] text-[18px] leading-[27px] font-medium text-navy/80">
            In 60 minutes, I&apos;ll show you how to get brand owners to message you first. With a budget. Not barter.
          </p>

          <ul className="mx-auto mt-6 flex max-w-[480px] flex-wrap justify-center gap-2 text-[13px] font-bold tracking-[0.5px] uppercase">
            {[`📅 ${WEBINAR.dateShort}`, `⏰ ${WEBINAR.timeLabel}`, `🔴 ${WEBINAR.platform}`, `⏱ ${WEBINAR.minutes} min`].map((c) => (
              <li key={c} className="rounded-full border border-rose/20 bg-white px-3 py-1.5 [word-spacing:3px]">
                {c}
              </li>
            ))}
          </ul>

          <Book withPrice />
          {WEBINAR.ticketRefund && <p className="mt-1.5 text-[13px] font-semibold text-navy/70">🛡️ Not worth it? Full money back.</p>}

          <Inbox />
        </div>
      </header>

      {/* 2. PAIN: the inbox she has */}
      <Section>
        <H2 pink="look like this?">Be honest. Do your DMs</H2>
        <YourDms />
        <Lines
          className="mt-8"
          lines={["You message 20 brands.", "Most leave you on seen.", "The one who replies wants it free."]}
        />
        <p className="mt-6 font-asap text-[24px] leading-[30px] font-extrabold">
          You&apos;re not doing it wrong. <span className="text-rose">You&apos;re doing it backwards.</span>
        </p>
      </Section>

      {/* 3. BELIEF SHIFT: three lies */}
      <Section tint>
        <H2 pink="working for free">3 lies that keep you</H2>
        <div className="mt-8 space-y-4 text-left">
          {LIES.map(([lie, truth], i) => (
            <div key={lie} className={`p-5 ${card}`}>
              <p className="text-[12px] font-bold tracking-[1.5px] text-muted uppercase">Lie #{i + 1}</p>
              <p className="mt-1 text-[19px] leading-[26px] font-bold text-navy/50 line-through decoration-rose decoration-2">{lie}</p>
              <p className="mt-3 text-[12px] font-bold tracking-[1.5px] text-rose uppercase">The truth</p>
              <p className="mt-1 text-[17px] leading-[25px] font-medium">{truth}</p>
            </div>
          ))}
        </div>
        <Book />
      </Section>

      {/* 4. MECHANISM: the Reverse Pitch */}
      <Section>
        <p className="text-[13px] font-bold tracking-[1.5px] text-rose uppercase">The method</p>
        <H2 pink="Reverse Pitch">Flip it. The</H2>
        <p className="mt-4 text-[18px] leading-[27px] font-medium text-navy/80">You stop chasing brands. Brands start chasing you.</p>
        <ol className="relative mx-auto mt-9 max-w-[440px] space-y-6 text-left before:absolute before:top-3 before:bottom-3 before:left-[23px] before:w-0.5 before:bg-rose/25">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative flex gap-4">
              <span className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose font-asap text-[20px] font-extrabold text-white shadow-[0_8px_20px_-8px_rgba(184,50,95,0.7)]">
                {i + 1}
              </span>
              <span className="pt-1">
                <span className="block font-asap text-[22px] leading-[28px] font-extrabold">{t}</span>
                <span className="mt-1 block text-[16px] leading-[24px] text-navy/75">{d}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-9 font-asap text-[22px] leading-[29px] font-extrabold">
          On {day}, I&apos;ll show you exactly how. <span className="text-rose">Live, on screen.</span>
        </p>
        <Book />
      </Section>

      {/* 5. PROOF */}
      <Section tint>
        <H2 pink="looks like">This is what it</H2>
        <p className="mt-4 text-[17px] leading-[25px] font-medium text-navy/75">Real requests that reached a creator once brands could see her. Contact details blurred.</p>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {REQUESTS.map((r) => (
            <figure key={r.src} className={`w-[72%] shrink-0 snap-center overflow-hidden sm:w-auto ${card}`}>
              <Image src={r.src} alt={`Brand request: ${r.brand}, budget ${r.budget}`} width={540} height={820} unoptimized loading="lazy" className="h-auto w-full" />
              <figcaption className="px-3 py-2.5 text-left text-[13px] leading-tight">
                <span className="block font-bold">{r.brand}</span>
                <span className="font-semibold text-rose">Budget {r.budget}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-[12px] font-bold tracking-[1.5px] text-muted uppercase">Creators we work with</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            ["Laraib Masood", "laraib_masood", "/creators/laraib.jpg", "106K"],
            ["Huda Khan", "by.hudakhan", "/creators/huda.jpg", "83.8K"],
            ["Fatima", "by.fatimakhaan", "/creators/fatima.jpg", "44.9K"],
          ].map(([n, h, p, f]) => (
            <a key={h} href={`https://instagram.com/${h}`} target="_blank" rel="noopener" className={`flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 ${card}`}>
              <Image src={p} alt={n} width={64} height={64} className="h-9 w-9 rounded-full object-cover" />
              <span className="text-left text-[13px] leading-tight">
                <span className="block font-semibold">{n}</span>
                <span className="text-muted">{f} followers</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* 6. OFFER: what you get, bonus, price, guarantee, all in one card */}
      <Section>
        <H2 pink={rs(WEBINAR.price)}>Everything you get for</H2>
        <div className="mt-8 overflow-hidden rounded-[28px] border-2 border-rose/30 bg-white text-left shadow-[0_30px_60px_-34px_rgba(184,50,95,0.6)]">
          <ul className="space-y-3.5 p-5 sm:p-7">
            {COVER.map((c) => (
              <li key={c} className="flex gap-3 text-[16px] leading-[23px] font-medium">
                <Tick />
                {c}
              </li>
            ))}
          </ul>
          <div className="mx-5 mb-5 rounded-2xl bg-blush/60 p-4 sm:mx-7">
            <p className="text-[12px] font-bold tracking-[1.5px] text-rose uppercase">🎁 Free bonus</p>
            <p className="mt-1 text-[16px] leading-[23px] font-semibold">{BONUS}</p>
          </div>
          <div className="border-t border-rose/15 bg-[#fff6f8] px-5 py-6 text-center sm:px-7">
            <p className="font-asap text-[44px] leading-none font-extrabold">
              {rs(WEBINAR.price)} <s className="text-[24px] font-bold text-muted">{rs(WEBINAR.regularPrice)}</s>
            </p>
            <p className="mt-2 text-[15px] font-semibold text-navy/70">Less than one pizza.</p>
            <Book strike={false} />
          </div>
        </div>
        {WEBINAR.ticketRefund && (
          <div className="mt-6 flex items-start gap-4 rounded-2xl border-2 border-dashed border-rose/40 bg-white p-5 text-left">
            <span className="text-[34px] leading-none" aria-hidden="true">
              🛡️
            </span>
            <p className="text-[16px] leading-[24px] font-medium">
              <strong className="block font-asap text-[20px]">Money-back promise</strong>
              Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp me after the class. You get every rupee back. No questions.
            </p>
          </div>
        )}
      </Section>

      {/* 7. WHO I AM */}
      <Section tint>
        <H2 pink="teaching this?">Who&apos;s</H2>
        <div className="mx-auto mt-8 w-52 overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_50px_-24px_rgba(184,50,95,0.55)] sm:w-60">
          <Image src={SITE.owner.photo} alt={SITE.owner.name} width={506} height={900} className="h-auto w-full" />
        </div>
        <p className="mt-6 font-asap text-[28px] leading-[34px] font-extrabold">Hey, I&apos;m {SITE.owner.name}.</p>
        <Lines
          className="mt-4"
          lines={[
            "For 3 years, I've done marketing for brands.",
            "Every day I saw it. Brands need creators. But they can't find them.",
            "So I built DirectCollabs. Creators get seen by brand owners, and the brands message first.",
            `On ${day}, I'll show you how it works. Live.`,
          ]}
        />
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            ["3+ yrs", "marketing brands"],
            ["0%", "cut on your deals"],
            ["Live", "requests on screen"],
          ].map(([a, b]) => (
            <div key={a} className={`px-2 py-4 ${card}`}>
              <p className="font-asap text-[26px] font-extrabold text-rose sm:text-[32px]">{a}</p>
              <p className="mt-1 text-[12px] leading-tight text-muted">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. FIT */}
      <Section>
        <div className="grid gap-4 text-left sm:grid-cols-2">
          <div className={`p-5 ${card}`}>
            <p className="font-asap text-[22px] font-extrabold">
              This is <span className="text-rose">for you</span> if
            </p>
            <ul className="mt-4 space-y-3 text-[16px] leading-[23px] font-medium">
              {["You post content and want paid collabs, not barter", "You're tired of brands leaving you on seen", "You want brands to come to you"].map((x) => (
                <li key={x} className="flex gap-3">
                  <Tick />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-dashed border-navy/15 p-5">
            <p className="font-asap text-[22px] font-extrabold">
              This is <span className="text-navy/50">not</span> for you if
            </p>
            <ul className="mt-4 space-y-3 text-[16px] leading-[23px] font-medium text-navy/70">
              {["You want “lakhs overnight”", "You book things and never show up", "You won't reply to brands fast"].map((x) => (
                <li key={x} className="flex gap-3">
                  <Tick no />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Book />
      </Section>

      {/* 9. FAQ */}
      <Section tint>
        <H2 pink="asked">Questions you</H2>
        <div className="mt-8 space-y-3 text-left">
          {FAQ.map(([q, a]) => (
            <details key={q} className={`group px-5 py-4 ${card}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] leading-[24px] font-semibold">
                {q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-rose text-lg text-white transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-2 text-[16px] leading-[26px] text-navy/75">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 10. CLOSE: two choices */}
      <Section>
        <H2 pink="2 choices.">You have</H2>
        <div className="mt-8 space-y-3 text-left">
          <div className="rounded-2xl border border-dashed border-navy/15 p-5 text-navy/60">
            <p className="text-[12px] font-bold tracking-[1.5px] uppercase">Choice 1</p>
            <p className="mt-1 text-[17px] leading-[25px] font-medium">Close this page. Keep DMing brands. Keep getting &ldquo;seen&rdquo; and free products.</p>
          </div>
          <div className="rounded-2xl border-2 border-rose bg-white p-5 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.6)]">
            <p className="text-[12px] font-bold tracking-[1.5px] text-rose uppercase">Choice 2</p>
            <p className="mt-1 text-[17px] leading-[25px] font-semibold">
              Give me 60 minutes on {WEBINAR.dateShort}. Learn how to make brands DM <em>you</em>. With a budget.
            </p>
          </div>
        </div>
        <Book withPrice />
      </Section>

      <footer className="bg-navy px-5 pt-10 pb-32 text-center text-white">
        <p className="text-[18px] font-bold tracking-[-0.5px] uppercase">Questions? WhatsApp us</p>
        <p className="mt-1 font-sans text-[14px] font-bold tracking-[1px]">{WEBINAR_PAY[0].display}</p>
        <p className="mt-5 space-x-3 text-[14px]">
          <Link href="/privacy" className="hover:text-[#ff7aa8]">
            Privacy Policy
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/terms" className="hover:text-[#ff7aa8]">
            Terms
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/refund-policy" className="hover:text-[#ff7aa8]">
            Refund Policy
          </Link>
        </p>
        <p className="mt-4 text-[12px] text-white/60">
          © 2026 {SITE.name}, {SITE.legal.city}
        </p>
      </footer>

      <StickyCta />
    </div>
  );
}
