import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { EARLY_BIRD, WEBINAR } from "@/lib/webinar.config";

export const alt = "Live webinar: How to get brands to DM you for paid collabs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same fonts as the landing page (Asap for headlines, Poppins for labels). Read at build time; the image is prerendered.
const asap = await readFile(join(process.cwd(), "assets/fonts/Asap-ExtraBold.ttf"));
const poppins = await readFile(join(process.cwd(), "assets/fonts/Poppins-SemiBold.ttf"));

const ROSE = "#b8325f";
const NAVY = "#17151c";

/**
 * Link preview for WhatsApp / Instagram / Meta: the webinar, in the landing page's pink style.
 * Date, time and price come from lib/webinar.config.ts, so the preview never goes stale.
 */
export default function OpengraphImage() {
  const chip = { display: "flex", padding: "12px 22px", borderRadius: 16, background: "#ffffff", border: "2px solid rgba(184,50,95,0.25)", fontSize: 28, fontWeight: 700, letterSpacing: 1 };
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundImage: "radial-gradient(circle at 50% 0%, #f7c3d4 0%, #fde8ef 45%, #ffffff 85%)",
          color: NAVY,
          fontFamily: "Poppins",
          padding: "56px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, fontWeight: 700 }}>
            <div style={{ display: "flex", width: 52, height: 52, borderRadius: 12, background: NAVY, color: "#fff", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800 }}>
              D<span style={{ color: "#ff7aa8" }}>C</span>
            </div>
            DirectCollabs
          </div>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: 14, border: `3px solid ${ROSE}`, color: ROSE, fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>
            LIVE WEBINAR FOR CREATORS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Asap", fontSize: 84, lineHeight: 1.08, letterSpacing: -1 }}>
          <span>HOW TO GET BRANDS TO</span>
          <span>
            <span style={{ color: ROSE }}>DM YOU</span>&nbsp;FOR PAID COLLABS
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={chip}>{WEBINAR.dateShort.toUpperCase()}</div>
            <div style={chip}>{WEBINAR.timeLabel.toUpperCase()}</div>
            <div style={chip}>{WEBINAR.platform.toUpperCase()}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 30px", borderRadius: 50, background: ROSE, color: "#fff", fontSize: 34, fontWeight: 800 }}>
            Rs {WEBINAR.price}
            {EARLY_BIRD && <span style={{ fontSize: 24, opacity: 0.7, textDecoration: "line-through" }}>Rs {WEBINAR.regularPrice}</span>}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Asap", data: asap, style: "normal", weight: 800 },
        { name: "Poppins", data: poppins, style: "normal", weight: 600 },
      ],
    },
  );
}
