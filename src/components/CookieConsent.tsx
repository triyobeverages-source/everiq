/** Cookie banner markup. Behaviour lives in /public/scripts/cookie-consent.js (loaded by SiteShell). */
export default function CookieConsent() {
  return (
    <div className="cc" data-cc="" hidden data-astro-cid-kancldto="">
      <section className="cc__card" role="dialog" aria-modal="false" aria-labelledby="cc-title" aria-describedby="cc-text" data-astro-cid-kancldto="">
        <h2 id="cc-title" className="cc__title" data-astro-cid-kancldto="">Cookies, thoughtfully used</h2>
        <p id="cc-text" className="cc__text" data-astro-cid-kancldto="">
          {"We use essential cookies to keep the site working. With your permission, we'd also like to use analytics cookies to understand how the site is used, so we can improve it. Read more in our "}
          <a href="/privacy-policy/#cookies" data-astro-cid-kancldto="">Privacy Policy</a>
          .
        </p>
        <form className="cc__prefs" data-cc-prefs="" hidden data-astro-cid-kancldto="">
          <fieldset data-astro-cid-kancldto="">
            <legend className="visually-hidden" data-astro-cid-kancldto="">Cookie categories</legend>
            <label className="cc__opt" data-astro-cid-kancldto="">
              <input type="checkbox" defaultChecked disabled data-astro-cid-kancldto="" />
              <span className="cc__switch" aria-hidden="true" data-astro-cid-kancldto="" />
              <span className="cc__opt-text" data-astro-cid-kancldto="">
                <strong data-astro-cid-kancldto="">Essential</strong>
                <span data-astro-cid-kancldto="">Needed for the site to work. Always on.</span>
              </span>
            </label>
            <label className="cc__opt" data-astro-cid-kancldto="">
              <input type="checkbox" name="analytics" data-cc-analytics="" data-astro-cid-kancldto="" />
              <span className="cc__switch" aria-hidden="true" data-astro-cid-kancldto="" />
              <span className="cc__opt-text" data-astro-cid-kancldto="">
                <strong data-astro-cid-kancldto="">Analytics</strong>
                <span data-astro-cid-kancldto="">Helps us understand visits and improve the site.</span>
              </span>
            </label>
          </fieldset>
        </form>
        <div className="cc__actions" data-cc-main="" data-astro-cid-kancldto="">
          <button type="button" className="cc__btn cc__btn--solid" data-cc-accept="" data-astro-cid-kancldto="">
            Accept all
          </button>
          <button type="button" className="cc__btn" data-cc-reject="" data-astro-cid-kancldto="">Reject all</button>
          <button type="button" className="cc__link" data-cc-choose="" aria-expanded="false" data-astro-cid-kancldto="">
            Choose
          </button>
        </div>
        <div className="cc__actions" data-cc-save-row="" hidden data-astro-cid-kancldto="">
          <button type="button" className="cc__btn cc__btn--solid" data-cc-save="" data-astro-cid-kancldto="">
            Save my choices
          </button>
          <button type="button" className="cc__btn" data-cc-accept="" data-astro-cid-kancldto="">Accept all</button>
        </div>
      </section>
    </div>
  );
}
