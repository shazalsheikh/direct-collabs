import Image from "next/image";
import Link from "next/link";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";
import { SITE } from "@/lib/site.config";
import { RequestFeed } from "@/components/lp/RequestFeed";
import { Creators } from "@/components/lp/Creators";
import { Footer } from "@/components/lp/Footer";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { Wrap } from "@/components/lp/ui";
import { Countdown } from "./Countdown";
import { StickySeat } from "./StickySeat";
import { ViewTracker } from "./ViewTracker";

/**
 * The webinar sales page (homepage). Written for Gen Z creators in Pakistan:
 * short lines, their words, their pain, one action (save a seat, Rs 499).
 * Copy order: pain -> "it's not you" -> what you'll see live -> proof -> host -> price -> FAQ.
 */

const PAY = "/webinar/pay";

function SeatCta({ tone = "lime", className = "" }: { tone?: "lime" | "navy"; className?: string }) {
  return (
    <div className={className}>
      <Link
        href={PAY}
        className={`group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-pill px-8 text-[16px] font-bold transition-[transform,background-color] duration-150 active:scale-[0.98] sm:w-auto ${
          tone === "lime" ? "bg-lime text-navy hover:bg-white" : "bg-navy text-white hover:bg-black"
        }`}
      >
        Save my seat for {rs(WEBINAR.price)}
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
      <p className={`mt-2.5 text-center text-[13px] sm:text-left ${tone === "lime" ? "text-white/60" : "text-muted"}`}>
        <s>{rs(WEBINAR.regularPrice)}</s> · Early-bird price for the first {WEBINAR.earlyBirdSeats} seats
      </p>
    </div>
  );
}

function When({ dark = true }: { dark?: boolean }) {
  const chip = `inline-flex items-center gap-2 rounded-pill px-3.5 py-2 text-[13px] font-semibold ${dark ? "bg-white/8 text-white ring-1 ring-white/12" : "bg-white text-navy ring-1 ring-line"}`;
  return (
    <ul className="flex flex-wrap gap-2">
      <li className={chip}>📅 {WEBINAR.dateLabel}</li>
      <li className={chip}>⏰ {WEBINAR.timeLabel}</li>
      <li className={chip}>🎥 Live on {WEBINAR.platform}</li>
    </ul>
  );
}

const POV = [
  "You DM 20 brands. 19 leave you on seen.",
  "The one that replies wants a reel… for a free lawn suit. Barter. Again.",
  "A creator with half your followers posts a paid collab every week. You're like, how??",
  "Everyone says “grow your followers first”. You've been growing for two years.",
];

const LEARN = [
  ["Why brands skip you", "Spoiler: it's not your followers, and it's not your content."],
  ["The Reverse Pitch", "How brand owners end up in your DMs with a budget, instead of you chasing them."],
  ["Live, on screen", "I open a real Ads Manager and show you real brand requests coming in. No slides, no fake screenshots."],
  ["Where the paying brands are", "Clothing, skincare, cafés, salons, jewellery. Who pays, and how much."],
  ["How to quote so they say yes", "Your rate, your deal. What to say when they ask “what's your charge?”"],
  ["The 3 barter traps", "The mistakes that keep you stuck doing free reels, and how to walk away nicely."],
  ["Live Q&A", "Ask me anything. Even “is this a scam?” I'll answer on camera."],
  ["Your next step", "You leave knowing exactly what to do this week. Not overwhelmed."],
] as const;

