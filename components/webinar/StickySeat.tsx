"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/** Fixed bottom "Save my seat" bar: shows after the hero, hides while the price card is on screen. */
export function StickySeat() {
  const [pastHero, setPastHero] = useState(false);
  const [atPrice, setAtPrice] = useState(false);
  useEffect(() => {
    const ios: IntersectionObserver[] = [];
    const hero = document.getElementById("top");
    const price = document.getElementById("price");
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      ios.push(io);
    }
    if (price) {
      const io = new IntersectionObserver(([e]) => setAtPrice(e.isIntersecting), { rootMargin: "0px 0px -30% 0px" });
      io.observe(price);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);
  const show = pastHero && !atPrice;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 backdrop-blur-md transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-6">
        <p className="hidden flex-1 text-[15px] sm:block">
          <span className="font-semibold">
            Live {WEBINAR.platform} · {WEBINAR.dateShort} · {WEBINAR.timeLabel}
          </span>{" "}
          <span className="text-muted">
            <s>{rs(WEBINAR.regularPrice)}</s> {rs(WEBINAR.price)} early bird
          </span>
        </p>
        <Link
          href="/webinar/pay"
          tabIndex={show ? 0 : -1}
          className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-pill bg-navy px-7 text-[15px] font-bold text-white transition-[transform,background-color] hover:bg-black active:scale-[0.98] sm:flex-none"
        >
          Save my seat · {rs(WEBINAR.price)} →
        </Link>
      </div>
    </div>
  );
}
