import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import "@/styles/contact.css";

export const metadata: Metadata = {
  title: { absolute: "Contact Us — Everiq" },
  description: "Contact Everiq, a brand of Triyo Beverages Pvt. Ltd.: email and WhatsApp for orders, business and customer support, and our registered address in Pune.",
  openGraph: {
    type: "website",
    title: "Contact Us — Everiq",
    description: "Email and WhatsApp for orders, business and customer support, and our registered address in Pune.",
    siteName: "Everiq",
  },
};

/**
 * Contact Us. Every detail here is already published elsewhere on the site
 * (footer, FAQ, Privacy Policy). Phone numbers open WhatsApp, never a call (client rule).
 */
export default function ContactPage() {
  return (
    <SiteShell>
      <section className="ct-intro container" aria-labelledby="ct-title">
        <h1 id="ct-title" className="ct-intro__title">
          Contact us
        </h1>
        <p className="ct-intro__lead">Questions, orders or just a hello. Here&rsquo;s where to find us.</p>
      </section>

      <div className="ct-grid container">
        <section className="ct-card" aria-labelledby="ct-orders">
          <h2 id="ct-orders" className="ct-card__title">
            Orders &amp; business
          </h2>
          <p className="ct-card__text">Your orders, bulk and event orders, distribution and partnerships.</p>
          <ul className="ct-list">
            <li>
              <span className="ct-list__label">Email</span>
              <a href="mailto:business@triyobeverages.com">business@triyobeverages.com</a>
            </li>
            <li>
              <span className="ct-list__label">WhatsApp</span>
              <a href="https://wa.me/917517315517" target="_blank" rel="noopener">
                +91 75173 15517
                <span className="visually-hidden">{" (opens WhatsApp in a new tab)"}</span>
              </a>
            </li>
          </ul>
          <p className="ct-card__more">
            Want to stock or serve Everiq? <a href="/partner/">Partner with us</a>.
          </p>
        </section>

        <section className="ct-card" aria-labelledby="ct-support">
          <h2 id="ct-support" className="ct-card__title">
            Customer support
          </h2>
          <p className="ct-card__text">Something not right with your order or a can? Tell us, with your order number if you have it.</p>
          <ul className="ct-list">
            <li>
              <span className="ct-list__label">Email</span>
              <a href="mailto:care@triyobeverages.com">care@triyobeverages.com</a>
            </li>
            <li>
              <span className="ct-list__label">WhatsApp</span>
              <a href="https://wa.me/918140493862" target="_blank" rel="noopener">
                +91 81404 93862
                <span className="visually-hidden">{" (opens WhatsApp in a new tab)"}</span>
              </a>
            </li>
          </ul>
          <p className="ct-card__more">
            Quick answers might already be in our <a href="/faq/">FAQ</a>.
          </p>
        </section>

        <section className="ct-card" aria-labelledby="ct-company">
          <h2 id="ct-company" className="ct-card__title">
            Company
          </h2>
          <p className="ct-card__text">Everiq is a brand owned and operated by Triyo Beverages Pvt. Ltd.</p>
          <ul className="ct-list">
            <li>
              <span className="ct-list__label">Registered address</span>
              <address>
                FNO E/1, PL No 97, G Block, Ganraj Mauli, Co. Op. Soc, Chinchwad East, Pune, Pune City, Maharashtra-411019 (India)
              </address>
            </li>
            <li>
              <span className="ct-list__label">Grievance officer</span>
              <span>
                Mr. Archit Kore, <a href="mailto:care@triyobeverages.com">care@triyobeverages.com</a>
              </span>
            </li>
            <li>
              <span className="ct-list__label">Instagram</span>
              <a href="https://www.instagram.com/drink.everiq/" target="_blank" rel="noopener">
                @drink.everiq
                <span className="visually-hidden">{" (opens in a new tab)"}</span>
              </a>
            </li>
          </ul>
          <p className="ct-card__more">
            How we handle your information: <a href="/privacy-policy/">Privacy Policy</a>.
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
