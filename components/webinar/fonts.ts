import { Asap, Poppins } from "next/font/google";

/**
 * Webinar page type, matched to the Pakistani webinar pages that sell best:
 * Asap for headlines (800 hero, 700 sections), Poppins for body and labels, Inter (already global) for buttons.
 * Loaded here, not in the root layout, so only the webinar pages download them.
 */
export const asap = Asap({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-asap-src", display: "swap" });
export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins-src", display: "swap" });
