/**
 * Step 1 of paying: the checkout page sends the cart and the delivery details.
 * The cart is re-priced here from src/lib/shop.ts (the browser's prices are ignored),
 * a Razorpay order is created for that exact amount, and the checkout page gets back
 * what it needs to open Razorpay's payment window.
 */
import { priceCart } from "@/lib/shop";
import { checkCustomer, newOrderNumber, toNotes } from "@/lib/orders";
import { createOrder, razorpayConfigured, razorpayKeyId, RazorpayError } from "@/lib/razorpay";
import { rateLimiter, readJson, respond, sameSite } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allow = rateLimiter(10, 600); // 10 checkout attempts per visitor per 10 minutes

export async function POST(request: Request) {
  if (!sameSite(request)) return respond(403, { ok: false, error: "origin" });
  const data = await readJson(request);
  if (!data) return respond(400, { ok: false, error: "bad-request" });

  const cart = priceCart(data.cart);
  if (!cart) return respond(422, { ok: false, error: "cart" });
  const { customer, errors } = checkCustomer(data.customer);
  if (Object.keys(errors).length) return respond(422, { ok: false, error: "invalid", fields: errors });

  if (!razorpayConfigured()) {
    console.error("[checkout] RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are not set.");
    return respond(503, { ok: false, error: "payments-off" });
  }
  if (!allow(request)) return respond(429, { ok: false, error: "rate" });

  const receipt = newOrderNumber();
  try {
    const order = await createOrder(cart.total * 100, receipt, toNotes(customer, cart));
    return respond(200, {
      ok: true,
      keyId: razorpayKeyId(),
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt,
      total: cart.total,
      prefill: { name: customer.name, email: customer.email, contact: `+91${customer.phone}` },
    });
  } catch (e) {
    if (e instanceof RazorpayError && e.status === 401) {
      console.error(
        "[checkout] Razorpay rejected the API keys (401). Check that RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel are a matching pair from the same mode (both test or both live), with no spaces, then redeploy.",
      );
      return respond(503, { ok: false, error: "payments-off" });
    }
    console.error("[checkout] could not create Razorpay order:", e);
    return respond(502, { ok: false, error: "unavailable" });
  }
}

export function GET() {
  return respond(405, { ok: false, error: "method" });
}
