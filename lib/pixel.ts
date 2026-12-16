/**
 * Meta Pixel (dataset "Directcollabs" in Sheikh Shazal's Business Manager).
 * A Pixel ID is public (it ships in every page), so it lives in code; NEXT_PUBLIC_PIXEL_ID overrides it.
 * The Conversions API token is secret and stays in the Netlify env as META_CAPI_TOKEN.
 */
export const PIXEL_ID = process.env.NEXT_PUBLIC_PIXEL_ID || "1495306856063533";
