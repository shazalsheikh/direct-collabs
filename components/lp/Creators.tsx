import Image from "next/image";
import { Wrap } from "./ui";

/**
 * Real creators we work with, shown with their permission. Profile only, no result numbers
 * until the creators give us real ones. Each card opens their Instagram, so anyone can check.
 */
const CREATORS = [
  { name: "Laraib Masood", handle: "laraib_masood", photo: "/creators/laraib.jpg", followers: "106K", niche: "Content creator", verified: true },
  { name: "Huda Khan", handle: "by.hudakhan", photo: "/creators/huda.jpg", followers: "83.8K", niche: "Blogger", verified: true },
  { name: "Fatima", handle: "by.fatimakhaan", photo: "/creators/fatima.jpg", followers: "44.9K", niche: "Fashion · Lifestyle · Food", verified: false },
];

export function Creators() {
  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <Wrap>
        <p className="text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-rose">Creators we work with</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {CREATORS.map((c) => (
            <li key={c.handle}>
              <a
                href={`https://instagram.com/${c.handle}`}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-navy/30"
              >
                <span className="shrink-0 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2.5px]">
                  <span className="block overflow-hidden rounded-full border-2 border-white">
                    <Image src={c.photo} alt={c.name} width={64} height={64} className="h-14 w-14 object-cover" />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-semibold text-navy">{c.name}</span>
                    {c.verified && (
                      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-label="Verified">
                        <path fill="#0095f6" d="M12 1.5l2.4 1.8 3-.2 1 2.8 2.6 1.6-.7 2.9 1.2 2.7-2.1 2.1v3l-2.8 1-1.4 2.6-3-.5L12 22.5l-2.4-1.8-3 .2-1-2.8-2.6-1.6.7-2.9L2.5 11l2.1-2.1v-3l2.8-1L8.8 2.3l3 .5z" />
                        <path d="M8.5 12.3l2.3 2.3 4.7-4.8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="block truncate text-[13px] text-muted">@{c.handle}</span>
                  <span className="mt-1 block text-[13px] text-navy">
                    <span className="font-semibold">{c.followers}</span> followers · {c.niche}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
