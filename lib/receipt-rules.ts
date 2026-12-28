/**
 * Rules for a webinar payment screenshot. Pure: no network, no database, so it can be tested on its own.
 *
 * Three outcomes:
 *  - pass:   clearly paid to us (number digits or "Shazal" name), the ticket price (or 1 more), successful, has a transaction ID,
 *            last 3 days, not used before. Seat is verified automatically.
 *  - review: looks genuine but something is missing or odd (no transaction ID printed, status not shown,
 *            name right but a different-looking account, receiver not shown). The buyer goes through like
 *            before and you check it by hand. Real receipts vary too much to block these.
 *  - block:  clearly wrong: not a receipt, looks edited, wrong amount, pending/failed, someone else got the
 *            money, an old payment, or a screenshot/transaction already used. The buyer is asked to re-upload.
 */

export type ReceiptRead = {
  readable: boolean;
  looks_edited: boolean;
  amount: number | null;
  receiver_name: string | null;
  receiver_account: string | null;
  txn_id: string | null;
  date: string | null;
  status: "success" | "pending" | "failed" | "unknown";
  notes: string | null;
};

export type Verdict =
  | { result: "pass" }
  | { result: "review"; reason: string }
  | { result: "block"; kind: "wrong" | "unclear" | "duplicate"; reason: string; message: string };

export type RuleConfig = {
  price: number;
  /**
   * Other amounts that are not wrong, just need a human look. Used after the early-bird sells out:
   * someone who started at Rs 499 and pays 499 goes to "to verify" instead of being blocked.
   */
  reviewPrices?: number[];
  /** Lower-case words, any of which in the receiver name means it's us. */
  names: string[];
  /** Our accounts, digits only. Phone wallets start with 03. */
  accounts: string[];
  maxAgeDays: number;
};

const MASK = /[*xX•●#]/;

/** Phone numbers compare on the 10 digits after the leading 0 / 92, so 0300..., 92300... and +92 300... all match. */
const national = (acct: string) => (/^03\d{9}$/.test(acct) ? acct.slice(1) : acct);

/**
 * Does the printed receiver number fit this account?
 * true = visible digits agree, false = they clearly don't, null = too few digits shown to tell.
 */
export function accountMatches(printed: string | null, acct: string): boolean | null {
  if (!printed) return null;
  const s = printed.replace(/[^0-9*xX•●#]/g, "");
  const ours = national(acct);
  const parts = s.split(MASK).filter(Boolean);
  if (!parts.length) return null;
  const masked = MASK.test(s);
  const tail = parts[parts.length - 1];
  if (tail.length < 3) return null;
  const k = Math.min(tail.length, ours.length);
  if (tail.slice(-k) !== ours.slice(-k)) return false;
  // With a mask, the digits before it (e.g. "0300" in 0300****773) must start the number too.
  if (masked && parts.length > 1 && /^03\d{9}$/.test(acct)) {
    const head = parts[0].replace(/^(92|0)/, "");
    if (head && !ours.startsWith(head)) return false;
  }
  return true;
}

export function nameMatches(printed: string | null, names: string[]): boolean | null {
  if (!printed?.trim()) return null;
  const n = printed.toLowerCase();
  if (names.some((w) => n.includes(w))) return true;
  // Masked names: "SHA*** ALI", "S***** A***". The letters before the first mask must start our name.
  const cut = n.search(MASK);
  if (cut >= 0) {
    const visible = n.slice(0, cut).replace(/[^a-z]/g, "");
    if (visible && names.some((w) => w.startsWith(visible))) return true;
  }
  return false;
}

export function checkReceipt(
  r: ReceiptRead,
  c: RuleConfig,
  ctx: { now: Date; txnUsed: boolean; imageUsed: boolean },
): Verdict {
  const block = (kind: "wrong" | "unclear" | "duplicate", reason: string, message: string): Verdict => ({ result: "block", kind, reason, message });
  const UNCLEAR =
    "We couldn't read this as a payment screenshot. Upload a clear screenshot of the full \"successful\" screen, or send it to us on WhatsApp.";

  // Clearly wrong: block.
  if (!r.readable) return block("unclear", "Not a payment screenshot", UNCLEAR);
  if (r.looks_edited) return block("unclear", `Looks edited${r.notes ? `: ${r.notes}` : ""}`, UNCLEAR);
  if (ctx.imageUsed)
    return block("duplicate", "Same image already used for a seat", "This screenshot has already been used for a seat. Upload your own payment screenshot.");
  if (r.txn_id && ctx.txnUsed)
    return block("duplicate", `Transaction ID ${r.txn_id} already used`, "This payment has already been used for a seat. Upload your own payment screenshot.");
  if (r.status === "failed" || r.status === "pending")
    return block("wrong", `Payment ${r.status}`, "This payment isn't complete yet. Upload the screenshot once it says successful.");
  const amt = r.amount;
  const reviewAmt = amt != null && (c.reviewPrices ?? []).some((p) => amt >= p && amt <= p + 1);
  if (r.amount != null && !reviewAmt && (r.amount < c.price || r.amount > c.price + 1))
    return block(
      "wrong",
      `Amount Rs ${r.amount}`,
      r.amount < c.price
        ? `This screenshot shows Rs ${r.amount}. The seat is Rs ${c.price}. Send the rest and WhatsApp us both screenshots.`
        : `This screenshot shows Rs ${r.amount}, not Rs ${c.price}. Upload the right screenshot, or WhatsApp us.`,
    );

  const acct = c.accounts.map((a) => accountMatches(r.receiver_account, a));
  const name = nameMatches(r.receiver_name, c.names);
  const acctOk = acct.includes(true);
  const acctWrong = !acctOk && acct.includes(false);
  // Someone else got the money: the name is clearly not ours, or a wrong number with no matching name.
  if ((name === false && !acctOk) || (acctWrong && name !== true))
    return block(
      "wrong",
      `Paid to someone else (read: ${r.receiver_name ?? "no name"}, ${r.receiver_account ?? "no number"})`,
      "This payment didn't go to our account. Check the number above and upload the right screenshot.",
    );

  if (r.date) {
    const t = Date.parse(r.date);
    if (!Number.isNaN(t) && (ctx.now.getTime() - t) / 864e5 > c.maxAgeDays)
      return block("wrong", `Old payment (${r.date.slice(0, 10)})`, "This payment is a few days old. Upload the screenshot of the payment you just made for this class.");
  }

  // Looks genuine but not certain: let them through, flag for a check by hand.
  const doubts: string[] = [];
  if (r.amount == null) doubts.push("amount not readable");
  if (reviewAmt) doubts.push(`paid Rs ${r.amount}, early-bird price, after it sold out (now Rs ${c.price})`);
  if (!acctOk && !name) doubts.push("receiver not shown");
  if (acctWrong) doubts.push(`name matches but account reads "${r.receiver_account}"`);
  if (acctOk && name === false) doubts.push(`number matches but name reads "${r.receiver_name}"`);
  if (r.status !== "success") doubts.push("success not shown");
  if (!r.txn_id) doubts.push("no transaction ID printed");
  if (r.date) {
    const t = Date.parse(r.date);
    if (!Number.isNaN(t) && (ctx.now.getTime() - t) / 864e5 < -1) doubts.push(`date in the future (${r.date.slice(0, 10)})`);
  } else doubts.push("no date shown");
  return doubts.length ? { result: "review", reason: doubts.join("; ") } : { result: "pass" };
}
