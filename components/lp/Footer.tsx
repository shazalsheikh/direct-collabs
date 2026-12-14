import Link from "next/link";
import { SITE } from "@/lib/site.config";
import { Wrap } from "./ui";

export function Footer() {
  return (
    <footer className="bg-paper pt-10 pb-28 text-[14px] text-muted">
      <Wrap className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-serif text-navy">DirectCollabs</span> · {SITE.legal.city}
        </p>
        <nav className="flex gap-5">
          <a href={SITE.owner.instagramUrl} target="_blank" rel="noopener" className="hover:text-navy">
            Instagram
          </a>
          <Link href="/terms" className="hover:text-navy">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-navy">
            Privacy
          </Link>
        </nav>
      </Wrap>
      <Wrap>
        <p className="mt-6 max-w-3xl text-[12px] leading-relaxed">
          DirectCollabs is a marketing service for content creators. We do not sell brand deals or income, and nothing on this page is a guarantee of earnings. Not
          affiliated with Instagram or Meta.
        </p>
      </Wrap>
    </footer>
  );
}
