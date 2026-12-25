import { PRODUCTS, PACK_SIZES, BOX_SIZES, MAX_QTY, MAX_LINES, OFFER, OUT_OF_STOCK } from "@/lib/shop";

/**
 * The cart panel that slides in from the right on every page. It is filled and run by
 * /scripts/cart.js, which keeps the cart in this browser (localStorage "everiq-cart").
 * Prices shown here come from src/lib/shop.ts; the server re-prices everything at checkout.
 */
export default function CartDrawer() {
  const catalog = JSON.stringify({
    products: Object.fromEntries(Object.entries(PRODUCTS).map(([slug, p]) => [slug, { name: p.name, price: p.price }])),
    packs: PACK_SIZES,
    boxes: BOX_SIZES,
    maxQty: MAX_QTY,
    maxLines: MAX_LINES,
    offer: OFFER,
    outOfStock: OUT_OF_STOCK,
  });
  return (
    <div className="cart" data-cart="" data-catalog={catalog} hidden>
      <div className="cart__scrim" data-cart-close="" />
      <aside className="cart__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabIndex={-1}>
        <header className="cart__head">
          <h2 id="cart-title" className="cart__title">Your cart</h2>
          <button type="button" className="cart__close" data-cart-close="" aria-label="Close cart">
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <p className="cart__added" data-cart-added="" role="status" aria-live="polite" />
        <ul className="cart__lines" data-cart-lines="" />
        <div className="cart__empty" data-cart-empty="">
          <p>Your cart is empty.</p>
          <p>
            <a href="/collection/">Pick a flavour</a> or <a href="/build-your-box/">build a mix box</a>.
          </p>
        </div>
        <footer className="cart__foot" data-cart-foot="">
          <dl className="cart__sums">
            <div>
              <dt>Subtotal</dt>
              <dd data-cart-subtotal="">Rs. 0</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Free</dd>
            </div>
            <div className="cart__total">
              <dt>Total</dt>
              <dd data-cart-total="">Rs. 0</dd>
            </div>
          </dl>
          <p className="offer-note" data-cart-offer="" hidden />
          <a className="cart__checkout" href="/checkout/">Checkout</a>
        </footer>
      </aside>
    </div>
  );
}
