import { Section, LinkButton, HonestLine } from "@/components/ui";

/** Last push for the visitor who read everything and still hasn't picked a plan. */
export function FinalCTA() {
  return (
    <Section tone="ink-2" wide>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="display text-4xl sm:text-5xl">
          Brands book the creators they can see. <span className="text-lime">Let them see you.</span>
        </h2>
        <p className="mt-4 text-bone-2">Pick a plan, tell us about your page, and we&apos;ll message you on WhatsApp within 24 hours.</p>
        <LinkButton href="#plans" className="mt-8 w-full sm:w-auto sm:px-10">
          See the plans
        </LinkButton>
        <HonestLine className="mt-5" />
      </div>
    </Section>
  );
}