const FAQ = [
  ["Is this a scam?", `Fair question, you should ask it. It's a live ${WEBINAR.platform} with my face on camera, and you can ask me anything.${WEBINAR.ticketRefund ? ` And if you show up and feel it wasn't worth ${rs(WEBINAR.price)}, WhatsApp me and I'll send it back.` : ""}`],
  ["Will you give me brand collabs?", "No. We're not an agency and we don't hand out collabs or pay you for content. I'll show you how brand owners find you and contact you directly. You make the deal, and you keep 100%."],
  ["How many followers do I need?", "No magic number. Creators with 5k to 50k followers get paid collabs all the time. Brands care if your content sells, not just your count."],
  [`Is ${rs(WEBINAR.price)} all I pay?`, `Yes. ${rs(WEBINAR.price)} gets you the live session, the Q&A and the bonus. Nothing else to pay.`],
  ["Will you sell something at the end?", `Honestly, yes. If you'd rather we do it all for you, I'll tell you about our service at the end, and your ${rs(WEBINAR.price)} comes off it. Zero pressure. Everything I teach, you can do yourself.`],
  ["Do I have to turn my camera on?", "Nope. Camera off is totally fine. Just show up and listen."],
  ["What if I can't make it live?", "Then don't buy a seat yet. The real value is being in the room and asking your own questions. There's no recording."],
  ["How do I pay?", "JazzCash, Easypaisa or bank transfer. Send the money, upload the screenshot, done. Takes 2 minutes."],
] as const;

