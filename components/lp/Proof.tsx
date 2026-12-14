import Image from "next/image";
import { Kicker, Lead, Title, Wrap } from "./ui";

/** Real brand requests from the lead form, in a slow loop. Contact fields carry Meta's own blur. */
const LEADS = [
  { src: "/proof/lead-11-nov.jpg", alt: "Brand request, 11 November: jewellery and accessories, budget 100k+" },
  { src: "/proof/lead-12-nov.jpg", alt: "Brand request, 12 November: clothing, budget 20k to 40k" },
  { src: "/proof/lead-13-nov.jpg", alt: "Brand request, 13 November: makeup and skincare, budget 20k to 40k" },
];

export function Proof() {
  // Written twice so the loop joins seamlessly; the copies are hidden from screen readers.
  const loop = [...LEADS, ...LEADS, ...LEADS, ...LEADS];
  return (
    <section className="overflow-hidden bg-paper py-16 sm:py-24">
      <Wrap>
        <Kicker>Proof</Kicker>
        <Title accent="Real brand requests.">This is what lands in your inbox.</Title>
        <Lead>Brand owners filled in the form: what they sell and their budget. Contact details are blurred. We&apos;re new, so instead of big claims, we show you the real requests.</Lead>
      </Wrap>
      <div className="marquee mt-10">
        <ul className="marquee-track flex w-max gap-4 pr-4 pl-4">
          {loop.map((l, i) => (
            <li
              key={`${l.src}-${i}`}
              aria-hidden={i >= LEADS.length ? true : undefined}
              className="w-[230px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_40px_-30px_rgba(23,21,28,0.45)] sm:w-[270px]"
            >
              <Image src={l.src} alt={i >= LEADS.length ? "" : l.alt} width={540} height={820} unoptimized loading="lazy" className="h-auto w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
