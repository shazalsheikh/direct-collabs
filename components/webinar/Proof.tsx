import Image from "next/image";
import { REQUESTS } from "./content";

/** Proof shared by the landing page and the pay page: real brand requests, then the creators we work with. */

const card = "rounded-2xl border border-rose/15 bg-white shadow-[0_10px_30px_-22px_rgba(184,50,95,0.5)]";

const CREATORS = [
  ["Laraib Masood", "laraib_masood", "/creators/laraib.jpg", "106K"],
  ["Huda Khan", "by.hudakhan", "/creators/huda.jpg", "83.8K"],
  ["Fatima", "by.fatimakhaan", "/creators/fatima.jpg", "44.9K"],
] as const;

/** The three lead-form screenshots: a swipe row on phones, a 3-column grid from `sm`. */
export function RequestCards() {
  return (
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
  );
}

/** "Creators we work with": label plus three chips linking to their Instagram. */
export function CreatorChips() {
  return (
    <>
      <p className="mt-10 text-[12px] font-bold tracking-[1.5px] text-muted uppercase">Creators we work with</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {CREATORS.map(([n, h, p, f]) => (
          <a key={h} href={`https://instagram.com/${h}`} target="_blank" rel="noopener" className={`flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 ${card}`}>
            <Image src={p} alt={n} width={64} height={64} className="h-9 w-9 rounded-full object-cover" />
            <span className="text-left text-[13px] leading-tight">
              <span className="block font-semibold">{n}</span>
              <span className="text-muted">{f} followers</span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
