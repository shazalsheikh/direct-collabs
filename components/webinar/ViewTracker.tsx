"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { track, whenIdle, type MetaEvent } from "@/lib/track";
import { WEBINAR } from "@/lib/webinar.config";

/** Saves UTMs/fbclid for the payment form and fires one ladder event per session, after the page is idle. */
export function ViewTracker({ event = "ViewContent" }: { event?: MetaEvent }) {
  useEffect(() => {
    captureAttribution();
    whenIdle(() => track(event, { once: true, value: WEBINAR.price, contentName: `Webinar ${WEBINAR.id}` }));
  }, [event]);
  return null;
}
