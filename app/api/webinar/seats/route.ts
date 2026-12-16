import { connection, NextResponse } from "next/server";
import { countWebinarSeatsTaken } from "@/lib/webinar";
import { WEBINAR } from "@/lib/webinar.config";

/**
 * GET /api/webinar/seats -> { total, left } for the early-bird counter on the payment page.
 * Real count, read per request (short CDN cache so a burst of visitors costs one query a minute).
 */
export async function GET() {
  await connection();
  const taken = await countWebinarSeatsTaken();
  const left = taken === null ? null : Math.max(0, WEBINAR.earlyBirdSeats - taken);
  return NextResponse.json(
    { total: WEBINAR.earlyBirdSeats, left },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=60" } },
  );
}
