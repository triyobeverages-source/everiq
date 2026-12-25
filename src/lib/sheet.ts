/**
 * Adds each paid order as a row in the team's Google Sheet.
 *
 * The sheet has a small Apps Script web app attached (google-sheet/orders-sheet.gs);
 * we POST the row to it with a shared secret. No Google API keys or packages needed.
 * Set in Vercel:
 *   ORDERS_SHEET_URL     the web app URL (https://script.google.com/macros/s/…/exec)
 *   ORDERS_SHEET_SECRET  the same secret text as SECRET in the script
 * If either is missing, orders are simply not added to a sheet (emails still go out).
 * The script skips an order whose Razorpay order id is already in the sheet, so this
 * can safely be called by both /api/checkout/verify and the webhook.
 */
import { OFFER, type PricedCart } from "./shop";
import type { Customer } from "./orders";
import { razorpayKeyId, type RzpOrder, type RzpPayment } from "./razorpay";

export const sheetConfigured = () => !!(process.env.ORDERS_SHEET_URL && process.env.ORDERS_SHEET_SECRET);

const istStamp = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });

/** One sheet row, in the order of HEADERS in orders-sheet.gs. Exported for testing. */
export function orderRow(order: RzpOrder, payment: RzpPayment, c: Customer, cart: PricedCart): (string | number)[] {
  const items = cart.lines
    .map((l) => `${l.qty} × ${l.title}${l.detail ? ` (${l.detail})` : ""}${l.free ? ` + ${l.free} free (${OFFER.name})` : ""}`)
    .join("\n");
  return [
    istStamp(),
    order.receipt,
    razorpayKeyId().startsWith("rzp_live_") ? "Live" : "Test",
    c.name,
    `+91 ${c.phone}`,
    c.email,
    c.address1,
    c.address2,
    c.city,
    c.state,
    c.pincode,
    items,
    cart.cans,
    cart.freeCans,
    cart.total,
    payment.method || "",
    payment.id,
    order.id,
  ];
}

/** Returns true if the row was added (or was already there, or no sheet is set up). */
export async function addOrderToSheet(order: RzpOrder, payment: RzpPayment, c: Customer, cart: PricedCart): Promise<boolean> {
  if (!sheetConfigured()) return true;
  try {
    const res = await fetch(process.env.ORDERS_SHEET_URL!, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.ORDERS_SHEET_SECRET, row: orderRow(order, payment, c, cart) }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const text = await res.text();
    let out: { ok?: boolean; error?: string } = {};
    try {
      out = JSON.parse(text);
    } catch {
      /* not JSON: usually the web app's access is not set to "Anyone" */
    }
    if (!res.ok || !out.ok) {
      console.error("[order] Google Sheet did not accept order", order.receipt, res.status, out.error || text.slice(0, 200));
      return false;
    }
    return true;
  } catch (e) {
    console.error("[order] could not reach the Google Sheet for order", order.receipt, e);
    return false;
  }
}
