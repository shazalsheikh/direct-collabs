"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EARLY_BIRD, WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * Bottom bar with the one action, shown once the hero button has scrolled out of view
 * (and hidden again while any other Book button is on screen, so there are never two at once).
 * Watches every element marked data-cta.
 */
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-cta]"));
    if (!els.length) return;
    const seen = new Set<Element>();
    let passedHero = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
        // The hero button is the first one; once it leaves upwards, the bar may show.
        if (e.target === els[0] && !e.isIntersecting && e.boundingClientRect.top < 0) passedHero = true;
        if (e.target === els[0] && e.isIntersecting) passedHero = false;
      }
      setShow(passedHero && seen.size === 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 animate-bar-up border-t border-rose/15 bg-white/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(184,50,95,0.5)] backdrop-blur">
      <div className="mx-auto flex max-w-[585px] items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="font-asap text-[20px] font-extrabold">
            {rs(WEBINAR.price)}{" "}
            {EARLY_BIRD && <s className="text-[14px] font-bold text-muted">{rs(WEBINAR.regularPrice)}</s>}
          </p>
          <p className="text-[12px] text-muted">
            {WEBINAR.dateShort} · {WEBINAR.timeLabel.replace(" (PKT)", "")}
          </p>
        </div>
        <Link
          href="/webinar/pay"
          className="inline-flex min-h-12 items-center rounded-[50px] bg-rose px-6 font-sans text-[15px] font-extrabold text-white uppercase active:scale-[0.98]"
        >
          Book my seat →
        </Link>
      </div>
    </div>
  );
}
