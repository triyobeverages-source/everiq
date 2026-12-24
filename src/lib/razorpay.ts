/**
 * Talks to Razorpay's REST API directly (no SDK needed): create an order, read an order
 * or payment back, update an order's notes, and check Razorpay's signatures.
 *
 * Keys come from Vercel's environment variables only (never from the code or the browser):
 *   RAZORPAY_KEY_ID          rzp_test_… while testing, rzp_live_… when live (this one is public)
 *   RAZORPAY_KEY_SECRET      secret: used to call the API and to check payment signatures
 *   RAZORPAY_WEBHOOK_SECRET  secret you choose when adding the webhook in the Razorpay dashboard
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const API = "https://api.razorpay.com/v1";

export const razorpayKeyId = () => process.env.RAZORPAY_KEY_ID || "";
const keySecret = () => process.env.RAZORPAY_KEY_SECRET || "";
export const razorpayConfigured = () => razorpayKeyId() !== "" && keySecret() !== "";

export type Notes = Record<string, string>;
export type RzpOrder = { id: string; amount: number; amount_paid: number; currency: string; receipt: string; status: string; notes: Notes | unknown[] };
export type RzpPayment = { id: string; order_id: string; amount: number; currency: string; status: string; method?: string; email?: string; contact?: string };

/** A failed Razorpay API call. `status` is Razorpay's HTTP status (401 = keys rejected). */
export class RazorpayError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

async function call<T>(method: "GET" | "POST" | "PATCH", path: string, body?: unknown): Promise<T> {
  const auth = Buffer.from(`${razorpayKeyId()}:${keySecret()}`).toString("base64");
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) throw new RazorpayError(`Razorpay ${method} ${path} failed: ${res.status} ${text.slice(0, 300)}`, res.status);
  return JSON.parse(text) as T;
}

/** amount is in paise (Rs. 1 = 100). */
export const createOrder = (amount: number, receipt: string, notes: Notes) =>
  call<RzpOrder>("POST", "/orders", { amount, currency: "INR", receipt, notes });

export const fetchOrder = (id: string) => call<RzpOrder>("GET", `/orders/${encodeURIComponent(id)}`);
export const fetchPayment = (id: string) => call<RzpPayment>("GET", `/payments/${encodeURIComponent(id)}`);
export const updateOrderNotes = (id: string, notes: Notes) =>
  call<RzpOrder>("PATCH", `/orders/${encodeURIComponent(id)}`, { notes });

/** Razorpay returns notes as [] when there are none. */
export const notesOf = (o: RzpOrder): Notes => (Array.isArray(o.notes) ? {} : (o.notes as Notes));

function safeEqualHex(expected: string, given: string) {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(given, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

/** The signature Checkout hands back after a payment: HMAC-SHA256(order_id|payment_id, key secret). */
export function paymentSignatureValid(orderId: string, paymentId: string, signature: string, secret = keySecret()) {
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}

/** The X-Razorpay-Signature header on a webhook: HMAC-SHA256(raw body, webhook secret). */
export function webhookSignatureValid(rawBody: string, signature: string, secret = process.env.RAZORPAY_WEBHOOK_SECRET || "") {
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}
