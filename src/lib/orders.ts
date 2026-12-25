/**
 * Orders: check the customer's details, keep the order on Razorpay, email it once paid.
 *
 * There is no database. Everything needed to fulfil an order is stored in the Razorpay
 * order's "notes" (Razorpay allows 15 notes of up to 256 characters each), so the order
 * can be rebuilt and emailed from either confirmation route:
 *   - /api/checkout/verify   the customer's browser, straight after paying
 *   - /api/razorpay/webhook  Razorpay itself, in case the browser was closed too early
 * Whichever runs first sends the emails and sets the "emailed" note, so the other skips.
 * Both also add the order to the team's Google Sheet (src/lib/sheet.ts), which skips
 * orders it already has; if that fails, the webhook answers 500 so Razorpay retries.
 * If the Christmas offer applied when the order was created, an "offer" note records it,
 * so the free cans are still emailed even if the payment is confirmed after the offer ends.
 */
import { Resend } from "resend";
import form from "@/data/partner-form.json";
import { OFFER, priceCart, rupees, type PricedCart } from "./shop";
import { fetchOrder, notesOf, updateOrderNotes, type Notes, type RzpOrder, type RzpPayment } from "./razorpay";
import { addOrderToSheet } from "./sheet";

export const ORDER_TO_EMAIL = process.env.ORDER_TO_EMAIL || "business@triyobeverages.com";
const FROM_EMAIL = process.env.ORDER_FROM_EMAIL || process.env.ENQUIRY_FROM_EMAIL || "business@triyobeverages.com";
const FROM_NAME = "Everiq";

export type Customer = {
  name: string;
  email: string;
  phone: string; // 10 digits
  address1: string;
  address2: string;
  city: string;
  state: string;
  pincode: string;
};

/** Trim, drop control characters and line breaks, cap length. */
export function clean(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  const s = v.replace(/[\x00-\x1F\x7F]+/g, " ").replace(/\s+/g, " ").trim();
  return Array.from(s).slice(0, max).join("");
}

export function checkCustomer(raw: unknown): { customer: Customer; errors: Record<string, string> } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  let phone = clean(r.phone, 20).replace(/[\s()-]/g, "");
  phone = phone.replace(/^(\+?91|0)(?=\d{10}$)/, "");
  const c: Customer = {
    name: clean(r.name, 100),
    email: clean(r.email, 120),
    phone,
    address1: clean(r.address1, 200),
    address2: clean(r.address2, 200),
    city: clean(r.city, 60),
    state: clean(r.state, 60),
    pincode: clean(r.pincode, 6),
  };
  const errors: Record<string, string> = {};
  for (const k of ["name", "email", "phone", "address1", "city", "state", "pincode"] as const) if (c[k] === "") errors[k] = "required";
  if (c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) errors.email = "email";
  if (c.phone && !/^[6-9]\d{9}$/.test(c.phone)) errors.phone = "phone";
  if (c.pincode && !/^[1-9]\d{5}$/.test(c.pincode)) errors.pincode = "pincode";
  if (c.state && !form.indianStates.includes(c.state)) errors.state = "state";
  return { customer: c, errors };
}

/** Our own order number, shown to the customer and kept as Razorpay's "receipt". */
export function newOrderNumber(now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000);
  const ymd = ist.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
  return `EVQ-${ymd}-${rand}`;
}

const ITEM_KEYS = ["items1", "items2", "items3", "items4", "items5"];

/** Customer + cart → Razorpay notes (all values ≤ 256 characters). */
export function toNotes(c: Customer, cart: PricedCart): Notes {
  const notes: Notes = {
    name: c.name,
    email: c.email,
    phone: c.phone,
    address1: c.address1,
    address2: c.address2,
    city: c.city,
    state: c.state,
    pincode: c.pincode,
  };
  // Cart lines, packed into as few notes as fit.
  let slot = 0;
  let cur = "";
  for (const l of cart.lines) {
    const next = cur ? `${cur};${l.code}` : l.code;
    if (next.length > 250) {
      notes[ITEM_KEYS[slot++]] = cur;
      cur = l.code;
    } else cur = next;
  }
  if (slot >= ITEM_KEYS.length) throw new Error("cart too large for notes");
  notes[ITEM_KEYS[slot]] = cur;
  if (cart.offer) notes.offer = OFFER.id;
  return notes;
}

/** Razorpay notes → the cart lines again (re-priced from the price list). */
export function cartFromNotes(notes: Notes): PricedCart | null {
  const codes = ITEM_KEYS.map((k) => notes[k] || "").filter(Boolean).join(";").split(";").filter(Boolean);
  const raw = codes.map((code) => {
    const m = /^(P|B):([^:]+):(.*)x(\d+)$/.exec(code);
    if (!m) return null;
    const qty = Number(m[4]);
    if (m[1] === "P") return { type: "pack", slug: m[2], cans: Number(m[3]), qty };
    const mix = Object.fromEntries(m[3].split(",").map((p) => { const [s, n] = p.split("="); return [s, Number(n)]; }));
    return { type: "box", size: Number(m[2]), mix, qty };
  });
  return priceCart(raw, notes.offer === OFFER.id, false); // already-created order: no stock check
}

export const customerFromNotes = (n: Notes): Customer => ({
  name: n.name || "", email: n.email || "", phone: n.phone || "", address1: n.address1 || "",
  address2: n.address2 || "", city: n.city || "", state: n.state || "", pincode: n.pincode || "",
});

