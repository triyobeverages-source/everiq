import type { CSSProperties } from "react";

export type NavPath = "/" | "/collection/" | "/build-your-box/" | "/everiq-labs/" | "/our-story/" | "/faq/";

/** Site header: logo, desktop nav, compact mini bar and mobile menu. `current` marks the active link. */
export default function SiteHeader({ current }: { current?: NavPath }) {
  return (
    <header className="site-header" data-astro-cid-isef26zo="">
      <div className="brand-row" data-astro-cid-isef26zo="">
        <a href="/" className="brand-link" aria-label="Everiq home" data-astro-cid-isef26zo="">
          <svg viewBox="2166 660.5 289.5 58.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="logo-clip-header">
                <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" />
              </clipPath>
            </defs>
            <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" fill="currentColor" />
            <g clipPath="url(#logo-clip-header)">
              <path d="M3633.3,301.6c4.9-8.3,13.5,4.1,24.6,0.1c11.9-4.3,12.3-6,24.2-1.2c12.4,5,13-6.7,32.3-1.7c10.4,2.7,10.5,3.2,21.5,0.2c11.5-3.2,11.6,6.5,18.9,2.7" transform="matrix(2.20962,0,0,4.11758,-5861.47,-531.974)" fill="#fff" fillOpacity="0.32" fillRule="evenodd" />
            </g>
          </svg>
        </a>
        <a className="order-btn cart-btn order-btn--mobile" href="/checkout/" data-cart-open="" data-astro-cid-isef26zo="">
          Cart
          <span className="cart-btn__count" data-cart-count="" hidden data-astro-cid-isef26zo="" />
          <span className="visually-hidden" data-cart-count-label="" data-astro-cid-isef26zo="" />
        </a>
        <a className="order-btn cart-btn cart-btn--top" href="/checkout/" data-cart-open="" data-astro-cid-isef26zo="">
          Cart
          <span className="cart-btn__count" data-cart-count="" hidden data-astro-cid-isef26zo="" />
          <span className="visually-hidden" data-cart-count-label="" data-astro-cid-isef26zo="" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-toggle="" data-astro-cid-isef26zo="">
          <span className="menu-toggle__bars" aria-hidden="true" data-astro-cid-isef26zo="" />
          <span className="menu-toggle__label" data-astro-cid-isef26zo="">Menu</span>
        </button>
      </div>
      <nav className="primary-nav" aria-label="Primary" data-astro-cid-isef26zo="">
        <ul data-astro-cid-isef26zo="">
          <li data-astro-cid-isef26zo="">
            <a href="/" aria-current={current === "/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">Home</span>
            </a>
          </li>
          <li data-astro-cid-isef26zo="">
            <a href="/collection/" aria-current={current === "/collection/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">Collection</span>
            </a>
          </li>
          <li data-astro-cid-isef26zo="">
            <a href="/build-your-box/" aria-current={current === "/build-your-box/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">Build Your Box</span>
            </a>
          </li>
          <li data-astro-cid-isef26zo="">
            <a href="/everiq-labs/" aria-current={current === "/everiq-labs/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">
                {"Everiq "}
                <span className="visually-hidden">Labs</span>
                <span aria-hidden="true">
                  <span className="tint tint--0">L</span>
                  <span className="tint tint--1">a</span>
                  <span className="tint tint--2">b</span>
                  <span className="tint tint--3">s</span>
                </span>
              </span>
            </a>
          </li>
          <li data-astro-cid-isef26zo="">
            <a href="/our-story/" aria-current={current === "/our-story/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">Our Story</span>
            </a>
          </li>
          <li data-astro-cid-isef26zo="">
            <a href="/faq/" aria-current={current === "/faq/" ? "page" : undefined} data-astro-cid-isef26zo="">
              <span className="nav-word" data-astro-cid-isef26zo="">FAQ</span>
            </a>
          </li>
        </ul>
      </nav>
      <div className="mini-bar" data-mini-bar="" inert data-astro-cid-isef26zo="">
        <a href="/" className="mini-bar__logo" aria-label="Everiq home" data-astro-cid-isef26zo="">
          <svg viewBox="2166 660.5 289.5 58.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="logo-clip-mini">
                <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" />
              </clipPath>
            </defs>
            <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" fill="currentColor" />
            <g clipPath="url(#logo-clip-mini)">
              <path d="M3633.3,301.6c4.9-8.3,13.5,4.1,24.6,0.1c11.9-4.3,12.3-6,24.2-1.2c12.4,5,13-6.7,32.3-1.7c10.4,2.7,10.5,3.2,21.5,0.2c11.5-3.2,11.6,6.5,18.9,2.7" transform="matrix(2.20962,0,0,4.11758,-5861.47,-531.974)" fill="#fff" fillOpacity="0.32" fillRule="evenodd" />
            </g>
          </svg>
        </a>
        <nav aria-label="Primary (compact)" data-astro-cid-isef26zo="">
          <ul data-astro-cid-isef26zo="">
            <li data-astro-cid-isef26zo="">
              <a href="/" aria-current={current === "/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Home</span>
              </a>
            </li>
            <li data-astro-cid-isef26zo="">
              <a href="/collection/" aria-current={current === "/collection/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Collection</span>
              </a>
            </li>
            <li data-astro-cid-isef26zo="">
              <a href="/build-your-box/" aria-current={current === "/build-your-box/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Build Your Box</span>
              </a>
            </li>
            <li data-astro-cid-isef26zo="">
              <a href="/everiq-labs/" aria-current={current === "/everiq-labs/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">
                  {"Everiq "}
                  <span className="visually-hidden">Labs</span>
                  <span aria-hidden="true">
                    <span className="tint tint--0">L</span>
                    <span className="tint tint--1">a</span>
                    <span className="tint tint--2">b</span>
                    <span className="tint tint--3">s</span>
                  </span>
                </span>
              </a>
            </li>
            <li data-astro-cid-isef26zo="">
              <a href="/our-story/" aria-current={current === "/our-story/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Our Story</span>
              </a>
            </li>
            <li data-astro-cid-isef26zo="">
              <a href="/faq/" aria-current={current === "/faq/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">FAQ</span>
              </a>
            </li>
          </ul>
        </nav>
        <a className="order-btn cart-btn" href="/checkout/" data-cart-open="" data-astro-cid-isef26zo="">
          Cart
          <span className="cart-btn__count" data-cart-count="" hidden data-astro-cid-isef26zo="" />
          <span className="visually-hidden" data-cart-count-label="" data-astro-cid-isef26zo="" />
        </a>
      </div>
      <div className="menu-panel" id="site-menu" hidden data-menu-panel="" data-astro-cid-isef26zo="">
        <nav aria-label="Primary (mobile)" data-astro-cid-isef26zo="">
          <ul data-astro-cid-isef26zo="">
            <li style={{ "--i": "0" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/" aria-current={current === "/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Home</span>
              </a>
            </li>
            <li style={{ "--i": "1" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/collection/" aria-current={current === "/collection/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Collection</span>
              </a>
            </li>
            <li style={{ "--i": "2" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/build-your-box/" aria-current={current === "/build-your-box/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Build Your Box</span>
              </a>
            </li>
            <li style={{ "--i": "3" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/everiq-labs/" aria-current={current === "/everiq-labs/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">
                  {"Everiq "}
                  <span className="visually-hidden">Labs</span>
                  <span aria-hidden="true">
                    <span className="tint tint--0">L</span>
                    <span className="tint tint--1">a</span>
                    <span className="tint tint--2">b</span>
                    <span className="tint tint--3">s</span>
                  </span>
                </span>
              </a>
            </li>
            <li style={{ "--i": "4" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/our-story/" aria-current={current === "/our-story/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">Our Story</span>
              </a>
            </li>
            <li style={{ "--i": "5" } as CSSProperties} data-astro-cid-isef26zo="">
              <a href="/faq/" aria-current={current === "/faq/" ? "page" : undefined} data-astro-cid-isef26zo="">
                <span className="nav-word" data-astro-cid-isef26zo="">FAQ</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
