import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { WEBINAR, WEBINAR_PAY } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { SITE } from "@/lib/site.config";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { ViewTracker } from "./ViewTracker";
import { asap, poppins } from "./fonts";

/**
 * The webinar sales page (homepage). One centred 585px column, one action, repeated:
 * headline -> date box -> Register -> short sections, each ending in Register.
 *
 * Type scale (mobile / desktop), matched to the best-selling Pakistani webinar pages:
 *   hero      Asap 800 uppercase 30/45 -> 60/78
 *   section   Asap 700 30/39 -> 50/65, one word in pink
 *   sub       Asap 700 27 -> 35
 *   body      Poppins 500 17/25.5 -> 18/27
 *   labels    Poppins 600-700 15-16 uppercase, wide tracking
 *   button    Inter 800 16 uppercase, 50px radius, 335px wide
 * Light page with a soft pink fade at the top of each section.
 */

const PAY = "/webinar/pay";
const FADE = "bg-[radial-gradient(75%_55%_at_50%_0%,#fbd9e4_0%,#fff6f8_45%,#ffffff_80%)]";

function Register() {
  return (
    <div className="mt-10 flex flex-col items-center">
      <Link
        href={PAY}
        className="inline-flex w-full max-w-[335px] items-center justify-center rounded-[50px] bg-rose px-6 py-4 font-sans text-[16px] leading-[22px] font-extrabold uppercase text-white shadow-[0_14px_34px_-12px_rgba(184,50,95,0.65)] transition-[transform,background-color] hover:bg-[#9c2650] active:scale-[0.98]"
      >
        Register now – {rs(WEBINAR.price)}
      </Link>
      <p className="mt-3 text-[13px] text-muted">
        <s>{rs(WEBINAR.regularPrice)}</s> · Early-bird price for the first {WEBINAR.earlyBirdSeats} seats
      </p>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-rose text-white shadow-[0_8px_20px_-8px_rgba(184,50,95,0.6)]">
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
    <div className="mx-auto mt-10 grid max-w-[585px] gap-6 rounded-3xl border-2 border-rose/30 bg-white px-6 py-8 shadow-[0_20px_50px_-30px_rgba(184,50,95,0.45)] sm:grid-cols-3 sm:gap-4">
      {items.map((i) => (
        <div key={i.t} className="flex flex-col items-center gap-3 text-center">
          <Icon d={i.d} />
          <p className="text-[15px] leading-[18px] font-bold tracking-[1.7px] uppercase sm:text-[16px]">{i.t}</p>
        </div>
      ))}
    </div>
  );
}

/** Section heading with one word (or phrase) in pink, the way the reference pages do it. */
function H2({ children, pink }: { children?: ReactNode; pink: string }) {
  return (
    <h2 className="font-asap text-[30px] leading-[39px] font-bold tracking-[1.5px] sm:text-[50px] sm:leading-[65px]">
      {children} <span className="text-rose">{pink}</span>
    </h2>
  );
}

