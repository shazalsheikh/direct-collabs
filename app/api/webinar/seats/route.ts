import { NextResponse, connection } from "next/server";
import { earlyBirdState } from "@/lib/webinar";

/**
 * GET /api/webinar/seats -> { price, left }
 * The live ticket price and early-bird seats left, read by the homepage and pay page after they load.
 * Netlify's CDN keeps each answer for 30s, so heavy ad traffic costs at most ~2 database counts a minute.
 */
export async function GET() {
  await connection(); // a live count, never prerendered at build time
  const state = await earlyBirdState();
  return NextResponse.json(state, {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Netlify-CDN-Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
