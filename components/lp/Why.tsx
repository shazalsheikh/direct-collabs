import { Block, Kicker, Lead, Title } from "./ui";

/** Why it works: the mechanism in three plain facts, numbered like the reference sites. */
const POINTS = [
  { title: "Brands need creators every day.", body: "Clothing, skincare, cafés and salons look for creators all the time. Most never find the right one." },
  { title: "Your profile is already enough.", body: "You don't need more followers first. You need the right brand owners to see you." },
  { title: "We put you in front of them.", body: "Meta ads from your own Instagram, shown only to business owners in your niche. They see you and ask for a collab." },
];

export function Why() {
  return (
    <Block>
      <Kicker>Why this works</Kicker>
      <Title accent="Brands pitch you.">Stop pitching brands.</Title>
      <Lead>We call it the Reverse Pitch. Instead of you chasing brands, brand owners come to you with what they need and their budget.</Lead>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {POINTS.map((p, i) => (
          <li key={p.title} className="rounded-2xl border border-line bg-white p-6">
            <span className="font-serif text-3xl text-olive">{i + 1}</span>
            <p className="mt-3 text-lg font-semibold text-navy">{p.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
          </li>
        ))}
      </ol>
    </Block>
  );
}
