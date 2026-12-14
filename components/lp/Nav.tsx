import { btnPrimary, Wrap } from "./ui";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <Wrap className="flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5" aria-label="DirectCollabs home">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-[13px] text-white">
            D<span className="text-lime">C</span>
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[17px] font-medium text-navy">DirectCollabs</span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:block">Brand deals for creators</span>
          </span>
        </a>
        <a href="#plans" className={`${btnPrimary} min-h-10 whitespace-nowrap px-5 text-sm`}>
          See plans
        </a>
      </Wrap>
    </header>
  );
}
