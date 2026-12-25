/**
 * Step 2 of paying: Razorpay's window hands the checkout page a payment id and a
 * signature; the page sends them here. We check the signature with the key secret,
 * then ask Razorpay directly that the payment belongs to this order and went through,
 * and only then email the order (see fulfil in src/lib/orders.ts).
 */
import { fulfil } from "@/lib/orders";
import { fetchPayment, paymentSignatureValid } from "@/lib/razorpay";
import { readJson, respond, sameSite } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const id = (v: unknown) => (typeof v === "string" && /^[A-Za-z0-9_]{1,40}$/.test(v) ? v : "");

export async function POST(request: Request) {
  if (!sameSite(request)) return respond(403, { ok: false, error: "origin" });
  const data = await readJson(request, 2048);
  if (!data) return respond(400, { ok: false, error: "bad-request" });

  const orderId = id(data.razorpay_order_id);
  const paymentId = id(data.razorpay_payment_id);
  const signature = typeof data.razorpay_signature === "string" ? data.razorpay_signature.slice(0, 128) : "";
  if (!paymentSignatureValid(orderId, paymentId, signature)) return respond(400, { ok: false, error: "signature" });

  try {
    const payment = await fetchPayment(paymentId);
    if (payment.order_id !== orderId || !["captured", "authorized"].includes(payment.status)) {
      return respond(402, { ok: false, error: "not-paid" });
    }
    const done = await fulfil(orderId, payment);
    // The payment went through either way; if the email or the Google Sheet failed, the
    // webhook retries it (and the Razorpay dashboard has the order), so the customer sees success.
    return respond(200, { ok: true, receipt: done.receipt, fulfilled: done.ok });
  } catch (e) {
    console.error("[checkout] verify failed:", e);
    return respond(502, { ok: false, error: "unavailable" });
  }
}

export function GET() {
  return respond(405, { ok: false, error: "method" });
}