export function WebinarLanding() {
  return (
    <div className="lp min-h-screen bg-paper text-navy">
      <ViewTracker />

      {/* Top strip: the date, always first. */}
      <div className="bg-rose px-4 py-2 text-center text-[13px] font-semibold text-white">
        Live on {WEBINAR.platform} · {WEBINAR.dateShort} · {WEBINAR.timeLabel} · <span className="underline underline-offset-4">Only {WEBINAR.earlyBirdSeats} early-bird seats</span>
      </div>

      {/* HERO */}
      <header id="top" className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-rose/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[26rem] w-[26rem] rounded-full bg-lime/15 blur-3xl" aria-hidden="true" />
        <Wrap className="relative grid items-center gap-12 py-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="flex items-center gap-2 text-[15px] font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[12px] font-extrabold text-navy">
                D<span className="text-rose">C</span>
              </span>
              DirectCollabs
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-pill bg-white/8 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-lime ring-1 ring-white/12">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose" aria-hidden="true" />
              Live Zoom for creators
            </p>
            <h1 className="display mt-4 text-[2.7rem] leading-[0.98] sm:text-7xl">
              Stop DMing brands.
              <br />
              <span className="text-lime">Make them DM&nbsp;you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/75">
              A 60-min live {WEBINAR.platform} for Pakistani creators. See, on screen, how creators with 5k to 50k followers get brands asking{" "}
              <em className="font-semibold text-white not-italic">them</em> for paid collabs. No agency. No cut. No barter.
            </p>
            <div className="mt-6">
              <When />
            </div>
            <SeatCta className="mt-6" />
            <div className="mt-8">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Starts in</p>
              <Countdown />
            </div>
          </div>
          <div className="mx-auto w-full max-w-md text-navy">
            <RequestFeed onDark />
          </div>
        </Wrap>
      </header>

      {/* POV: the pain, in her words */}
      <section className="bg-paper py-16 sm:py-24">
        <Wrap className="max-w-3xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">Be honest</p>
          <h2 className="display mt-3 text-[2.3rem] leading-[1.02] sm:text-6xl">POV: you&apos;re a creator in Pakistan.</h2>
          <ul className="mt-8 space-y-3">
            {POV.map((l) => (
              <li key={l} className="rounded-2xl border border-line bg-white px-5 py-4 text-[17px] leading-snug">
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[19px] leading-relaxed">
            Here&apos;s the thing nobody tells you. <strong>It&apos;s not your content.</strong> Brands need content every single day. They just{" "}
            <span className="bg-blush px-1 font-semibold text-rose">don&apos;t know you exist.</span>
          </p>
          <p className="mt-3 text-[19px] leading-relaxed">On {WEBINAR.dateShort}, I&apos;ll show you how to fix that. Live.</p>
          <SeatCta tone="navy" className="mt-8" />
        </Wrap>
      </section>

      {/* WHAT YOU'LL LEARN */}
      <section className="bg-sand py-16 sm:py-24">
        <Wrap>
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">60 minutes. Zero fluff.</p>
          <h2 className="display mt-3 max-w-3xl text-[2.3rem] leading-[1.02] sm:text-6xl">What you&apos;ll get on {WEBINAR.dateShort}</h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-2">
            {LEARN.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="display text-2xl text-rose">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[17px] font-bold">{t}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-navy p-5 text-white sm:flex-row sm:items-center sm:p-6">
            <span className="text-3xl" aria-hidden="true">
              🎁
            </span>
            <p className="text-[16px] leading-relaxed">
              <strong className="text-lime">Bonus for everyone who shows up live:</strong> my creator rate card, so you know exactly what to charge a brand for a reel, a story
              and a post. Yours to keep.
            </p>
          </div>
        </Wrap>
      </section>

      {/* PROOF */}
      <section className="overflow-hidden bg-paper py-16 sm:py-24">
        <Wrap>
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">Receipts</p>
          <h2 className="display mt-3 max-w-3xl text-[2.3rem] leading-[1.02] sm:text-6xl">This is what a brand request looks like.</h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
            Real requests from brand owners: what they sell and their budget, sent straight to the creator. Contact details blurred.
          </p>
        </Wrap>
        <div className="marquee mt-10">
          <ul className="marquee-track flex w-max gap-4 px-4">
            {[0, 1, 2, 3].flatMap((k) =>
              ["/proof/lead-11-nov.jpg", "/proof/lead-12-nov.jpg", "/proof/lead-13-nov.jpg"].map((src, i) => (
                <li key={`${k}-${src}`} aria-hidden={k > 0 ? true : undefined} className="w-[230px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white sm:w-[270px]">
                  <Image
                    src={src}
                    alt={k > 0 ? "" : ["Brand request: jewellery, budget 100k+", "Brand request: clothing, budget 20k to 40k", "Brand request: makeup and skincare, budget 20k to 40k"][i]}
                    width={540}
                    height={820}
                    unoptimized
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </li>
              )),
            )}
          </ul>
        </div>
      </section>
      <Creators />

      {/* WHAT IT TAKES + FOR / NOT FOR */}
      <section className="bg-sand py-16 sm:py-24">
        <Wrap>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-navy p-6 text-white">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-lime">All you need</p>
              <ul className="mt-4 space-y-2 text-[16px]">
                <li>📱 Your phone</li>
                <li>📸 Your Instagram</li>
                <li>⏱️ 60 minutes on a Sunday night</li>
                <li>💸 {rs(WEBINAR.price)}</li>
              </ul>
              <p className="mt-4 text-[15px] text-white/60">That&apos;s the whole list.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">This is for you if</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                <li>✅ You post content and want paid collabs, not barter</li>
                <li>✅ You&apos;re tired of pitching brands who never reply</li>
                <li>✅ You want brands to come to you, on your terms</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-muted">Not for you if</p>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                <li>❌ You want “lakhs overnight” promises</li>
                <li>❌ You buy things and never show up</li>
                <li>❌ You&apos;re not ready to reply to brands fast</li>
              </ul>
            </div>
          </div>
        </Wrap>
      </section>

      {/* HOST */}
      <section className="bg-paper py-16 sm:py-24">
        <Wrap className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.75rem] bg-sand">
            <Image src={SITE.owner.photo} alt={SITE.owner.name} width={506} height={900} className="h-auto w-full" />
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">Your host</p>
            <h2 className="display mt-3 text-[2.3rem] leading-[1.02] sm:text-6xl">Hey, I&apos;m {SITE.owner.name.split(" ")[1]}.</h2>
            <div className="mt-6 space-y-4 text-[18px] leading-relaxed">
              <p>For 3 years, I&apos;ve run digital marketing for brands. Here&apos;s what I learned from the inside:</p>
              <p className="rounded-2xl border-l-4 border-rose bg-blush/60 py-3 pr-4 pl-5 font-semibold">
                Every brand needs content, every day. But they can&apos;t find creators. Most brands don&apos;t even know you exist.
              </p>
              <p>So I flipped it. Instead of creators chasing brands, I put creators in front of brand owners, and the brands reach out first.</p>
              <p>On {WEBINAR.dateShort}, I&apos;ll show you exactly how. Live, with real requests on screen.</p>
            </div>
            <a href={SITE.owner.instagramUrl} target="_blank" rel="noopener" className="mt-6 inline-flex text-[15px] font-semibold text-rose underline underline-offset-4">
              @{SITE.owner.instagram} on Instagram
            </a>
          </div>
        </Wrap>
      </section>

      {/* PRICE */}
      <section id="price" className="scroll-mt-4 bg-navy py-16 text-white sm:py-24">
        <Wrap className="max-w-3xl text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-lime">Your seat</p>
          <h2 className="display mt-3 text-[2.3rem] leading-[1.02] sm:text-6xl">Less than one pizza. Could change how you get every collab.</h2>
          <div className="mx-auto mt-10 max-w-md rounded-[1.75rem] bg-white p-7 text-left text-navy sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Live {WEBINAR.platform} seat</p>
                <p className="mt-1 text-[15px] font-semibold">
                  {WEBINAR.dateShort} · {WEBINAR.timeLabel}
                </p>
              </div>
              <p className="text-right">
                <s className="block text-[15px] text-muted">{rs(WEBINAR.regularPrice)}</s>
                <span className="display whitespace-nowrap text-5xl text-rose">{rs(WEBINAR.price)}</span>
              </p>
            </div>
            <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-[16px]">
              <li>✅ 60-minute live session</li>
              <li>✅ Real brand requests, shown live</li>
              <li>✅ Live Q&amp;A, ask anything</li>
              <li>✅ Bonus: creator rate card</li>
              {WEBINAR.creditTowardService && <li>✅ {rs(WEBINAR.price)} credited if you join DirectCollabs later</li>}
            </ul>
            <Link
              href={PAY}
              className="mt-7 flex min-h-14 w-full items-center justify-center gap-2 rounded-pill bg-navy text-[16px] font-bold text-white transition-[transform,background-color] hover:bg-black active:scale-[0.98]"
            >
              Save my seat for {rs(WEBINAR.price)} →
            </Link>
            <p className="mt-3 text-center text-[13px] text-muted">
              Early-bird price for the first {WEBINAR.earlyBirdSeats} seats. Then {rs(WEBINAR.regularPrice)}.
            </p>
          </div>
          {WEBINAR.ticketRefund && (
            <p className="mx-auto mt-8 max-w-xl text-[16px] leading-relaxed text-white/75">
              🛡️ <strong className="text-white">Zero risk.</strong> Show up. If you feel it wasn&apos;t worth {rs(WEBINAR.price)}, WhatsApp me after the session and get it back. No
              drama.
            </p>
          )}
          <div className="mt-8 flex justify-center">
            <Countdown />
          </div>
        </Wrap>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-16 sm:py-24">
        <Wrap className="max-w-3xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-rose">Questions</p>
          <h2 className="display mt-3 text-[2.3rem] leading-[1.02] sm:text-6xl">The stuff you&apos;re wondering.</h2>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                  {q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sand text-lg transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </section>

      {/* FINAL */}
      <section className="bg-rose py-16 text-white sm:py-20">
        <Wrap className="max-w-3xl text-center">
          <h2 className="display text-[2.3rem] leading-[1.02] sm:text-6xl">Brands collab with the creators they see.</h2>
          <p className="mt-4 text-[19px] text-white/85">Let them see you. {WEBINAR.dateShort}, {WEBINAR.timeLabel}.</p>
          <div className="mt-8 flex justify-center">
            <Link
              href={PAY}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-pill bg-white px-8 text-[16px] font-bold text-navy transition-transform active:scale-[0.98] sm:w-auto"
            >
              Save my seat for {rs(WEBINAR.price)} →
            </Link>
          </div>
        </Wrap>
      </section>

      <Footer />
      <StickySeat />
      <WhatsAppFloat />
    </div>
  );
}
