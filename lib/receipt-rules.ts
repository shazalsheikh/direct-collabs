/**
 * Rules for a webinar payment screenshot. Pure: no network, no database, so it can be tested on its own.
 *
 * Passes when ALL of these hold:
 *  - Paid to us: the receiver number's visible digits match one of our accounts (masked digits like
 *    0300****773 are fine), or, when no number is shown, the receiver name contains "Shazal"
 *    (or is masked like "SHA*** ALI").
 *  - Amount is the seat price or 1 rupee more (Rs 499 or Rs 500).
 *  - It says successful, has a transaction ID, and that ID / image hasn't been used for another seat.
 *  - It's from the last 3 days.
 * Anything unreadable or that looks edited is never auto-approved.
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
  | { ok: true }
  | { ok: false; kind: "wrong" | "unclear" | "duplicate"; reason: string; message: string };

export type RuleConfig = {
  price: number;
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
  const unclear = (reason: string): Verdict => ({
    ok: false,
    kind: "unclear",
    reason,
    message: "We couldn't read this screenshot clearly. Upload a clearer one showing the full \"successful\" screen, or send it to us on WhatsApp.",
  });

  if (!r.readable) return unclear("Not a readable payment screenshot");
  if (r.looks_edited) return unclear(`Looks edited${r.notes ? `: ${r.notes}` : ""}`);
  if (ctx.imageUsed)
    return { ok: false, kind: "duplicate", reason: "Same image already used for a seat", message: "This screenshot has already been used for a seat. Upload your own payment screenshot." };
  if (r.txn_id && ctx.txnUsed)
    return { ok: false, kind: "duplicate", reason: `Transaction ID ${r.txn_id} already used`, message: "This payment has already been used for a seat. Upload your own payment screenshot." };

  if (r.status === "failed" || r.status === "pending")
    return { ok: false, kind: "wrong", reason: `Payment ${r.status}`, message: "This payment isn't complete yet. Upload the screenshot once it says successful." };

  // Paid to us?
  const acct = c.accounts.map((a) => accountMatches(r.receiver_account, a));
  const name = nameMatches(r.receiver_name, c.names);
  const acctOk = acct.includes(true);
  const acctWrong = !acctOk && acct.includes(false);
  if (acctWrong || (!acctOk && name === false))
    return {
      ok: false,
      kind: "wrong",
      reason: `Paid to someone else (read: ${r.receiver_name ?? "no name"}, ${r.receiver_account ?? "no number"})`,
      message: "This payment didn't go to our account. Check the number above and upload the right screenshot.",
    };
  if (!acctOk && !name) return unclear("Can't see who received the money");

  if (r.amount == null) return unclear("Can't read the amount");
  if (r.amount < c.price || r.amount > c.price + 1)
    return {
      ok: false,
      kind: "wrong",
      reason: `Amount Rs ${r.amount}`,
      message:
        r.amount < c.price
          ? `This screenshot shows Rs ${r.amount}. The seat is Rs ${c.price}. Send the rest and upload both screenshots, or WhatsApp us.`
          : `This screenshot shows Rs ${r.amount}, not Rs ${c.price}. Upload the right screenshot, or WhatsApp us.`,
    };

  if (r.status !== "success") return unclear("Can't see that the payment was successful");
  if (!r.txn_id) return unclear("Can't read the transaction ID");

  if (r.date) {
    const t = Date.parse(r.date);
    if (!Number.isNaN(t)) {
      const ageDays = (ctx.now.getTime() - t) / 864e5;
      if (ageDays > c.maxAgeDays)
        return {
          ok: false,
          kind: "wrong",
          reason: `Old payment (${r.date.slice(0, 10)})`,
          message: "This payment is a few days old. Upload the screenshot of the payment you just made for this class.",
        };
      if (ageDays < -1) return unclear(`Date in the future (${r.date})`);
    }
  }
  return { ok: true };
}
