/** Site footer. The home page uses it without the top rule. */
export default function SiteFooter({ rule = true }: { rule?: boolean }) {
  return (
    <footer className={rule ? "site-footer site-footer--rule" : "site-footer"} data-astro-cid-oenwriqq="">
      <div className="footer-grid container" data-astro-cid-oenwriqq="">
        <div className="footer-intro" data-astro-cid-oenwriqq="">
          <a className="footer-logo" href="/" aria-label="Everiq home" data-astro-cid-oenwriqq="">
            <svg viewBox="2166 660.5 289.5 58.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <defs>
                <clipPath id="logo-clip-footer-intro">
                  <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" />
                </clipPath>
              </defs>
              <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" fill="currentColor" />
              <g clipPath="url(#logo-clip-footer-intro)">
                <path d="M3633.3,301.6c4.9-8.3,13.5,4.1,24.6,0.1c11.9-4.3,12.3-6,24.2-1.2c12.4,5,13-6.7,32.3-1.7c10.4,2.7,10.5,3.2,21.5,0.2c11.5-3.2,11.6,6.5,18.9,2.7" transform="matrix(2.20962,0,0,4.11758,-5861.47,-531.974)" fill="#fff" fillOpacity="0.32" fillRule="evenodd" />
              </g>
            </svg>
          </a>
          <p className="footer-tagline" data-astro-cid-oenwriqq="">Perfectly Balanced, Thoughtfully Made</p>
        </div>
        <nav className="footer-col" aria-label="Explore" data-astro-cid-oenwriqq="">
          <h2 className="t-label" data-astro-cid-oenwriqq="">Explore</h2>
          <ul data-astro-cid-oenwriqq="">
            <li data-astro-cid-oenwriqq=""><a href="/collection/" data-astro-cid-oenwriqq="">The Collection</a></li>
            <li data-astro-cid-oenwriqq=""><a href="/build-your-box/" data-astro-cid-oenwriqq="">Build Your Box</a></li>
            <li data-astro-cid-oenwriqq=""><a href="/everiq-labs/" data-astro-cid-oenwriqq="">Everiq Labs</a></li>
            <li data-astro-cid-oenwriqq=""><a href="/our-story/" data-astro-cid-oenwriqq="">Our Story</a></li>
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Help" data-astro-cid-oenwriqq="">
          <h2 className="t-label" data-astro-cid-oenwriqq="">Help</h2>
          <ul data-astro-cid-oenwriqq="">
            <li data-astro-cid-oenwriqq=""><a href="/faq/" data-astro-cid-oenwriqq="">FAQ</a></li>
            <li data-astro-cid-oenwriqq=""><a href="/partner/" data-astro-cid-oenwriqq="">Partner With Us</a></li>
            <li data-astro-cid-oenwriqq=""><a href="/contact/" data-astro-cid-oenwriqq="">Contact Us</a></li>
          </ul>
        </nav>
        <div className="footer-col" data-astro-cid-oenwriqq="">
          <h2 className="t-label" data-astro-cid-oenwriqq="">Say hello</h2>
          <div className="contact-groups" data-astro-cid-oenwriqq="">
            <div data-astro-cid-oenwriqq="">
              <h3 className="contact-head" data-astro-cid-oenwriqq="">For business</h3>
              <ul data-astro-cid-oenwriqq="">
                <li data-astro-cid-oenwriqq="">
                  <a href="mailto:business@triyobeverages.com" data-astro-cid-oenwriqq="">business@triyobeverages.com</a>
                </li>
                <li data-astro-cid-oenwriqq="">
                  <a href="https://wa.me/917517315517" target="_blank" rel="noopener" data-astro-cid-oenwriqq="">
                    +91 75173 15517
                    <span className="visually-hidden" data-astro-cid-oenwriqq="">{" on WhatsApp (opens in a new tab)"}</span>
                  </a>
                </li>
              </ul>
            </div>
            <div data-astro-cid-oenwriqq="">
              <h3 className="contact-head" data-astro-cid-oenwriqq="">For support</h3>
              <ul data-astro-cid-oenwriqq="">
                <li data-astro-cid-oenwriqq="">
                  <a href="mailto:care@triyobeverages.com" data-astro-cid-oenwriqq="">care@triyobeverages.com</a>
                </li>
                <li data-astro-cid-oenwriqq="">
                  <a href="https://wa.me/918140493862" target="_blank" rel="noopener" data-astro-cid-oenwriqq="">
                    +91 81404 93862
                    <span className="visually-hidden" data-astro-cid-oenwriqq="">{" on WhatsApp (opens in a new tab)"}</span>
                  </a>
                </li>
              </ul>
            </div>
            <a className="social" href="https://www.instagram.com/drink.everiq/" target="_blank" rel="noopener" aria-label="Everiq on Instagram, @drink.everiq (opens in a new tab)" data-astro-cid-oenwriqq="">
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-oenwriqq="">
                <rect x="3" y="3" width="18" height="18" rx="5" data-astro-cid-oenwriqq="" />
                <circle cx="12" cy="12" r="4.2" data-astro-cid-oenwriqq="" />
                <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" data-astro-cid-oenwriqq="" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-legal" data-astro-cid-oenwriqq="">
        <p data-astro-cid-oenwriqq="">© 2026 Triyo Beverages Private Limited. All rights reserved.</p>
        <ul className="footer-legal__links" data-astro-cid-oenwriqq="">
          <li data-astro-cid-oenwriqq=""><a href="/privacy-policy/" data-astro-cid-oenwriqq="">Privacy Policy</a></li>
          <li data-astro-cid-oenwriqq=""><a href="/contact/" data-astro-cid-oenwriqq="">Contact Us</a></li>
          <li data-astro-cid-oenwriqq="">
            <button type="button" className="footer-legal__btn" data-cookie-prefs="" data-astro-cid-oenwriqq="">
              Cookie preferences
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
