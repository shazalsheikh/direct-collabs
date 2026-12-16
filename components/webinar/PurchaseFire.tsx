"use client";

import { useEffect, useState } from "react";
import { trackPurchaseClient } from "@/lib/track";
import { WEBINAR } from "@/lib/webinar.config";

/** Reads ?r= (reference) and ?e= (event id) in the browser, so the thank-you page itself stays static. */
function useRef_() {
  const [v, setV] = useState<{ ref: string; eventId: string | null }>({ ref: "", eventId: null });
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setV({ ref: (sp.get("r") ?? "").slice(0, 16), eventId: sp.get("e")?.slice(0, 64) ?? null });
  }, []);
  return v;
}

/**
 * Browser half of Purchase, once per registration (the API already sent the server half with the
 * same event_id, so Meta counts it once), and the reference line under the headline.
 */
export function PurchaseFire() {
  const { ref, eventId } = useRef_();
  useEffect(() => {
    if (ref) trackPurchaseClient({ ref: `webinar-${ref}`, value: WEBINAR.price, eventId });
  }, [ref, eventId]);
  return ref ? <p className="mt-3 text-[14px] text-white/50">Your reference: {ref}</p> : null;
}
