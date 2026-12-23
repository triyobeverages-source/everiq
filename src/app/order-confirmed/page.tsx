import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: { absolute: "Thank you for your order — Everiq" },
  description: "Your Everiq order has been received.",
  robots: { index: false, follow: false },
};

/** Shown after a confirmed payment. The order number comes from ?order= in the address. */
export default function OrderConfirmedPage() {
  return (
    <SiteShell>
      <div className="done">
        <h1 className="done__title">Thank you! Your order is in.</h1>
        <p className="done__ref" data-order-ref="" hidden />
        <div className="done__body">
          <p>We&rsquo;ve received your order and your payment, and we&rsquo;ve emailed you a confirmation.</p>
          <p>The Everiq team will be in touch with you about delivery.</p>
          <p>
            {"Questions about your order? Write to "}
            <a href="mailto:business@triyobeverages.com">business@triyobeverages.com</a>
            {" with your order number."}
          </p>
        </div>
        <a className="done__cta" href="/everiq-labs/">
          Find a recipe to try
        </a>
      </div>
      <Script src="/scripts/order-confirmed.js" strategy="afterInteractive" />
    </SiteShell>
  );
}
