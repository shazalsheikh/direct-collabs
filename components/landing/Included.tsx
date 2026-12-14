import { Section, Eyebrow } from "@/components/ui";
import { INCLUDED } from "@/lib/plans.config";

/** The value stack: everything done for her, and the two things she does herself. */
export function Included() {
  return (
    <Section tone="ink-2" wide>
      <Eyebrow>What you get</Eyebrow>
      <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
        We do the marketing. <span className="text-lime">You make the deals.</span>
      </h2>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INCLUDED.map((x) => (
          <li key={x.title} className="flex gap-3 rounded-card border border-ink-4 bg-ink p-5">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-lime" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <p className="font-semibold">{x.title}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-bone-2">{x.body}</p>
            </div>
          </li>
        ))}
        <li className="flex gap-3 rounded-card border border-lime/60 bg-ink p-5">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-lime text-[11px] font-bold text-lime">2</span>
          <div>
            <p className="font-semibold">What you do</p>
            <p className="mt-1 text-[15px] leading-relaxed text-bone-2">Film one short video, and reply to the brands that reach out. That&apos;s it.</p>
          </div>
        </li>
      </ul>
    </Section>
  );
}