const istNow = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });

function itemLines(cart: PricedCart, forTeam: boolean) {
  const out: string[] = [];
  for (const l of cart.lines) {
    out.push(`${l.qty} × ${l.title}  –  ${rupees(l.amount)}`);
    if (l.detail) out.push(`    ${l.detail}`);
    if (l.free) out.push(`    + ${l.free} FREE ${l.free === 1 ? "can" : "cans"} (${OFFER.name})`);
  }
  out.push("");
  if (cart.freeCans) {
    out.push(
      `Cans paid for: ${cart.cans}`,
      forTeam
        ? `FREE cans to add (${OFFER.name}): ${cart.freeCans}, flavours of your choice`
        : `Free cans (${OFFER.name}): ${cart.freeCans}, flavours picked by our team`,
      `Cans in total: ${cart.cans + cart.freeCans}`,
    );
  } else out.push(`Cans: ${cart.cans}`);
  out.push(`Subtotal: ${rupees(cart.subtotal)}`, `Delivery: ${cart.delivery === 0 ? "Free" : rupees(cart.delivery)}`, `Total paid: ${rupees(cart.total)}`);
  return out;
}

const addressLines = (c: Customer) => [c.address1, c.address2, `${c.city}, ${c.state} ${c.pincode}`].filter(Boolean);

/** Emails for one paid order. Exported for testing. */
export function orderEmails(order: RzpOrder, payment: RzpPayment, c: Customer, cart: PricedCart) {
  const team = {
    subject: `New order ${order.receipt}: ${rupees(cart.total)} – ${c.name}${cart.freeCans ? ` (+${cart.freeCans} free cans)` : ""}`,
    text: [
      `New paid order from the Everiq website`,
      "",
      `Order number: ${order.receipt}`,
      `Razorpay order: ${order.id}`,
      `Razorpay payment: ${payment.id} (${payment.status}${payment.method ? `, ${payment.method}` : ""})`,
      "",
      "ITEMS",
      ...itemLines(cart, true),
      "",
      "DELIVER TO",
      c.name,
      ...addressLines(c),
      `Phone: +91 ${c.phone}`,
      `Email: ${c.email}`,
      "",
      `Received: ${istNow()} IST`,
      `Reply to this email to write to ${c.name} directly.`,
    ].join("\r\n"),
  };
  const customer = {
    subject: `Your Everiq order ${order.receipt}`,
    text: [
      `Hi ${c.name},`,
      "",
      "Thank you for your order. We've received it and your payment.",
      ...(cart.freeCans ? [`Merry Christmas! ${cart.freeCans} free cans have been added to your order.`] : []),
      "The Everiq team will be in touch with you about delivery.",
      "",
      `Order number: ${order.receipt}`,
      "",
      ...itemLines(cart, false),
      "",
      "Delivering to:",
      c.name,
      ...addressLines(c),
      "",
      `Questions about your order? Reply to this email or write to ${ORDER_TO_EMAIL}.`,
      "",
      "The Everiq team",
    ].join("\r\n"),
  };
  return { team, customer };
}

/**
 * Called once a payment is confirmed. Adds the order to the Google Sheet (if set up),
 * emails it (once) and marks it as emailed.
 * Returns ok: false if the order could not be read, the team email failed or the sheet
 * could not be updated, so the webhook asks Razorpay to try again later.
 */
export async function fulfil(orderId: string, payment: RzpPayment): Promise<{ ok: boolean; receipt?: string }> {
  const order = await fetchOrder(orderId);
  const notes = notesOf(order);

  const cart = cartFromNotes(notes);
  const c = customerFromNotes(notes);
  if (!cart) {
    console.error("[order] could not rebuild cart from notes", order.id);
    return { ok: false, receipt: order.receipt };
  }
  const inSheet = await addOrderToSheet(order, payment, c, cart);
  if (notes.emailed === "yes") return { ok: inSheet, receipt: order.receipt };

  console.log("[order] paid", JSON.stringify({ receipt: order.receipt, order: order.id, payment: payment.id, total: cart.total, customer: c, items: cart.lines.map((l) => l.code) }));

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[order] RESEND_API_KEY is not set; order", order.receipt, "was paid but not emailed.");
    return { ok: false, receipt: order.receipt };
  }
  const resend = new Resend(apiKey);
  const mail = orderEmails(order, payment, c, cart);
  const sent = await resend.emails.send({ from: `${FROM_NAME} <${FROM_EMAIL}>`, to: [ORDER_TO_EMAIL], replyTo: c.email, subject: mail.team.subject, text: mail.team.text });
  if (sent.error) {
    console.error("[order] Resend error (team email):", sent.error);
    return { ok: false, receipt: order.receipt };
  }
  try {
    await updateOrderNotes(order.id, { ...notes, emailed: "yes" });
  } catch (e) {
    console.error("[order] could not mark order as emailed:", e);
  }
  try {
    const r = await resend.emails.send({ from: `${FROM_NAME} <${FROM_EMAIL}>`, to: [c.email], replyTo: ORDER_TO_EMAIL, subject: mail.customer.subject, text: mail.customer.text });
    if (r.error) console.error("[order] Resend error (customer email):", r.error);
  } catch (e) {
    console.error("[order] customer email failed:", e);
  }
  return { ok: inSheet, receipt: order.receipt };
}
