/**
 * Razorpay calls this after a payment, even if the customer closed the browser before
 * the checkout page could confirm it. Set it up in the Razorpay dashboard:
 *   Settings → Webhooks → Add new webhook
 *   URL:     https://www.triyobeverages.com/api/razorpay/webhook/
 *   Secret:  any long random text; put the same text in Vercel as RAZORPAY_WEBHOOK_SECRET
 *   Events:  payment.captured
 * The order is emailed only once, whichever of this and /api/checkout/verify runs first.
 */
import { fulfil } from "@/lib/orders";
import { webhookSignatureValid, type RzpPayment } from "@/lib/razorpay";
import { respond } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const raw = (await request.text()).slice(0, 65536);
  if (!webhookSignatureValid(raw, request.headers.get("x-razorpay-signature") || "")) {
    return respond(401, { ok: false, error: "signature" });
  }
  let event: { event?: string; payload?: { payment?: { entity?: RzpPayment } } };
  try {
    event = JSON.parse(raw);
  } catch {
    return respond(400, { ok: false, error: "bad-request" });
  }
  const payment = event.payload?.payment?.entity;
  if (event.event !== "payment.captured" || !payment?.order_id) return respond(200, { ok: true, ignored: true });

  try {
    const done = await fulfil(payment.order_id, payment);
    // A non-2xx answer makes Razorpay retry later, which is what we want if the email failed.
    return respond(done.ok ? 200 : 500, { ok: done.ok });
  } catch (e) {
    console.error("[webhook] failed:", e);
    return respond(500, { ok: false });
  }
}
