import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import form from "@/data/partner-form.json";

export const metadata: Metadata = {
  title: { absolute: "Checkout — Everiq" },
  description: "Check your Everiq order, add your delivery details and pay securely with Razorpay.",
  robots: { index: false, follow: false },
};

/**
 * Checkout: the cart (from /scripts/cart.js), delivery details, then Razorpay's payment
 * window. Run by /scripts/checkout.js; the server side is /api/checkout/order and /verify.
 */
export default function CheckoutPage() {
  return (
    <SiteShell>
      <div className="checkout" data-checkout="">
        <h1 className="checkout__title">Checkout</h1>
        <p className="checkout__lead">Delivery is free. Payments are handled securely by Razorpay.</p>

        <div className="checkout__empty" data-checkout-empty="" hidden>
          <p>Your cart is empty.</p>
          <p>
            <a href="/collection/">Pick a flavour</a> or <a href="/build-your-box/">build a mix box</a>.
          </p>
        </div>

        <noscript>
          <p className="checkout__message">Checkout needs JavaScript. Please turn it on to place your order.</p>
        </noscript>

        <div className="checkout__grid" data-checkout-grid="" hidden>
          <form className="checkout__form" data-checkout-form="" noValidate>
            <h2 className="checkout__h">Delivery details</h2>
            <div className="checkout__fields">
              <div className="field field--wide">
                <label htmlFor="co-name">Full name</label>
                <input id="co-name" name="name" autoComplete="name" required maxLength={100} />
                <p className="field__error" id="co-name-error" />
              </div>
              <div className="field">
                <label htmlFor="co-email">Email</label>
                <input id="co-email" name="email" type="email" autoComplete="email" required maxLength={120} />
                <p className="field__error" id="co-email-error" />
              </div>
              <div className="field">
                <label htmlFor="co-phone">Mobile number</label>
                <div className="field__phone">
                  <span aria-hidden="true">+91</span>
                  <input id="co-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={14} aria-describedby="co-phone-error" />
                </div>
                <p className="field__error" id="co-phone-error" />
              </div>
              <div className="field field--wide">
                <label htmlFor="co-address1">Flat, house, building, street</label>
                <input id="co-address1" name="address1" autoComplete="address-line1" required maxLength={200} />
                <p className="field__error" id="co-address1-error" />
              </div>
              <div className="field field--wide">
                <label htmlFor="co-address2">
                  Area, landmark <span className="opt">(optional)</span>
                </label>
                <input id="co-address2" name="address2" autoComplete="address-line2" maxLength={200} />
                <p className="field__error" id="co-address2-error" />
              </div>
              <div className="field">
                <label htmlFor="co-city">City</label>
                <input id="co-city" name="city" autoComplete="address-level2" required maxLength={60} />
                <p className="field__error" id="co-city-error" />
              </div>
              <div className="field">
                <label htmlFor="co-pincode">PIN code</label>
                <input id="co-pincode" name="pincode" inputMode="numeric" autoComplete="postal-code" required maxLength={6} />
                <p className="field__error" id="co-pincode-error" />
              </div>
              <div className="field field--wide">
                <label htmlFor="co-state">State</label>
                <select id="co-state" name="state" autoComplete="address-level1" required defaultValue="">
                  <option value="" disabled>
                    Choose your state
                  </option>
                  {form.indianStates.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <p className="field__error" id="co-state-error" />
              </div>
            </div>
          </form>

          <section className="checkout__summary" aria-labelledby="co-summary">
            <h2 className="checkout__h" id="co-summary">
              Your order
            </h2>
            <ul className="cart__lines checkout__lines" data-checkout-lines="" style={{ padding: 0 }} />
            <a className="checkout__edit" href="/checkout/" data-cart-open="">
              Edit cart
            </a>
            <dl className="checkout__sums">
              <div>
                <dt>Subtotal</dt>
                <dd data-checkout-subtotal="">Rs. 0</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>Free</dd>
              </div>
              <div className="checkout__total">
                <dt>Total</dt>
                <dd data-checkout-total="">Rs. 0</dd>
              </div>
            </dl>
            <p className="offer-note" data-checkout-offer="" hidden />
            <button type="button" className="checkout__pay" data-checkout-pay="">
              Pay securely
            </button>
            <p className="checkout__note">
              {"By paying you agree to us using your details to deliver your order, as set out in our "}
              <a href="/privacy-policy/">Privacy Policy</a>.
            </p>
            <p className="checkout__message" data-checkout-message="" role="alert" hidden />
          </section>
        </div>
      </div>
      <Script src="/scripts/checkout.js" strategy="afterInteractive" />
    </SiteShell>
  );
}