function Section({ children }: { children: ReactNode }) {
  return (
    <section className={`${FADE} py-16 sm:py-20`}>
      <div className="mx-auto max-w-[585px] px-5 text-center">{children}</div>
    </section>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <div className="mt-7 space-y-4 text-[17px] leading-[25.5px] font-medium text-navy/80 sm:text-[18px] sm:leading-[27px]">
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}

const card = "rounded-2xl border border-rose/15 bg-white shadow-[0_10px_30px_-22px_rgba(184,50,95,0.5)]";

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
    <div className={`lp ${asap.variable} ${poppins.variable} min-h-screen bg-white font-poppins text-navy`}>
      <ViewTracker />

      {/* HERO */}
      <header id="top" className="bg-[radial-gradient(110%_70%_at_50%_0%,#f7c3d4_0%,#fde8ef_42%,#ffffff_78%)] pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="flex items-center justify-center gap-2 border-b border-rose/15 py-5 text-[16px] font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-[13px] font-bold text-white">
              D<span className="text-[#ff7aa8]">C</span>
            </span>
            DirectCollabs
          </p>
          <p className="mt-10 inline-flex rounded-xl border-2 border-rose/40 bg-white/70 px-5 py-2.5 text-[15px] leading-[19.5px] font-semibold tracking-[1.2px] uppercase">
            Live webinar for creators
          </p>
          <h1 className="mx-auto mt-7 max-w-[680px] font-asap text-[30px] leading-[45px] font-extrabold tracking-[-0.1px] uppercase sm:text-[60px] sm:leading-[78px]">
            How to get brands to <span className="text-rose">DM you</span> for paid collabs
          </h1>
          <DateBox />
          <Register />
        </div>
      </header>

      <Section>
        <H2 pink="happening">Here&apos;s what&apos;s</H2>
        <Lines
          lines={[
            "Brands in Pakistan need content every single day.",
            "Clothing, skincare, cafés, salons, jewellery. They all need creators.",
            "But they can't find you. Most brands don't even know you exist.",
            "So you DM them. They leave you on seen, or offer barter.",
          ]}
        />
        <p className="mt-6 text-[22px] leading-[28px] font-bold">In this session, I&apos;ll show you how to flip it, so brands come to you.</p>
        <Register />
      </Section>

      <Section>
        <H2 pink="paid collabs">Why you&apos;re not getting</H2>
        <Lines lines={["It's not your content.", "It's not your follower count either.", "Brands only collab with the creators they see.", "If they never see you, they never pick you."]} />
        <p className="mt-6 font-asap text-[22px] leading-[30.8px] font-bold text-rose">That&apos;s what this webinar fixes.</p>
        <Register />
        <DateBox />
      </Section>

      <Section>
        <H2 pink="requires">What this actually</H2>
        <p className="mt-8 text-[13px] font-semibold tracking-[1.2px] text-rose uppercase">You need</p>
        <ul className="mx-auto mt-3 max-w-sm space-y-3 text-left text-[17px] font-medium sm:text-[18px]">
          {["Your phone", "Your Instagram (even with 5k followers)", "Zoom (we send you the link)"].map((x) => (
            <li key={x} className={`flex items-center gap-3 px-4 py-3 ${card}`}>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose text-[13px] text-white" aria-hidden="true">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-9 text-[13px] font-semibold tracking-[1.2px] text-muted uppercase">You don&apos;t need</p>
        <ul className="mx-auto mt-3 max-w-sm space-y-3 text-left text-[17px] font-medium sm:text-[18px]">
          {["100k followers", "A manager or an agency", "To DM brands every day", "Any tech skills"].map((x) => (
            <li key={x} className="flex items-center gap-3 rounded-2xl border border-dashed border-navy/15 px-4 py-3 text-navy/60">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy/10 text-[12px] text-navy/60" aria-hidden="true">
                ✕
              </span>
              <span className="line-through decoration-navy/30">{x}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-asap text-[22px] leading-[30.8px] font-bold">That&apos;s the whole list. Nothing hidden.</p>
        <Register />
      </Section>

      <Section>
        <H2 pink={WEBINAR.dateLabel.replace("Sunday, ", "")}>What I&apos;ll cover on</H2>
        <ol className="mt-8 space-y-3 text-left">
          {COVER.map((c, i) => (
            <li key={c} className={`flex items-center gap-4 p-4 ${card}`}>
              <span className="shrink-0 font-asap text-[26px] font-extrabold text-rose">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[16px] leading-[24px] font-medium sm:text-[17px]">{c}</span>
            </li>
          ))}
        </ol>
        <Register />
        <DateBox />
      </Section>

      <Section>
        <H2 pink="me">About</H2>
        <div className="mx-auto mt-8 w-56 overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_50px_-24px_rgba(184,50,95,0.55)] sm:w-64">
          <Image src={SITE.owner.photo} alt={SITE.owner.name} width={506} height={900} className="h-auto w-full" />
        </div>
        <p className="mt-6 font-asap text-[27px] leading-[37.8px] font-bold sm:text-[35px] sm:leading-[42px]">Hey, I&apos;m {SITE.owner.name}.</p>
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
            <div key={a} className={`px-2 py-4 ${card}`}>
              <p className="font-asap text-[26px] font-extrabold text-rose sm:text-[32px]">{a}</p>
              <p className="mt-1 text-[13px] text-muted">{b}</p>
            </div>
          ))}
        </div>
        <Register />
      </Section>

      <Section>
        <h3 className="font-asap text-[27px] leading-[37.8px] font-bold tracking-[1px] sm:text-[35px] sm:leading-[42px]">
          This is <span className="text-rose">for you</span> if
        </h3>
        <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-[17px] font-medium">
          {["You post content and want paid collabs, not barter", "You're tired of pitching brands who never reply", "You want brands to come to you, on your terms"].map((x) => (
            <li key={x} className="flex gap-3">
              <span className="text-rose" aria-hidden="true">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
        <h3 className="mt-12 font-asap text-[27px] leading-[37.8px] font-bold tracking-[1px] sm:text-[35px] sm:leading-[42px]">
          This <span className="text-rose">isn&apos;t</span> for you if
        </h3>
        <ul className="mx-auto mt-6 max-w-md space-y-3 text-left text-[17px] font-medium text-navy/80">
          {["You want “lakhs overnight” promises", "You register for things and never show up", "You're not ready to reply to brands fast"].map((x) => (
            <li key={x} className="flex gap-3">
              <span className="text-muted" aria-hidden="true">
                ✕
              </span>
              {x}
            </li>
          ))}
        </ul>
        <Register />
      </Section>

      <Section>
        <H2 pink="requests">Real brand</H2>
        <p className="mt-5 text-[17px] leading-[25.5px] font-medium text-navy/70">This is what lands in a creator&apos;s inbox when brands can see her. Contact details blurred.</p>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {[
            ["/proof/lead-11-nov.jpg", "Jewellery brand, budget 100k+"],
            ["/proof/lead-12-nov.jpg", "Clothing brand, budget 20k to 40k"],
            ["/proof/lead-13-nov.jpg", "Makeup and skincare brand, budget 20k to 40k"],
          ].map(([src, alt]) => (
            <div key={src} className={`w-[70%] shrink-0 snap-center overflow-hidden sm:w-auto ${card}`}>
              <Image src={src} alt={`Brand request: ${alt}`} width={540} height={820} unoptimized loading="lazy" className="h-auto w-full" />
            </div>
          ))}
        </div>
        <p className="mt-10 text-[13px] font-semibold tracking-[1.2px] text-muted uppercase">Creators we work with</p>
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
        <Register />
      </Section>

      <Section>
        <H2 pink="questions">Frequently asked</H2>
        <div className="mt-8 space-y-3 text-left">
          {FAQ.map(([q, a]) => (
            <details key={q} className={`group px-5 py-4 ${card}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] leading-[27px] font-semibold">
                {q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-rose text-lg text-white transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-2 text-[16px] leading-[28.8px] text-navy/70">{a}</p>
            </details>
          ))}
        </div>
        {WEBINAR.ticketRefund && (
          <p className="mt-8 rounded-2xl border-2 border-dashed border-rose/40 bg-white px-5 py-4 text-[16px] leading-relaxed font-medium">
            🛡️ <strong>Zero risk.</strong> Show up. If it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp me after the session and get it back.
          </p>
        )}
        <Register />
        <DateBox />
      </Section>

      <footer className="bg-navy px-5 pt-10 pb-28 text-center text-white">
        <p className="text-[20px] leading-[30px] font-bold tracking-[-1px] uppercase sm:text-[25px]">Customer service</p>
        <p className="mt-1 font-sans text-[14px] leading-[20px] font-bold tracking-[1px] uppercase">{WEBINAR_PAY[0].display} | WhatsApp only</p>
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
      <WhatsAppFloat />
    </div>
  );
}
