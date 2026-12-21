import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { ReceiptRead } from "./receipt-rules";

/**
 * Reads a payment screenshot with Claude and returns the fields as printed.
 * Returns null when it can't run (no ANTHROPIC_API_KEY, timeout, API error, refusal): the caller then
 * saves the seat for a check by hand instead of blocking a paying customer.
 */

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["readable", "looks_edited", "amount", "receiver_name", "receiver_account", "txn_id", "date", "status", "notes"],
  properties: {
    readable: { type: "boolean", description: "true only if this is a legible money-transfer receipt / confirmation screen" },
    looks_edited: { type: "boolean", description: "true if anything suggests editing: mismatched fonts, misaligned or pasted text, blurred patches, inconsistent totals" },
    amount: { type: ["number", "null"], description: "Amount sent, as a number, no currency or commas" },
    receiver_name: { type: ["string", "null"], description: "Receiver / beneficiary / 'To' name exactly as printed, keeping any * masking" },
    receiver_account: { type: ["string", "null"], description: "Receiver mobile number, account number or IBAN exactly as printed, keeping any * masking" },
    txn_id: { type: ["string", "null"], description: "Transaction ID / TID / reference number exactly as printed" },
    date: { type: ["string", "null"], description: "Transaction date-time as ISO 8601 with +05:00, or null if not shown" },
    status: { type: "string", enum: ["success", "pending", "failed", "unknown"] },
    notes: { type: ["string", "null"], description: "Anything odd, in a few words" },
  },
} as const;

const PROMPT =
  "This is a screenshot a customer in Pakistan uploaded as proof of a money transfer " +
  "(JazzCash, Easypaisa, or a bank app such as Allied Bank, Meezan, HBL, UBL, SadaPay, NayaPay). " +
  "Read the RECEIVER (the 'To' / beneficiary side), not the sender. Copy names, numbers and IDs exactly as printed, " +
  "keeping * or x masking as it appears. For receiver_account prefer the receiver's mobile number, account number or IBAN " +
  "over a bank or wallet label. For txn_id use the Transaction ID / TID / Reference / STAN, whichever is printed. " +
  "Do not guess: if a field isn't visible, return null. Mark looks_edited only for real signs of tampering, not for unusual layouts. " +
  "If it's not a payment receipt at all, set readable to false.";

let client: Anthropic | null = null;

/** Today's date in Pakistan (UTC+5). Plain UTC is still "yesterday" from midnight to 5 AM PKT. */
function pktToday() {
  return new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);
}

export async function readReceipt(bytes: ArrayBuffer, mediaType: string): Promise<ReceiptRead | null> {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  client ??= new Anthropic({ timeout: 30_000, maxRetries: 1 });
  const data = Buffer.from(bytes).toString("base64");
  const file: Anthropic.Beta.BetaContentBlockParam =
    mediaType === "application/pdf"
      ? { type: "document", source: { type: "base64", media_type: "application/pdf", data } }
      : { type: "image", source: { type: "base64", media_type: mediaType as "image/jpeg" | "image/png" | "image/webp", data } };

  try {
    const res = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4096,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      // Reading a receipt is simple extraction: low effort keeps the wait short.
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
      messages: [{ role: "user", content: [file, { type: "text", text: `${PROMPT} Today is ${pktToday()} (PKT); a date today or in the last few days is normal. Never mark looks_edited because of the date alone.` }] }],
    });
    if (res.stop_reason !== "end_turn") return null;
    const text = res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    return JSON.parse(text) as ReceiptRead;
  } catch (err) {
    if (err instanceof Anthropic.APIError) console.error("receipt read failed", err.status, err.message);
    else console.error("receipt read failed", err);
    return null;
  }
}
