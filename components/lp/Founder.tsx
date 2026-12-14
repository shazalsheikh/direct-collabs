import Image from "next/image";
import { SITE } from "@/lib/site.config";
import { Block, Check, Kicker } from "./ui";

/** A real person behind the offer. The biggest trust lever for a stranger paying upfront. */
export function Founder() {
  const o = SITE.owner;
  return (
    <Block>
      <div className="grid items-center gap-10 md:grid-cols-[300px_1fr]">
        <div className="relative mx-auto aspect-[4/5] w-[260px] overflow-hidden rounded-[1.5rem] border border-line bg-sand md:w-[300px]">
          {o.photo && <Image src={o.photo} alt={`${o.name}, founder of DirectCollabs`} fill sizes="300px" className="object-cover object-[50%_30%]" />}
        </div>
        <div>
          <Kicker>Who&apos;s behind this</Kicker>
          <blockquote className="mt-4 max-w-2xl font-serif text-[1.7rem] leading-snug text-navy sm:text-[2.2rem]">
            &ldquo;I run Meta ads for brands every day. I built DirectCollabs so brands find creators, <em className="text-olive">not the other way round.</em>&rdquo;
          </blockquote>
          <p className="mt-5 font-semibold text-navy">{o.name}</p>
          <p className="text-[15px] text-muted">Founder, DirectCollabs and {o.agency}</p>
          <ul className="mt-6 space-y-2.5 text-[15px] text-navy">
            <li className="flex items-center gap-2.5">
              <Check /> Runs a performance marketing agency, {o.agency}
            </li>
            <li className="flex items-center gap-2.5">
              <Check /> Sets up the brand-owner targeting for every creator
            </li>
            <li className="flex items-center gap-2.5">
              <Check /> Talk to him on WhatsApp before you pay anything
            </li>
          </ul>
          <a href={o.instagramUrl} target="_blank" rel="noopener" className="mt-6 inline-flex text-[15px] font-semibold text-navy underline underline-offset-4">
            @{o.instagram} on Instagram
          </a>
        </div>
      </div>
    </Block>
  );
}
