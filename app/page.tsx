import type { Metadata } from "next";
import { WebinarLanding } from "@/components/webinar/WebinarLanding";
import { LivePriceProvider } from "@/components/webinar/LivePrice";
import { WEBINAR } from "@/lib/webinar.config";

/*
 * The homepage is the live webinar. The DirectCollabs service page that was here is saved as the
 * git tag `service-page-v1` (components/lp/ still holds it; components/lp/Landing.tsx renders it).
 */
export const metadata: Metadata = {
  title: `Live class: ${WEBINAR.title}`,
  description: `A 60-minute live class for Pakistani creators, ${WEBINAR.dateLabel} at ${WEBINAR.timeLabel}. How brand owners end up in your DMs with paid collabs. Rs ${WEBINAR.price}.`,
  alternates: { canonical: "/" },
  openGraph: { title: `Live class: ${WEBINAR.title}`, description: `${WEBINAR.dateLabel}, ${WEBINAR.timeLabel}. For Pakistani creators. Rs ${WEBINAR.price}.` },
};

export default function Home() {
  return (
    <LivePriceProvider>
      <WebinarLanding />
    </LivePriceProvider>
  );
}
