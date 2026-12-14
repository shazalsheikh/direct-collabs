import { Section, Eyebrow } from "@/components/ui";

/**
 * The belief shift: the creator thinks the problem is her content or her followers.
 * It is visibility. Everything after this section depends on her accepting that.
 */
const ROWS: [string, string][] = [
  ["I need more followers first.", "Brands book the creators they can see. Follower count comes second."],
  ["My content isn't good enough.", "Most brand owners have never seen your page at all."],
  ["I need an agency to get deals.", "You can talk to brand owners directly and keep 100% of the fee."],
];

export function BeliefShift() {
  return (
    <Section tone="ink-2" wide>
      <Eyebrow lime>The real problem</Eyebrow>
      <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
        It&apos;s not your content. It&apos;s not your followers. <span className="text-lime">Brands just don&apos;t see you.</span>
      </h2>
      <p className="mt-5 max-w-2xl text-bone-2">
        Big creators get collabs every week because brand owners see them everywhere. Their visibility does the selling. Put your profile in front of
        the right brand owners, and they start coming to you.
      </p>

      <div className="mt-10 overflow-hidden rounded-card border border-ink-4">
        <div className="hidden grid-cols-2 bg-ink text-[11px] font-semibold uppercase tracking-[0.14em] sm:grid">
          <p className="px-5 py-3 text-bone-3">What most creators think</p>
          <p className="px-5 py-3 text-lime">What&apos;s actually true</p>
        </div>
        <ul>
          {ROWS.map(([myth, truth]) => (
            <li key={myth} className="grid border-t border-ink-4 first:border-t-0 sm:grid-cols-2 sm:first:border-t">
              <p className="px-5 pt-4 text-[15px] text-bone-3 line-through decoration-bone-3/60 sm:py-4">{myth}</p>
              <p className="px-5 pt-1 pb-4 text-[15px] text-bone sm:py-4">{truth}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
