import type { ReactNode } from "react";
import Script from "next/script";
import SiteHeader, { type NavPath } from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CookieConsent from "./CookieConsent";
import CartDrawer from "./CartDrawer";
import { OfferStrip, OfferPopup } from "./OfferPopup";
import "@/styles/cart.css";
import "@/styles/offer.css";
import "@/styles/fixes.css";

/**
 * The page frame shared by every page (the original BaseLayout):
 * skip link, header, <main>, footer, cart panel, cookie banner and their scripts.
 */
export default function SiteShell({
  current,
  footerRule = true,
  afterFooter,
  children,
}: {
  current?: NavPath;
  footerRule?: boolean;
  afterFooter?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main" data-astro-cid-z4jru4n3="">Skip to content</a>
      <OfferStrip />
      <SiteHeader current={current} />
      <Script src="/scripts/site-header.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
      <main id="main" tabIndex={-1} data-astro-cid-z4jru4n3="">
        {children}
      </main>
      <SiteFooter rule={footerRule} />
      {afterFooter}
      <CartDrawer />
      <OfferPopup />
      <Script src="/scripts/offer.js" strategy="afterInteractive" />
      <Script src="/scripts/cart.js" strategy="afterInteractive" />
      <CookieConsent />
      <Script src="/scripts/cookie-consent.js" strategy="afterInteractive" />
    </>
  );
}
