import type { ReactNode } from "react";
import Script from "next/script";
import SiteHeader, { type NavPath } from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CookieConsent from "./CookieConsent";

/**
 * The page frame shared by every page (the original BaseLayout):
 * skip link, header, <main>, footer, cookie banner and their scripts.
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
      <SiteHeader current={current} />
      <Script src="/scripts/site-header.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
      <main id="main" tabIndex={-1} data-astro-cid-z4jru4n3="">
        {children}
      </main>
      <SiteFooter rule={footerRule} />
      {afterFooter}
      <CookieConsent />
      <Script src="/scripts/cookie-consent.js" strategy="afterInteractive" />
    </>
  );
}
