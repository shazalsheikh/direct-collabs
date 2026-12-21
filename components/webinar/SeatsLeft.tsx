import { EARLY_BIRD, WEBINAR } from "@/lib/webinar.config";
import { rs } from "@/lib/format";

/**
 * Early-bird line under the price. Deliberately shows no seat count: a small number reads as
 * "nobody bought", and the count doesn't matter to the buyer. The real count is in /admin.
 * `strike` puts the struck-through regular price in front ("Rs 999 · ...").
 */
export function SeatsLeft({ className = "", strike = false }: { className?: string; strike?: boolean }) {
  return (
    <p className={className}>
      {strike && EARLY_BIRD && (
        <>
          <s>{rs(WEBINAR.regularPrice)}</s> ·{" "}
        </>
      )}
      {EARLY_BIRD && "Early-bird price · "}<strong className="text-rose">Limited seats</strong>
    </p>
  );
}
