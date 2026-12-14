import { Wrap } from "./ui";

/** Closing call to action on a dark band, like the reference sites. */
export function Final() {
  return (
    <section className="bg-navy py-16 text-white sm:py-24">
      <Wrap className="text-center">
        <h2 className="mx-auto max-w-3xl font-serif text-[2.2rem] leading-tight sm:text-5xl">
          Brands collab with the creators they see. <em className="text-lime">Let them see you.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">Pick a plan, tell us about your page, and we&apos;ll message you on WhatsApp within 24 hours.</p>
        <a href="#plans" className="mt-8 inline-flex min-h-13 items-center justify-center rounded-pill bg-lime px-8 text-[15px] font-semibold text-navy transition-transform active:scale-[0.98]">
          See the plans
        </a>
        <p className="mx-auto mt-6 max-w-xl text-[13px] text-white/50">Results depend on your followers, your rate and how fast you reply. Nothing here is a guarantee of income.</p>
      </Wrap>
    </section>
  );
}
