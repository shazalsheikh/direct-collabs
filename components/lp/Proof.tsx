import Image from "next/image";
import { Block, Kicker, Lead, Title } from "./ui";

/** Real brand requests from the lead form. Contact fields carry Meta's own blur. */
const LEADS = [
  { src: "/proof/lead-11-nov.jpg", alt: "Brand request, 11 November: jewellery and accessories, budget 100k+" },
  { src: "/proof/lead-12-nov.jpg", alt: "Brand request, 12 November: clothing, budget 20k to 40k" },
  { src: "/proof/lead-13-nov.jpg", alt: "Brand request, 13 November: makeup and skincare, budget 20k to 40k" },
];

export function Proof() {
  return (
    <Block>
      <Kicker>Proof</Kicker>
      <Title accent="Three days in a row.">Real brand requests.</Title>
      <Lead>Brand owners filled in the form: what they sell and their budget. Contact details are blurred. We&apos;re early, so instead of big claims, we show you the real requests.</Lead>
      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {LEADS.map((l) => (
          <li key={l.src} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_40px_-30px_rgba(21,24,30,0.4)]">
            <Image src={l.src} alt={l.alt} width={540} height={820} unoptimized loading="lazy" className="h-auto w-full" />
          </li>
        ))}
      </ul>
    </Block>
  );
}
