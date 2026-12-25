import { OFFER } from "@/lib/shop";

/**
 * Christmas offer: a slim strip above the header on every page, and a popup shown once
 * per visit. Both start hidden and are shown by /scripts/offer.js only while the offer is
 * running (OFFER.endsAt in src/lib/shop.ts), so they disappear on their own when it ends.
 */
export function OfferStrip() {
  return (
    <div className="offer-strip" data-offer-strip="" data-ends={OFFER.endsAt} hidden>
      <p>
        <strong>Christmas offer:</strong> Buy 6, get 2 FREE <span aria-hidden="true">·</span> Buy 12, get 6 FREE{" "}
        <button type="button" className="offer-strip__more" data-offer-open="">
          See details
        </button>
      </p>
    </div>
  );
}

export function OfferPopup() {
  return (
    <div className="offer-pop" data-offer-pop="" data-ends={OFFER.endsAt} hidden>
      <div className="offer-pop__scrim" data-offer-close="" />
      <section className="offer-pop__card" role="dialog" aria-modal="true" aria-labelledby="offer-title" tabIndex={-1}>
        <button type="button" className="offer-pop__close" data-offer-close="" aria-label="Close the Christmas offer">
          <span aria-hidden="true">×</span>
        </button>
        <p className="offer-pop__eyebrow">A Christmas gift from Everiq</p>
        <h2 id="offer-title" className="offer-pop__title">
          Free cans, on us
        </h2>
        <ul className="offer-pop__deals">
          <li>
            <span className="offer-pop__buy">Buy 6</span>
            <span className="offer-pop__get">get 2 FREE</span>
          </li>
          <li>
            <span className="offer-pop__buy">Buy 12</span>
            <span className="offer-pop__get">get 6 FREE</span>
          </li>
        </ul>
        <p className="offer-pop__small">
          On every pack or mix box of 6 or 12 cans. The free cans are added to your order automatically, and our team picks
          their flavours. Offer ends 31 December 2026, 11:59 pm.
        </p>
        <div className="offer-pop__actions">
          <a className="offer-pop__btn offer-pop__btn--solid" href="/collection/">
            Shop the Collection
          </a>
          <a className="offer-pop__btn" href="/build-your-box/">
            Build a mix box
          </a>
        </div>
      </section>
    </div>
  );
}
