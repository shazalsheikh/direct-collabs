"use client";

import { useEffect, useState } from "react";

/**
 * Fixed bottom bar, like digitallawyer.pk: appears once the hero is scrolled past,
 * and hides while the plans are on screen (the plan buttons are right there).
 */
export function StickyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atPlans, setAtPlans] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const plans = document.getElementById("plans");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
      io.observe(hero);
      ios.push(io);
    }
    if (plans) {
      const io = new IntersectionObserver(([e]) => setAtPlans(e.isIntersecting), { threshold: 0.15 });
      io.observe(plans);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  const show = pastHero && !atPlans;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 backdrop-blur-md transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-6">
        <p className="hidden flex-1 text-[15px] text-navy sm:block">
          <span className="font-semibold">Let brands come to you.</span> <span className="text-muted">Rs 30,000 a month, or 3 × Rs 12,000.</span>
        </p>
        <a
          href="#plans"
          tabIndex={show ? 0 : -1}
          className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-pill bg-navy px-7 text-[15px] font-semibold text-white transition-[transform,background-color] duration-150 hover:bg-black active:scale-[0.98] sm:flex-none"
        >
          See plans, start now <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
