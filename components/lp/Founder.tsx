import Image from "next/image";
import { SITE } from "@/lib/site.config";
import { Block, Check, Kicker } from "./ui";

/** The person behind it, and why he built it. Trust for a stranger who is about to pay. */
export function Founder() {
  const o = SITE.owner;
  return (
    <Block>
      <div className="grid items-center gap-10 md:grid-cols-[300px_1fr]">
        <div className="relative mx-auto aspect-[4/5] w-[240px] overflow-hidden rounded-[1.5rem] border border-line bg-sand md:w-[300px]">
          {o.photo && <Image src={o.photo} alt={`${o.name}, founder of DirectCollabs`} fill sizes="300px" className="object-cover object-[50%_30%]" />}
        </div>
        <div>
          <Kicker>Why I built this</Kicker>
          <blockquote className="mt-4 max-w-2xl font-serif text-[1.6rem] leading-snug text-navy sm:text-[2.1rem]">
            &ldquo;For 3 years I&apos;ve done digital marketing for brands. Every brand needs content, every day. But they can&apos;t find creators.{" "}
            <em className="text-rose">Most brands don&apos;t even know you exist.</em>&rdquo;
          </blockquote>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
            So I built DirectCollabs: the same ads I run for brands, turned around, so brand owners see creators like you and reach out first.
          </p>
          <p className="mt-5 font-semibold text-navy">{o.name}</p>
          <p className="text-[15px] text-muted">Founder, DirectCollabs</p>
          <ul className="mt-6 space-y-2.5 text-[15px] text-navy">
            <li className="flex items-center gap-2.5">
              <Check /> 3 years of digital marketing for brands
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
