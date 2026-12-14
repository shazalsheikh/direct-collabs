import type { ReactNode } from "react";

/** Shared building blocks for the light landing page. Kept tiny on purpose. */

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Block({ id, children, tone = "paper", className = "" }: { id?: string; children: ReactNode; tone?: "paper" | "sand"; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${tone === "sand" ? "bg-sand" : "bg-paper"} ${className}`}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-rose">{children}</p>;
}

/** Serif headline with one italic accent phrase, the way the reference sites do it. */
export function Title({ children, accent, className = "" }: { children: ReactNode; accent?: string; className?: string }) {
  return (
    <h2 className={`mt-3 max-w-3xl font-serif text-[2.1rem] font-medium leading-[1.12] tracking-[-0.01em] text-navy sm:text-5xl ${className}`}>
      {children}
      {accent && (
        <>
          {" "}
          <em className="text-rose">{accent}</em>
        </>
      )}
    </h2>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-4 max-w-2xl text-[17px] leading-relaxed text-muted ${className}`}>{children}</p>;
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`shrink-0 text-rose ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path d="M6 10.5l2.6 2.6L14 7.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const btnPrimary =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-pill bg-navy px-7 text-[15px] font-semibold text-white transition-[transform,background-color] duration-150 hover:bg-black active:scale-[0.98]";
export const btnGhost =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-pill border border-line bg-white px-7 text-[15px] font-semibold text-navy transition-[transform,border-color] duration-150 hover:border-navy active:scale-[0.98]";

export function Shield({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5l7.5 3v5.6c0 4.6-3.1 8.6-7.5 10.4-4.4-1.8-7.5-5.8-7.5-10.4V5.5l7.5-3z" fill="currentColor" opacity="0.15" />
      <path d="M12 2.5l7.5 3v5.6c0 4.6-3.1 8.6-7.5 10.4-4.4-1.8-7.5-5.8-7.5-10.4V5.5l7.5-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.5 12l2.4 2.4 4.6-4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Round "100% money back" seal used wherever the guarantee is shown big. */
export function Seal({ size = "lg" }: { size?: "sm" | "lg" }) {
  const big = size === "lg";
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-full border-2 border-dashed border-lime text-center ${big ? "h-40 w-40 sm:h-48 sm:w-48" : "h-20 w-20"}`}
      aria-hidden="true"
    >
      <div>
        <p className={`font-serif leading-none text-lime ${big ? "text-5xl sm:text-6xl" : "text-2xl"}`}>100%</p>
        <p className={`mt-1 font-semibold uppercase tracking-[0.16em] text-white ${big ? "text-[12px]" : "text-[8px]"}`}>Money back</p>
      </div>
    </div>
  );
}
