import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import "@/styles/collection.css";

export const metadata: Metadata = {
  title: { absolute: "The Collection — Everiq" },
  description: "Everiq Plain & Simple, Sugar Free and Pink Grapefruit Tonic Water, and Ginger Ale The Original. 250 mL cans.",
  openGraph: {
    type: "website",
    title: "The Collection — Everiq",
    description: "Everiq Plain & Simple, Sugar Free and Pink Grapefruit Tonic Water, and Ginger Ale The Original. 250 mL cans.",
    siteName: "Everiq",
  },
};

export default function CollectionPage() {
  return (
    <SiteShell current="/collection/">
      <h1 className="visually-hidden">The Collection</h1>
      <section id="plain-and-simple" className="band" data-product="plain-and-simple" aria-labelledby="band-plain-and-simple" data-astro-cid-yryy6k5j="">
        <div className="band__inner" data-astro-cid-yryy6k5j="">
          <div className="band__info" data-astro-cid-yryy6k5j="">
            <p className="band__range t-label" data-astro-cid-yryy6k5j="">Tonic Water</p>
            <h2 id="band-plain-and-simple" className="band__name" data-astro-cid-yryy6k5j="">{"Plain & Simple"}</h2>
            <p className="band__descriptors" data-astro-cid-yryy6k5j="">{"Clean & Classic · Pure"}</p>
            <p className="band__price" data-astro-cid-yryy6k5j="">Rs. 60/can – 250ml</p>
            <div className="order" data-order="" data-price="60" data-links={"{\"6\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%206%20cans%20of%20Plain%20%26%20Simple%20Tonic%20Water.%0ATotal%3A%20Rs.%20360%20(6%20cans%20%C3%97%20Rs.%2060)\",\"8\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%208%20cans%20of%20Plain%20%26%20Simple%20Tonic%20Water.%0ATotal%3A%20Rs.%20480%20(8%20cans%20%C3%97%20Rs.%2060)\",\"12\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2012%20cans%20of%20Plain%20%26%20Simple%20Tonic%20Water.%0ATotal%3A%20Rs.%20720%20(12%20cans%20%C3%97%20Rs.%2060)\",\"16\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2016%20cans%20of%20Plain%20%26%20Simple%20Tonic%20Water.%0ATotal%3A%20Rs.%20960%20(16%20cans%20%C3%97%20Rs.%2060)\",\"24\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2024%20cans%20of%20Plain%20%26%20Simple%20Tonic%20Water.%0ATotal%3A%20Rs.%201440%20(24%20cans%20%C3%97%20Rs.%2060)\"}"} data-astro-cid-yryy6k5j="">
              <label className="order__qty" data-astro-cid-yryy6k5j="">
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">{"Quantity of Plain & Simple Tonic Water"}</span>
                <select data-qty="" data-astro-cid-yryy6k5j="" defaultValue="">
                  <option value="" disabled data-astro-cid-yryy6k5j="">Choose quantity</option>
                  <option value="6" data-astro-cid-yryy6k5j="">6 cans</option>
                  <option value="8" data-astro-cid-yryy6k5j="">8 cans</option>
                  <option value="12" data-astro-cid-yryy6k5j="">12 cans</option>
                  <option value="16" data-astro-cid-yryy6k5j="">16 cans</option>
                  <option value="24" data-astro-cid-yryy6k5j="">24 cans</option>
                </select>
              </label>
              <p className="order__total" data-total="" aria-live="polite" data-astro-cid-yryy6k5j="">Pick how many cans</p>
              <a className="band__order" data-order-btn="" aria-disabled="true" target="_blank" rel="noopener" data-astro-cid-yryy6k5j="">
                Order on WhatsApp
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">
                  {": Plain & Simple Tonic Water (opens in a new tab)"}
                </span>
              </a>
            </div>
            <div className="visually-hidden" data-astro-cid-yryy6k5j="">
              <p className="facts__type" data-astro-cid-yryy6k5j="">Contains Quinine • Non Alcoholic Carbonated Beverage</p>
              <p data-astro-cid-yryy6k5j="">
                <strong data-astro-cid-yryy6k5j="">Ingredients:</strong>
                {" Treated Water, Carbon Dioxide, Sugar, Acidity Regulator (Citric Acid [INS 330]), Flavouring Substances (Natural and Nature Identical), Quinine, Preservative (Sodium Benzoate [INS 211])."}
              </p>
              <table data-astro-cid-yryy6k5j="">
                <caption data-astro-cid-yryy6k5j="">
                  Nutrition information (approximate values). Serving size 250 ml, 1 serving per pack.
                </caption>
                <thead data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="col" data-astro-cid-yryy6k5j="">Nutrient</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">Per 100 ml</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">%RDA* per serve</th>
                  </tr>
                </thead>
                <tbody data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Energy</th>
                    <td data-astro-cid-yryy6k5j="">32.8 kcal</td>
                    <td data-astro-cid-yryy6k5j="">3.9%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Saturated Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Trans Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Cholesterol</th>
                    <td data-astro-cid-yryy6k5j="">0.0 mg</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Sodium</th>
                    <td data-astro-cid-yryy6k5j="">40 mg</td>
                    <td data-astro-cid-yryy6k5j="">5%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Carbohydrates</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Added Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">41.43%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Protein</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                </tbody>
              </table>
              <p className="facts__small" data-astro-cid-yryy6k5j="">
                {"*Based on a 2000 kcal diet. Store in a cool, dry & hygienic place, away from direct sunlight. Once opened, consume completely. Best served chilled."}
              </p>
            </div>
          </div>
          <div className="band__stage-wrap" data-astro-cid-yryy6k5j="">
            <div className="stage" data-magnifier="" data-zoom="2.6" style={{ aspectRatio: "3040 / 2276" } as CSSProperties} data-astro-cid-yryy6k5j="">
              <img src="/_astro/plain-and-simple._QACg3RM_ZM2Tio.webp" srcSet="/_astro/plain-and-simple._QACg3RM_1Uc2e5.webp 600w, /_astro/plain-and-simple._QACg3RM_Z19CYBo.webp 900w, /_astro/plain-and-simple._QACg3RM_Z28EASL.webp 1200w, /_astro/plain-and-simple._QACg3RM_Z1IMCea.webp 1600w" alt={"The full Plain & Simple Tonic Water can label, laid flat: nutrition information, ingredients and maker details."} sizes="(max-width: 899px) 92vw, 62vw" loading="eager" data-astro-cid-yryy6k5j="true" decoding="async" width="3040" height="2276" className="stage__label" />
              <img src="/_astro/plain-and-simple.DyWiwAmT_x7Ph.webp" srcSet="/_astro/plain-and-simple.DyWiwAmT_Z1rc9K1.webp 160w, /_astro/plain-and-simple.DyWiwAmT_2qfll3.webp 240w, /_astro/plain-and-simple.DyWiwAmT_Z1yIdA6.webp 320w, /_astro/plain-and-simple.DyWiwAmT_Z2rRdp2.webp 440w" alt={"Plain & Simple Tonic Water can, 250 mL"} sizes="(max-width: 899px) 30vw, 20vw" style={{ width: "34.45%", height: "118%", left: "32.77%", top: "-9%" } as CSSProperties} loading="eager" data-astro-cid-yryy6k5j="true" decoding="async" width="1276" height="3272" className="stage__can" />
              <div className="lens" aria-hidden="true" hidden data-astro-cid-yryy6k5j="">
                <div className="lens__layer" data-src-label="/_astro/plain-and-simple._QACg3RM_2nddgD.webp" data-src-can="/_astro/plain-and-simple.DyWiwAmT_Z2mcGd1.webp" data-astro-cid-yryy6k5j="">
                  <img className="lens__label" alt="" data-astro-cid-yryy6k5j="" />
                  <img className="lens__can" alt="" style={{ width: "34.45%", height: "118%", left: "32.77%", top: "-9%" } as CSSProperties} data-astro-cid-yryy6k5j="" />
                </div>
              </div>
            </div>
            <p className="band__hint t-label" aria-hidden="true" data-astro-cid-yryy6k5j="">
              <span className="hint--hover" data-astro-cid-yryy6k5j="">Hover over the label to read it up close</span>
              <span className="hint--touch" data-astro-cid-yryy6k5j="">Tap the label to read it up close</span>
            </p>
          </div>
          <div className="sitter" data-sitter="" data-max-h="310" hidden aria-hidden="true" data-astro-cid-6544wacv="">
            <svg className="sitter__svg" viewBox="30 160 340 312" data-activity="adjusting his sunglasses and crossing his legs" data-astro-cid-6544wacv="">
              <ellipse className="sitter__shadow" data-shadow="" cx="190" cy="468" rx="120" ry="8" data-astro-cid-6544wacv="" />
              <g className="character" data-figure="" data-astro-cid-6544wacv="">
                <clipPath id="sit-plain-and-simple-floor"><rect x="-300" y="-200" width="900" height="670" /></clipPath>
                <g clipPath="url(#sit-plain-and-simple-floor)">
                  <g transform="translate(0 146)">
                    <g transform="rotate(-16 101 300) rotate(52 84 168)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#205b9b" d="M72 160 Q86 154 96 162 L96 252 L74 254 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M77 252 L93 251 L90 318 L80 318 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M78 313 L92 312 Q96 321 95 332 Q93 341 84 342 Q76 339 76 330 Q76 321 78 313 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M82 331 L82 339 M88 331 L89 340" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#205b9b" d="M72 160 Q86 154 96 162 L96 252 L74 254 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M77 252 L93 251 L90 318 L80 318 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M78 313 L92 312 Q96 321 95 332 Q93 341 84 342 Q76 339 76 330 Q76 321 78 313 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M82 331 L82 339 M88 331 L89 340" />
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-plain-and-simple-leg-back-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
                      <clipPath id="sit-plain-and-simple-leg-back-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="169.5" cy="269.47" r="14" fill="#8db8db" />
                      <g transform="translate(68.5 -105.53) rotate(-56.96 101 375)">
                        <g clipPath="url(#sit-plain-and-simple-leg-back-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#8db8db" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#8db8db" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-114.02 101 300)">
                        <g clipPath="url(#sit-plain-and-simple-leg-back-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#8db8db" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#8db8db" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-plain-and-simple-leg-front-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
                      <clipPath id="sit-plain-and-simple-leg-front-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="175.39" cy="290.43" r="14" fill="#a9cde8" />
                      <g transform="translate(74.39 -84.57) rotate(-71.95 101 375)">
                        <g clipPath="url(#sit-plain-and-simple-leg-front-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#a9cde8" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#a9cde8" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-97.33 101 300)">
                        <g clipPath="url(#sit-plain-and-simple-leg-front-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#a9cde8" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#a9cde8" d="M88 292 L114 292 L119 416 L91 418 Z" />
                            {"\n  "}
                            <path fill="#edf8fd" d="M89 410 L120 408 L121 426 L88 428 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M89 418 L121 416" />
                            {"\n  "}
                            <path fill="#b67c55" d="M96 427 L111 426 L111 444 L97 444 Z" />
                            {"\n  "}
                            <path fill="#ffffff" d="M90 443 Q101 438 113 442 L132 450 Q142 454 140 464 L88 464 Q85 452 90 443 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M87 457 L141 457" />
                          </g>
                        </g>
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" dur="8s" repeatCount="indefinite" values="0 101 300; 0 101 300; -7 101 300; -4.5 101 300; -4.5 101 300; -7 101 300; 0 101 300" keyTimes="0; 0.5; 0.58; 0.63; 0.88; 0.93; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; 0 0 1 1; .4 0 .6 1; .45 0 .3 1" />
                    </g>
                    <g transform="rotate(-16 101 300) rotate(0 104 300)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#b67c55" d="M95 122 L112 122 L113 154 L94 154 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M66 160 Q100 144 136 156 L148 204 L152 330 Q108 340 62 331 L64 214 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M93 152 L104 176 L115 151 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M86 150 L93 152 L101 172 L90 166 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M122 149 L115 151 L107 172 L119 165 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M104 176 L106 330" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M116 192 L134 191 L135 212 L117 213 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M70 260 Q80 268 76 290 M140 250 Q132 262 138 286" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#b67c55" d="M95 122 L112 122 L113 154 L94 154 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M66 160 Q100 144 136 156 L148 204 L152 330 Q108 340 62 331 L64 214 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M93 152 L104 176 L115 151 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M86 150 L93 152 L101 172 L90 166 Z" />
                        {"\n        "}
                        <path fill="#2567b2" d="M122 149 L115 151 L107 172 L119 165 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M104 176 L106 330" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M116 192 L134 191 L135 212 L117 213 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M70 260 Q80 268 76 290 M140 250 Q132 262 138 286" />
                      </g>
                    </g>
                    <g transform="rotate(-16 101 300) rotate(-6 104 126)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#b67c55" d="M84 79 Q74 78 76 91 Q79 100 88 98 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M81 70 Q81 36 107 34 Q132 34 135 60 L136 66 Q151 86 145 95 Q141 99 134 97 Q136 104 133 110 Q128 122 110 124 Q89 124 83 104 Q79 90 81 70 Z" />
                        {"\n        "}
                        <path className="noink" fill="#d28a6c" opacity="0.55" d="M116 94 a6 4 0 1 0 12 0 a6 4 0 1 0 -12 0 Z" />
                        {"\n        "}
                        <path className="solid" d="M79 80 Q70 44 98 30 Q126 20 142 42 Q134 40 129 48 Q121 37 113 46 Q105 37 97 48 Q91 44 89 57 Q85 64 87 80 Z" />
                        {"\n        "}
                        <path fill="#ffffff" d="M112 76 Q120 72 129 76 Q121 81 112 76 Z" />
                        {"\n        "}
                        <path className="solid" d="M118.5 76.8 a2.8 2.8 0 1 0 5.6 0 a2.8 2.8 0 1 0 -5.6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M111 75 L130 74.5" />
                        {"\n        "}
                        <path fill="none" d="M111 66 Q120 61 130 64" />
                        {"\n        "}
                        <path fill="none" d="M116 108 Q125 110 133 102" />
                        {"\n      "}
                        <g>
                          {"\n        "}
                          <path className="solid" d="M107 70 L134 68 Q136 80 127 83 Q116 85 110 79 Z" />
                          {"\n        "}
                          <path fill="none" d="M107 72 L86 77" />
                          {"\n        "}
                          <animateTransform attributeName="transform" type="translate" dur="8s" repeatCount="indefinite" values="0 0; 0 0; 0 -3; 0 -1.5; 0 -1.5; 0 0" keyTimes="0; 0.22; 0.25; 0.29; 0.95; 1" />
                          {"\n      "}
                        </g>
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#b67c55" d="M84 79 Q74 78 76 91 Q79 100 88 98 Z" />
                        {"\n        "}
                        <path fill="#b67c55" d="M81 70 Q81 36 107 34 Q132 34 135 60 L136 66 Q151 86 145 95 Q141 99 134 97 Q136 104 133 110 Q128 122 110 124 Q89 124 83 104 Q79 90 81 70 Z" />
                        {"\n        "}
                        <path className="noink" fill="#d28a6c" opacity="0.55" d="M116 94 a6 4 0 1 0 12 0 a6 4 0 1 0 -12 0 Z" />
                        {"\n        "}
                        <path className="solid" d="M79 80 Q70 44 98 30 Q126 20 142 42 Q134 40 129 48 Q121 37 113 46 Q105 37 97 48 Q91 44 89 57 Q85 64 87 80 Z" />
                        {"\n        "}
                        <path fill="#ffffff" d="M112 76 Q120 72 129 76 Q121 81 112 76 Z" />
                        {"\n        "}
                        <path className="solid" d="M118.5 76.8 a2.8 2.8 0 1 0 5.6 0 a2.8 2.8 0 1 0 -5.6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M111 75 L130 74.5" />
                        {"\n        "}
                        <path fill="none" d="M111 66 Q120 61 130 64" />
                        {"\n        "}
                        <path fill="none" d="M116 108 Q125 110 133 102" />
                        {"\n      "}
                        <g>
                          {"\n        "}
                          <path className="solid" d="M107 70 L134 68 Q136 80 127 83 Q116 85 110 79 Z" />
                          {"\n        "}
                          <path fill="none" d="M107 72 L86 77" />
                          {"\n        "}
                          <animateTransform attributeName="transform" type="translate" dur="8s" repeatCount="indefinite" values="0 0; 0 0; 0 -3; 0 -1.5; 0 -1.5; 0 0" keyTimes="0; 0.22; 0.25; 0.29; 0.95; 1" />
                          {"\n      "}
                        </g>
                      </g>
                    </g>
                    <g transform="rotate(-16 101 300) rotate(46 120 168)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n                  "}
                        <path fill="#2567b2" d="M106 158 Q130 150 139 168 L143 244 L113 248 Z" />
                        {"\n                  \n  "}
                        <g>
                          {"\n    "}
                          <path fill="#b67c55" d="M116 255 L139 251 L134 336 L121 337 Z" />
                          {"\n    "}
                          <path fill="#b67c55" d="M119 330 L136 328 Q141 338 140 350 Q138 360 126 361 Q117 358 117 347 Q116 338 119 330 Z" />
                          {"\n    "}
                          <path className="thin" fill="none" d="M123 349 L123 358 M129 349 L130 360 M135 347 L136 357" />
                          {"\n    "}
                          <animateTransform attributeName="transform" type="rotate" dur="8s" repeatCount="indefinite" values="0 128 250; 0 128 250; -131 128 250; -136 128 250; -131 128 250; -131 128 250; 0 128 250; 0 128 250" keyTimes="0; 0.08; 0.21; 0.25; 0.28; 0.33; 0.46; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; .4 0 .6 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1" />
                          {"\n  "}
                        </g>
                        {"\n                  "}
                        <path fill="#a9cde8" d="M112 238 L144 233 L145 251 L112 256 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n                  "}
                        <path fill="#2567b2" d="M106 158 Q130 150 139 168 L143 244 L113 248 Z" />
                        {"\n                  \n  "}
                        <g>
                          {"\n    "}
                          <path fill="#b67c55" d="M116 255 L139 251 L134 336 L121 337 Z" />
                          {"\n    "}
                          <path fill="#b67c55" d="M119 330 L136 328 Q141 338 140 350 Q138 360 126 361 Q117 358 117 347 Q116 338 119 330 Z" />
                          {"\n    "}
                          <path className="thin" fill="none" d="M123 349 L123 358 M129 349 L130 360 M135 347 L136 357" />
                          {"\n    "}
                          <animateTransform attributeName="transform" type="rotate" dur="8s" repeatCount="indefinite" values="0 128 250; 0 128 250; -131 128 250; -136 128 250; -131 128 250; -131 128 250; 0 128 250; 0 128 250" keyTimes="0; 0.08; 0.21; 0.25; 0.28; 0.33; 0.46; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; .4 0 .6 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1" />
                          {"\n  "}
                        </g>
                        {"\n                  "}
                        <path fill="#a9cde8" d="M112 238 L144 233 L145 251 L112 256 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="8s" repeatCount="indefinite" values="0 120 168; 0 120 168; -134 120 168; -134 120 168; 0 120 168; 0 120 168" keyTimes="0; 0.08; 0.21; 0.33; 0.46; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1" />
                    </g>
                  </g>
                </g>
              </g>
            </svg>
          </div>
          <Script src="/scripts/collection-1.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
        </div>
      </section>
      <Script src="/scripts/collection-2.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
      <section id="sugar-free" className="band band--flip" data-product="sugar-free" aria-labelledby="band-sugar-free" data-astro-cid-yryy6k5j="">
        <div className="band__inner" data-astro-cid-yryy6k5j="">
          <div className="band__info" data-astro-cid-yryy6k5j="">
            <p className="band__range t-label" data-astro-cid-yryy6k5j="">Tonic Water</p>
            <h2 id="band-sugar-free" className="band__name" data-astro-cid-yryy6k5j="">Sugar Free</h2>
            <p className="band__descriptors" data-astro-cid-yryy6k5j="">{"Light & Crisp · Guilt Free"}</p>
            <p className="band__price" data-astro-cid-yryy6k5j="">Rs. 60/can – 250ml</p>
            <div className="order" data-order="" data-price="60" data-links={"{\"6\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%206%20cans%20of%20Sugar%20Free%20Tonic%20Water.%0ATotal%3A%20Rs.%20360%20(6%20cans%20%C3%97%20Rs.%2060)\",\"8\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%208%20cans%20of%20Sugar%20Free%20Tonic%20Water.%0ATotal%3A%20Rs.%20480%20(8%20cans%20%C3%97%20Rs.%2060)\",\"12\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2012%20cans%20of%20Sugar%20Free%20Tonic%20Water.%0ATotal%3A%20Rs.%20720%20(12%20cans%20%C3%97%20Rs.%2060)\",\"16\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2016%20cans%20of%20Sugar%20Free%20Tonic%20Water.%0ATotal%3A%20Rs.%20960%20(16%20cans%20%C3%97%20Rs.%2060)\",\"24\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2024%20cans%20of%20Sugar%20Free%20Tonic%20Water.%0ATotal%3A%20Rs.%201440%20(24%20cans%20%C3%97%20Rs.%2060)\"}"} data-astro-cid-yryy6k5j="">
              <label className="order__qty" data-astro-cid-yryy6k5j="">
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">Quantity of Sugar Free Tonic Water</span>
                <select data-qty="" data-astro-cid-yryy6k5j="" defaultValue="">
                  <option value="" disabled data-astro-cid-yryy6k5j="">Choose quantity</option>
                  <option value="6" data-astro-cid-yryy6k5j="">6 cans</option>
                  <option value="8" data-astro-cid-yryy6k5j="">8 cans</option>
                  <option value="12" data-astro-cid-yryy6k5j="">12 cans</option>
                  <option value="16" data-astro-cid-yryy6k5j="">16 cans</option>
                  <option value="24" data-astro-cid-yryy6k5j="">24 cans</option>
                </select>
              </label>
              <p className="order__total" data-total="" aria-live="polite" data-astro-cid-yryy6k5j="">Pick how many cans</p>
              <a className="band__order" data-order-btn="" aria-disabled="true" target="_blank" rel="noopener" data-astro-cid-yryy6k5j="">
                Order on WhatsApp
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">: Sugar Free Tonic Water (opens in a new tab)</span>
              </a>
            </div>
            <div className="visually-hidden" data-astro-cid-yryy6k5j="">
              <p className="facts__type" data-astro-cid-yryy6k5j="">Contains Quinine • Non Alcoholic Carbonated Beverage</p>
              <p data-astro-cid-yryy6k5j="">
                <strong data-astro-cid-yryy6k5j="">Ingredients:</strong>
                {" Treated Water, Carbon Dioxide, Sweeteners (Sucralose [INS 955], Acesulfame Potassium [INS 950]), Acidity Regulator (Citric Acid [INS 330]), Flavouring Substances (Natural and Nature Identical), Quinine, Preservative (Sodium Benzoate [INS 211])."}
              </p>
              <p className="facts__note" data-astro-cid-yryy6k5j="">Contains non-caloric sweetener.</p>
              <p className="facts__note" data-astro-cid-yryy6k5j="">
                This carbonated water contains an admixture of sucralose and acesulfame potassium.
              </p>
              <p className="facts__note" data-astro-cid-yryy6k5j="">
                Not recommended for children, pregnant and lactating mothers.
              </p>
              <table data-astro-cid-yryy6k5j="">
                <caption data-astro-cid-yryy6k5j="">
                  Nutrition information (approximate values). Serving size 250 ml, 1 serving per pack.
                </caption>
                <thead data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="col" data-astro-cid-yryy6k5j="">Nutrient</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">Per 100 ml</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">%RDA* per serve</th>
                  </tr>
                </thead>
                <tbody data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Energy</th>
                    <td data-astro-cid-yryy6k5j="">0 kcal</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Saturated Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Trans Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Cholesterol</th>
                    <td data-astro-cid-yryy6k5j="">0.0 mg</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Sodium</th>
                    <td data-astro-cid-yryy6k5j="">40 mg</td>
                    <td data-astro-cid-yryy6k5j="">5%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Carbohydrates</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Sugars</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Added Sugars</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Protein</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                </tbody>
              </table>
              <p className="facts__small" data-astro-cid-yryy6k5j="">
                {"*Based on a 2000 kcal diet. Store in a cool, dry & hygienic place, away from direct sunlight. Once opened, consume completely. Best served chilled."}
              </p>
            </div>
          </div>
          <div className="band__stage-wrap" data-astro-cid-yryy6k5j="">
            <div className="stage" data-magnifier="" data-zoom="2.6" style={{ aspectRatio: "3040 / 2276" } as CSSProperties} data-astro-cid-yryy6k5j="">
              <img src="/_astro/sugar-free.DIJJJXuO_Z1oha10.webp" srcSet="/_astro/sugar-free.DIJJJXuO_Z3d00o.webp 600w, /_astro/sugar-free.DIJJJXuO_1x6etW.webp 900w, /_astro/sugar-free.DIJJJXuO_Z23tcVy.webp 1200w, /_astro/sugar-free.DIJJJXuO_Zq8P9P.webp 1600w" alt="The full Sugar Free Tonic Water can label, laid flat: nutrition information, ingredients and maker details." sizes="(max-width: 899px) 92vw, 62vw" loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="3040" height="2276" className="stage__label" />
              <img src="/_astro/sugar-free.Czk3xMC0_Mg8pe.webp" srcSet="/_astro/sugar-free.Czk3xMC0_And5m.webp 160w, /_astro/sugar-free.Czk3xMC0_Z1lS2S1.webp 240w, /_astro/sugar-free.Czk3xMC0_Z74oP0.webp 320w, /_astro/sugar-free.Czk3xMC0_1P2P1j.webp 440w" alt="Sugar Free Tonic Water can, 250 mL" sizes="(max-width: 899px) 30vw, 20vw" style={{ width: "34.43%", height: "118%", left: "32.79%", top: "-9%" } as CSSProperties} loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="1275" height="3272" className="stage__can" />
              <div className="lens" aria-hidden="true" hidden data-astro-cid-yryy6k5j="">
                <div className="lens__layer" data-src-label="/_astro/sugar-free.DIJJJXuO_Z2lnbzI.webp" data-src-can="/_astro/sugar-free.Czk3xMC0_2jLfQD.webp" data-astro-cid-yryy6k5j="">
                  <img className="lens__label" alt="" data-astro-cid-yryy6k5j="" />
                  <img className="lens__can" alt="" style={{ width: "34.43%", height: "118%", left: "32.79%", top: "-9%" } as CSSProperties} data-astro-cid-yryy6k5j="" />
                </div>
              </div>
            </div>
            <p className="band__hint t-label" aria-hidden="true" data-astro-cid-yryy6k5j="">
              <span className="hint--hover" data-astro-cid-yryy6k5j="">Hover over the label to read it up close</span>
              <span className="hint--touch" data-astro-cid-yryy6k5j="">Tap the label to read it up close</span>
            </p>
          </div>
          <div className="sitter" data-sitter="" data-max-h="310" hidden aria-hidden="true" data-astro-cid-6544wacv="">
            <svg className="sitter__svg" viewBox="30 160 340 312" data-activity="writing in her notebook" data-astro-cid-6544wacv="">
              <ellipse className="sitter__shadow" data-shadow="" cx="190" cy="468" rx="120" ry="8" data-astro-cid-6544wacv="" />
              <g className="character" data-figure="" data-astro-cid-6544wacv="">
                <clipPath id="sit-sugar-free-floor"><rect x="-300" y="-200" width="900" height="670" /></clipPath>
                <g clipPath="url(#sit-sugar-free-floor)">
                  <g transform="translate(0 146)">
                    <g transform="rotate(2 101 300) rotate(-55 84 168)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#d1a232" d="M75 160 L92 162 L89 288 L73 287 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" d="M73 281 L89 282 L89 290 L73 289 Z" />
                        {"\n        "}
                        <path fill="#d4a07a" d="M73 289 Q82 285 90 291 Q91 302 82 305 Q73 301 73 295 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#d1a232" d="M75 160 L92 162 L89 288 L73 287 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" d="M73 281 L89 282 L89 290 L73 289 Z" />
                        {"\n        "}
                        <path fill="#d4a07a" d="M73 289 Q82 285 90 291 Q91 302 82 305 Q73 301 73 295 Z" />
                      </g>
                      <g transform="rotate(53 82 297)">
                        <g className="char-fill" transform="translate(3 2.5)">
                          {"\n          "}
                          <path fill="#fffcdc" d="M58 258 L86 256 L88 294 L60 296 Z" />
                          {"\n          "}
                          <path fill="#ba8b01" d="M58 258 L86 256 L86 262 L58 264 Z" />
                          {"\n          "}
                          <path className="thin" fill="none" d="M63 270 L82 269 M63 277 L83 276 M64 284 L80 283" />
                        </g>
                        <g className="char-ink">
                          {"\n          "}
                          <path fill="#fffcdc" d="M58 258 L86 256 L88 294 L60 296 Z" />
                          {"\n          "}
                          <path fill="#ba8b01" d="M58 258 L86 256 L86 262 L58 264 Z" />
                          {"\n          "}
                          <path className="thin" fill="none" d="M63 270 L82 269 M63 277 L83 276 M64 284 L80 283" />
                        </g>
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-sugar-free-leg-back-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
                      <clipPath id="sit-sugar-free-leg-back-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="136.06" cy="233.7" r="10" fill="#f4ecbd" />
                      <g transform="translate(35.06 -141.3) rotate(-18.7 101 375)">
                        <g clipPath="url(#sit-sugar-free-leg-back-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#f4ecbd" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#f4ecbd" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-152.13 101 300)">
                        <g clipPath="url(#sit-sugar-free-leg-back-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#f4ecbd" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#f4ecbd" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-sugar-free-leg-front-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
                      <clipPath id="sit-sugar-free-leg-front-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="142.5" cy="237.52" r="10" fill="#fffcdc" />
                      <g transform="translate(41.5 -137.48) rotate(-25.28 101 375)">
                        <g clipPath="url(#sit-sugar-free-leg-front-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#fffcdc" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#fffcdc" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-146.41 101 300)">
                        <g clipPath="url(#sit-sugar-free-leg-front-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#fffcdc" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#fffcdc" d="M90 298 L113 298 L110 440 L95 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M102 306 L102 438" />
                            {"\n  "}
                            <path fill="#d4a07a" d="M96 439 L109 439 L109 450 L97 450 Z" />
                            {"\n  "}
                            <path fill="#ba8b01" d="M92 447 L112 447 Q127 451 129 460 L90 463 Q88 454 92 447 Z" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g transform="rotate(2 101 300) rotate(0 102 300)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#d4a07a" d="M96 122 L109 122 L110 160 L95 160 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M66 160 L136 157 L131 252 L122 318 L82 318 L74 252 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" d="M95 159 L104 206 L113 159 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M88 160 L104 222 L96 214 L84 164 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M120 159 L104 222 L110 212 L124 164 Z" />
                        {"\n        "}
                        <path fill="#ba8b01" d="M101 238 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M83 272 L99 272 M110 272 L125 271" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#d4a07a" d="M96 122 L109 122 L110 160 L95 160 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M66 160 L136 157 L131 252 L122 318 L82 318 L74 252 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" d="M95 159 L104 206 L113 159 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M88 160 L104 222 L96 214 L84 164 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M120 159 L104 222 L110 212 L124 164 Z" />
                        {"\n        "}
                        <path fill="#ba8b01" d="M101 238 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M83 272 L99 272 M110 272 L125 271" />
                      </g>
                    </g>
                    <g transform="rotate(2 101 300) rotate(14 103 124)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#d4a07a" d="M85 76 Q85 50 107 48 Q128 48 131 68 L145 95 L131 97 L131 100 Q129 116 109 122 Q93 120 88 106 Q84 92 85 76 Z" />
                        {"\n        "}
                        <path className="solid" d="M77 116 Q70 64 92 44 Q114 28 136 48 Q140 58 131 64 Q110 54 99 63 Q94 86 99 116 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" opacity="0.6" d="M108 73 L129 71 L128 86 L109 87 Z" />
                        {"\n        "}
                        <path className="solid" d="M116.5 79.5 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M108 76 L99 75" />
                        {"\n        "}
                        <path fill="none" d="M108 65 L118 60 L129 65" />
                        {"\n        "}
                        <path fill="none" d="M116 107 Q122 109 127 105" />
                        {"\n        "}
                        <path className="noink" fill="#e08b74" opacity="0.4" d="M112 96 a5 3.5 0 1 0 10 0 a5 3.5 0 1 0 -10 0 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#d4a07a" d="M85 76 Q85 50 107 48 Q128 48 131 68 L145 95 L131 97 L131 100 Q129 116 109 122 Q93 120 88 106 Q84 92 85 76 Z" />
                        {"\n        "}
                        <path className="solid" d="M77 116 Q70 64 92 44 Q114 28 136 48 Q140 58 131 64 Q110 54 99 63 Q94 86 99 116 Z" />
                        {"\n        "}
                        <path fill="#fffcdc" opacity="0.6" d="M108 73 L129 71 L128 86 L109 87 Z" />
                        {"\n        "}
                        <path className="solid" d="M116.5 79.5 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M108 76 L99 75" />
                        {"\n        "}
                        <path fill="none" d="M108 65 L118 60 L129 65" />
                        {"\n        "}
                        <path fill="none" d="M116 107 Q122 109 127 105" />
                        {"\n        "}
                        <path className="noink" fill="#e08b74" opacity="0.4" d="M112 96 a5 3.5 0 1 0 10 0 a5 3.5 0 1 0 -10 0 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="2.6s" repeatCount="indefinite" values="-1 103 124; 2 103 124; 2 103 124; -1 103 124" keyTimes="0; 0.82; 0.9; 1" />
                    </g>
                    <g transform="rotate(2 101 300) rotate(4 119 168)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#e4b643" d="M110 158 L128 160 L127 232 L112 234 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M112 222 L126 220 L160 209 L163 224 L127 238 Z" />
                        {"\n        "}
                        <path fill="#d4a07a" d="M159 207 Q170 204 174 212 Q174 222 164 225 Z" />
                        {"\n        "}
                        <path fill="#ba8b01" d="M158 224 L177 197 L181 199 L162 226 Z" />
                        {"\n        "}
                        <path className="solid" d="M158 224 L154 230 L162 226 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#e4b643" d="M110 158 L128 160 L127 232 L112 234 Z" />
                        {"\n        "}
                        <path fill="#e4b643" d="M112 222 L126 220 L160 209 L163 224 L127 238 Z" />
                        {"\n        "}
                        <path fill="#d4a07a" d="M159 207 Q170 204 174 212 Q174 222 164 225 Z" />
                        {"\n        "}
                        <path fill="#ba8b01" d="M158 224 L177 197 L181 199 L162 226 Z" />
                        {"\n        "}
                        <path className="solid" d="M158 224 L154 230 L162 226 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="0.36s" repeatCount="indefinite" values="0 119 168; -3 119 168; 0.5 119 168; -2.4 119 168; 0 119 168" calcMode="spline" keyTimes="0; 0.25; 0.5; 0.75; 1" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                      {"\n        "}
                      <animateTransform attributeName="transform" type="translate" additive="sum" dur="2.6s" repeatCount="indefinite" values="-4 -2; 7 1; 7 1; -4 -2" keyTimes="0; 0.82; 0.9; 1" />
                    </g>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section id="pink-grapefruit" className="band" data-product="pink-grapefruit" aria-labelledby="band-pink-grapefruit" data-astro-cid-yryy6k5j="">
        <div className="band__inner" data-astro-cid-yryy6k5j="">
          <div className="band__info" data-astro-cid-yryy6k5j="">
            <p className="band__range t-label" data-astro-cid-yryy6k5j="">Tonic Water</p>
            <h2 id="band-pink-grapefruit" className="band__name" data-astro-cid-yryy6k5j="">Pink Grapefruit</h2>
            <p className="band__descriptors" data-astro-cid-yryy6k5j="">{"Elegant & Exquisite · Zesty"}</p>
            <p className="band__price" data-astro-cid-yryy6k5j="">Rs. 60/can – 250ml</p>
            <div className="order" data-order="" data-price="60" data-links={"{\"6\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%206%20cans%20of%20Pink%20Grapefruit%20Tonic%20Water.%0ATotal%3A%20Rs.%20360%20(6%20cans%20%C3%97%20Rs.%2060)\",\"8\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%208%20cans%20of%20Pink%20Grapefruit%20Tonic%20Water.%0ATotal%3A%20Rs.%20480%20(8%20cans%20%C3%97%20Rs.%2060)\",\"12\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2012%20cans%20of%20Pink%20Grapefruit%20Tonic%20Water.%0ATotal%3A%20Rs.%20720%20(12%20cans%20%C3%97%20Rs.%2060)\",\"16\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2016%20cans%20of%20Pink%20Grapefruit%20Tonic%20Water.%0ATotal%3A%20Rs.%20960%20(16%20cans%20%C3%97%20Rs.%2060)\",\"24\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2024%20cans%20of%20Pink%20Grapefruit%20Tonic%20Water.%0ATotal%3A%20Rs.%201440%20(24%20cans%20%C3%97%20Rs.%2060)\"}"} data-astro-cid-yryy6k5j="">
              <label className="order__qty" data-astro-cid-yryy6k5j="">
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">Quantity of Pink Grapefruit Tonic Water</span>
                <select data-qty="" data-astro-cid-yryy6k5j="" defaultValue="">
                  <option value="" disabled data-astro-cid-yryy6k5j="">Choose quantity</option>
                  <option value="6" data-astro-cid-yryy6k5j="">6 cans</option>
                  <option value="8" data-astro-cid-yryy6k5j="">8 cans</option>
                  <option value="12" data-astro-cid-yryy6k5j="">12 cans</option>
                  <option value="16" data-astro-cid-yryy6k5j="">16 cans</option>
                  <option value="24" data-astro-cid-yryy6k5j="">24 cans</option>
                </select>
              </label>
              <p className="order__total" data-total="" aria-live="polite" data-astro-cid-yryy6k5j="">Pick how many cans</p>
              <a className="band__order" data-order-btn="" aria-disabled="true" target="_blank" rel="noopener" data-astro-cid-yryy6k5j="">
                Order on WhatsApp
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">
                  : Pink Grapefruit Tonic Water (opens in a new tab)
                </span>
              </a>
            </div>
            <div className="visually-hidden" data-astro-cid-yryy6k5j="">
              <p className="facts__type" data-astro-cid-yryy6k5j="">Contains Quinine • Non Alcoholic Carbonated Beverage</p>
              <p data-astro-cid-yryy6k5j="">
                <strong data-astro-cid-yryy6k5j="">Ingredients:</strong>
                {" Treated Water, Carbon Dioxide, Sugar, Acidity Regulator (Citric Acid [INS 330]), Grapefruit Flavouring Substances (Natural and Nature Identical), Quinine, Preservative (Sodium Benzoate [INS 211])."}
              </p>
              <p className="facts__note" data-astro-cid-yryy6k5j="">
                Pink grapefruit flavoured: the depiction on the pack is for illustrative purpose only.
              </p>
              <table data-astro-cid-yryy6k5j="">
                <caption data-astro-cid-yryy6k5j="">
                  Nutrition information (approximate values). Serving size 250 ml, 1 serving per pack.
                </caption>
                <thead data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="col" data-astro-cid-yryy6k5j="">Nutrient</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">Per 100 ml</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">%RDA* per serve</th>
                  </tr>
                </thead>
                <tbody data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Energy</th>
                    <td data-astro-cid-yryy6k5j="">32.8 kcal</td>
                    <td data-astro-cid-yryy6k5j="">3.9%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Saturated Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Trans Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Cholesterol</th>
                    <td data-astro-cid-yryy6k5j="">0.0 mg</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Sodium</th>
                    <td data-astro-cid-yryy6k5j="">40 mg</td>
                    <td data-astro-cid-yryy6k5j="">5%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Carbohydrates</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Added Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">41.43%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Protein</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                </tbody>
              </table>
              <p className="facts__small" data-astro-cid-yryy6k5j="">
                {"*Based on a 2000 kcal diet. Store in a cool, dry & hygienic place, away from direct sunlight. Once opened, consume completely. Best served chilled."}
              </p>
            </div>
          </div>
          <div className="band__stage-wrap" data-astro-cid-yryy6k5j="">
            <div className="stage" data-magnifier="" data-zoom="2.6" style={{ aspectRatio: "3040 / 2276" } as CSSProperties} data-astro-cid-yryy6k5j="">
              <img src="/_astro/pink-grapefruit.BKn68QK7_iMRtl.webp" srcSet="/_astro/pink-grapefruit.BKn68QK7_17eTFY.webp 600w, /_astro/pink-grapefruit.BKn68QK7_2qd5Rk.webp 900w, /_astro/pink-grapefruit.BKn68QK7_CEF37.webp 1200w, /_astro/pink-grapefruit.BKn68QK7_Z1vDEdn.webp 1600w" alt="The full Pink Grapefruit Tonic Water can label, laid flat: nutrition information, ingredients and maker details." sizes="(max-width: 899px) 92vw, 62vw" loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="3040" height="2276" className="stage__label" />
              <img src="/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp" srcSet="/_astro/pink-grapefruit.C_RmR62g_1OYeh3.webp 160w, /_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_ZuhYnQ.webp 320w, /_astro/pink-grapefruit.C_RmR62g_ZW8eLI.webp 440w" alt="Pink Grapefruit Tonic Water can, 250 mL" sizes="(max-width: 899px) 30vw, 20vw" style={{ width: "34.43%", height: "118%", left: "32.79%", top: "-9%" } as CSSProperties} loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="1275" height="3272" className="stage__can" />
              <div className="lens" aria-hidden="true" hidden data-astro-cid-yryy6k5j="">
                <div className="lens__layer" data-src-label="/_astro/pink-grapefruit.BKn68QK7_rfpn8.webp" data-src-can="/_astro/pink-grapefruit.C_RmR62g_Z1m6Lq.webp" data-astro-cid-yryy6k5j="">
                  <img className="lens__label" alt="" data-astro-cid-yryy6k5j="" />
                  <img className="lens__can" alt="" style={{ width: "34.43%", height: "118%", left: "32.79%", top: "-9%" } as CSSProperties} data-astro-cid-yryy6k5j="" />
                </div>
              </div>
            </div>
            <p className="band__hint t-label" aria-hidden="true" data-astro-cid-yryy6k5j="">
              <span className="hint--hover" data-astro-cid-yryy6k5j="">Hover over the label to read it up close</span>
              <span className="hint--touch" data-astro-cid-yryy6k5j="">Tap the label to read it up close</span>
            </p>
          </div>
          <div className="sitter" data-sitter="" data-max-h="330" data-anchor="name" hidden aria-hidden="true" data-astro-cid-6544wacv="">
            <svg className="sitter__svg" viewBox="30 160 340 312" data-activity="taking selfies" data-astro-cid-6544wacv="">
              <ellipse className="sitter__shadow" data-shadow="" cx="190" cy="468" rx="120" ry="8" data-astro-cid-6544wacv="" />
              <g className="character" data-figure="" data-astro-cid-6544wacv="">
                <clipPath id="sit-pink-grapefruit-floor"><rect x="-300" y="-200" width="900" height="670" /></clipPath>
                <g clipPath="url(#sit-pink-grapefruit-floor)">
                  <g transform="translate(0 148)">
                    <g transform="rotate(-4 101 298) rotate(-40 80 172)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#8a5838" d="M65 192 L79 195 L72 242 L60 238 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M60 236 L72 240 L90 262 L82 270 Z" />
                        {"\n        "}
                        <path fill="#e66e58" d="M76 162 Q58 166 60 188 Q66 204 84 198 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#8a5838" d="M65 192 L79 195 L72 242 L60 238 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M60 236 L72 240 L90 262 L82 270 Z" />
                        {"\n        "}
                        <path fill="#e66e58" d="M76 162 Q58 166 60 188 Q66 204 84 198 Z" />
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-pink-grapefruit-leg-back-th"><rect x="-100" y="-100" width="500" height="474" /></clipPath>
                      <clipPath id="sit-pink-grapefruit-leg-back-sh"><rect x="-100" y="374" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="148.43" cy="238.62" r="18" fill="#d94860" />
                      <g transform="translate(47.43 -135.38) rotate(-30.71 101 374)">
                        <g clipPath="url(#sit-pink-grapefruit-leg-back-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#d94860" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#d94860" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-141.38 101 298)">
                        <g clipPath="url(#sit-pink-grapefruit-leg-back-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#d94860" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#d94860" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-pink-grapefruit-leg-front-th"><rect x="-100" y="-100" width="500" height="474" /></clipPath>
                      <clipPath id="sit-pink-grapefruit-leg-front-sh"><rect x="-100" y="374" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="137.74" cy="231.47" r="18" fill="#ee5971" />
                      <g transform="translate(36.74 -142.53) rotate(-20.08 101 374)">
                        <g clipPath="url(#sit-pink-grapefruit-leg-front-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#ee5971" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#ee5971" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-151.09 101 298)">
                        <g clipPath="url(#sit-pink-grapefruit-leg-front-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#ee5971" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#ee5971" d="M86 290 L114 290 L128 448 L82 448 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M100 300 L104 446" />
                            {"\n  "}
                            <path fill="#bb3047" d="M98 447 L128 450 Q140 455 136 462 L110 462 L98 456 Z" />
                            {"\n  "}
                            <path fill="none" d="M99 455 L99 464" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g transform="rotate(-4 101 298) rotate(0 102 298)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#8a5838" d="M95 118 L108 118 L110 162 L93 162 Z" />
                        {"\n        "}
                        <path fill="#fde5dd" d="M76 164 Q101 154 126 164 L121 238 Q103 244 83 238 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M87 162 Q102 180 117 162 Z" />
                        {"\n        "}
                        <path fill="#ee5971" d="M82 234 L122 234 L132 304 L74 304 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M82 246 L122 246" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#8a5838" d="M95 118 L108 118 L110 162 L93 162 Z" />
                        {"\n        "}
                        <path fill="#fde5dd" d="M76 164 Q101 154 126 164 L121 238 Q103 244 83 238 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M87 162 Q102 180 117 162 Z" />
                        {"\n        "}
                        <path fill="#ee5971" d="M82 234 L122 234 L132 304 L74 304 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M82 246 L122 246" />
                      </g>
                    </g>
                    <g transform="rotate(-4 101 298) rotate(-8 102 120)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path className="solid" d="M70 96 Q48 62 66 34 Q72 6 100 6 Q124 0 142 16 Q162 30 152 54 Q160 72 140 80 Q134 54 108 52 Q88 54 86 78 Q84 96 86 106 Q74 108 70 96 Z" />
                        {"\n        "}
                        <path fill="#f4846f" d="M76 36 Q108 20 146 32 L148 44 Q112 32 80 48 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M88 86 Q79 86 81 97 Q83 104 90 101 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M84 80 Q84 52 106 50 Q127 50 130 72 L131 78 Q140 90 135 97 Q132 100 128 99 Q131 105 129 109 Q122 121 105 122 Q88 120 86 106 Q82 94 84 80 Z" />
                        {"\n        "}
                        <path className="noink" fill="#ee5971" opacity="0.45" d="M110 95 a6 4 0 1 0 12 0 a6 4 0 1 0 -12 0 Z" />
                        {"\n        "}
                        <path fill="#ffffff" d="M110 80 Q118 73 127 80 Q118 86 110 80 Z" />
                        {"\n        "}
                        <path className="solid" d="M116 80 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M110 79 L105 74 M113 76.5 L110 71 M117 75.5 L116 70" />
                        {"\n        "}
                        <path fill="none" d="M108 67 Q117 60 128 65" />
                        {"\n        "}
                        <path fill="#bb3047" d="M113 104 Q121 101 129 104 Q125 114 116 111 Z" />
                        {"\n        "}
                        <path fill="#bb3047" fillRule="evenodd" d="M79 114 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z M84 114 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path className="solid" d="M70 96 Q48 62 66 34 Q72 6 100 6 Q124 0 142 16 Q162 30 152 54 Q160 72 140 80 Q134 54 108 52 Q88 54 86 78 Q84 96 86 106 Q74 108 70 96 Z" />
                        {"\n        "}
                        <path fill="#f4846f" d="M76 36 Q108 20 146 32 L148 44 Q112 32 80 48 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M88 86 Q79 86 81 97 Q83 104 90 101 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M84 80 Q84 52 106 50 Q127 50 130 72 L131 78 Q140 90 135 97 Q132 100 128 99 Q131 105 129 109 Q122 121 105 122 Q88 120 86 106 Q82 94 84 80 Z" />
                        {"\n        "}
                        <path className="noink" fill="#ee5971" opacity="0.45" d="M110 95 a6 4 0 1 0 12 0 a6 4 0 1 0 -12 0 Z" />
                        {"\n        "}
                        <path fill="#ffffff" d="M110 80 Q118 73 127 80 Q118 86 110 80 Z" />
                        {"\n        "}
                        <path className="solid" d="M116 80 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M110 79 L105 74 M113 76.5 L110 71 M117 75.5 L116 70" />
                        {"\n        "}
                        <path fill="none" d="M108 67 Q117 60 128 65" />
                        {"\n        "}
                        <path fill="#bb3047" d="M113 104 Q121 101 129 104 Q125 114 116 111 Z" />
                        {"\n        "}
                        <path fill="#bb3047" fillRule="evenodd" d="M79 114 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z M84 114 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="4.2s" repeatCount="indefinite" values="0 102 120; 0 102 120; 7 102 120; 7 102 120; -6 102 120; -6 102 120; 0 102 120" keyTimes="0; 0.26; 0.36; 0.59; 0.69; 0.92; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1" />
                    </g>
                    <g transform="rotate(-4 101 298) rotate(-138 118 172)">
                      <g transform="rotate(0 122 300)">
                        <g className="char-fill" transform="translate(3 2.5)">
                          <path fill="#1c1a18" d="M110 296 L134 296 Q137 296 137 299 L137 336 Q137 339 134 339 L110 339 Q107 339 107 336 L107 299 Q107 296 110 296 Z" />
                          {"\n              "}
                          <path className="noink" fill="#fde5dd" d="M111 301 L133 301 L133 333 L111 333 Z" />
                          {"\n              "}
                          <g opacity="0">
                            {"\n                "}
                            <path className="noink" fill="#ffffff" d="M122 336 L126 350 L140 348 L128 356 L136 368 L122 360 L108 368 L116 356 L104 348 L118 350 Z" />
                            {"\n                "}
                            <animate attributeName="opacity" dur="4.2s" repeatCount="indefinite" calcMode="discrete" values="0; 1; 0; 1; 0; 1; 0" keyTimes="0; 0.16; 0.22; 0.49; 0.55; 0.82; 0.88" />
                            {"\n              "}
                          </g>
                        </g>
                        <g className="char-ink">
                          <path fill="#1c1a18" d="M110 296 L134 296 Q137 296 137 299 L137 336 Q137 339 134 339 L110 339 Q107 339 107 336 L107 299 Q107 296 110 296 Z" />
                          {"\n              "}
                          <path className="noink" fill="#fde5dd" d="M111 301 L133 301 L133 333 L111 333 Z" />
                          {"\n              "}
                          <g opacity="0">
                            {"\n                "}
                            <path className="noink" fill="#ffffff" d="M122 336 L126 350 L140 348 L128 356 L136 368 L122 360 L108 368 L116 356 L104 348 L118 350 Z" />
                            {"\n                "}
                            <animate attributeName="opacity" dur="4.2s" repeatCount="indefinite" calcMode="discrete" values="0; 1; 0; 1; 0; 1; 0" keyTimes="0; 0.16; 0.22; 0.49; 0.55; 0.82; 0.88" />
                            {"\n              "}
                          </g>
                        </g>
                      </g>
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#8a5838" d="M114 190 L129 192 L127 290 L116 290 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M113 288 Q121 283 130 290 Q131 303 122 307 Q113 304 113 296 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M115 268 L128 269 M115 274 L128 275" />
                        {"\n        "}
                        <path fill="#f4846f" d="M106 160 Q132 150 139 173 Q141 194 126 199 Q110 199 106 186 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#8a5838" d="M114 190 L129 192 L127 290 L116 290 Z" />
                        {"\n        "}
                        <path fill="#8a5838" d="M113 288 Q121 283 130 290 Q131 303 122 307 Q113 304 113 296 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M115 268 L128 269 M115 274 L128 275" />
                        {"\n        "}
                        <path fill="#f4846f" d="M106 160 Q132 150 139 173 Q141 194 126 199 Q110 199 106 186 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="4.2s" repeatCount="indefinite" values="0 118 172; 0 118 172; -12 118 172; -12 118 172; 8 118 172; 8 118 172; 0 118 172" keyTimes="0; 0.26; 0.36; 0.59; 0.69; 0.92; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1" />
                    </g>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section id="ginger-ale" className="band band--flip" data-product="ginger-ale" aria-labelledby="band-ginger-ale" data-astro-cid-yryy6k5j="">
        <div className="band__inner" data-astro-cid-yryy6k5j="">
          <div className="band__info" data-astro-cid-yryy6k5j="">
            <p className="band__range t-label" data-astro-cid-yryy6k5j="">Ginger Ale</p>
            <h2 id="band-ginger-ale" className="band__name" data-astro-cid-yryy6k5j="">Original</h2>
            <p className="band__descriptors" data-astro-cid-yryy6k5j="">{"Bold & Vivid · Rooted"}</p>
            <p className="band__price" data-astro-cid-yryy6k5j="">Rs. 60/can – 250ml</p>
            <div className="order" data-order="" data-price="60" data-links={"{\"6\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%206%20cans%20of%20Ginger%20Ale%20The%20Original.%0ATotal%3A%20Rs.%20360%20(6%20cans%20%C3%97%20Rs.%2060)\",\"8\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%208%20cans%20of%20Ginger%20Ale%20The%20Original.%0ATotal%3A%20Rs.%20480%20(8%20cans%20%C3%97%20Rs.%2060)\",\"12\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2012%20cans%20of%20Ginger%20Ale%20The%20Original.%0ATotal%3A%20Rs.%20720%20(12%20cans%20%C3%97%20Rs.%2060)\",\"16\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2016%20cans%20of%20Ginger%20Ale%20The%20Original.%0ATotal%3A%20Rs.%20960%20(16%20cans%20%C3%97%20Rs.%2060)\",\"24\":\"https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%2024%20cans%20of%20Ginger%20Ale%20The%20Original.%0ATotal%3A%20Rs.%201440%20(24%20cans%20%C3%97%20Rs.%2060)\"}"} data-astro-cid-yryy6k5j="">
              <label className="order__qty" data-astro-cid-yryy6k5j="">
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">Quantity of Ginger Ale The Original</span>
                <select data-qty="" data-astro-cid-yryy6k5j="" defaultValue="">
                  <option value="" disabled data-astro-cid-yryy6k5j="">Choose quantity</option>
                  <option value="6" data-astro-cid-yryy6k5j="">6 cans</option>
                  <option value="8" data-astro-cid-yryy6k5j="">8 cans</option>
                  <option value="12" data-astro-cid-yryy6k5j="">12 cans</option>
                  <option value="16" data-astro-cid-yryy6k5j="">16 cans</option>
                  <option value="24" data-astro-cid-yryy6k5j="">24 cans</option>
                </select>
              </label>
              <p className="order__total" data-total="" aria-live="polite" data-astro-cid-yryy6k5j="">Pick how many cans</p>
              <a className="band__order" data-order-btn="" aria-disabled="true" target="_blank" rel="noopener" data-astro-cid-yryy6k5j="">
                Order on WhatsApp
                <span className="visually-hidden" data-astro-cid-yryy6k5j="">: Ginger Ale The Original (opens in a new tab)</span>
              </a>
            </div>
            <div className="visually-hidden" data-astro-cid-yryy6k5j="">
              <p className="facts__type" data-astro-cid-yryy6k5j="">Non Alcoholic Carbonated Beverage</p>
              <p data-astro-cid-yryy6k5j="">
                <strong data-astro-cid-yryy6k5j="">Ingredients:</strong>
                {" Treated Water, Carbon Dioxide, Sugar, Acidity Regulator (Citric Acid [INS 330], Tri Sodium Citrate [INS 331]), Malic Acid [INS 296], Ginger & Lemon Flavouring Substances (Natural and Nature Identical), Natural Caramel Color [INS 150d], Preservative (Sodium Benzoate [INS 211])."}
              </p>
              <table data-astro-cid-yryy6k5j="">
                <caption data-astro-cid-yryy6k5j="">
                  Nutrition information (approximate values). Serving size 250 ml, 1 serving per pack.
                </caption>
                <thead data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="col" data-astro-cid-yryy6k5j="">Nutrient</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">Per 100 ml</th>
                    <th scope="col" data-astro-cid-yryy6k5j="">%RDA* per serve</th>
                  </tr>
                </thead>
                <tbody data-astro-cid-yryy6k5j="">
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Energy</th>
                    <td data-astro-cid-yryy6k5j="">32.8 kcal</td>
                    <td data-astro-cid-yryy6k5j="">3.9%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Saturated Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Trans Fat</th>
                    <td data-astro-cid-yryy6k5j="">0.0 g</td>
                    <td data-astro-cid-yryy6k5j="">0%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Cholesterol</th>
                    <td data-astro-cid-yryy6k5j="">0.0 mg</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Sodium</th>
                    <td data-astro-cid-yryy6k5j="">40 mg</td>
                    <td data-astro-cid-yryy6k5j="">5%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Carbohydrates</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Total Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                  <tr className="sub" data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Added Sugars</th>
                    <td data-astro-cid-yryy6k5j="">8.2 g</td>
                    <td data-astro-cid-yryy6k5j="">41.43%</td>
                  </tr>
                  <tr data-astro-cid-yryy6k5j="">
                    <th scope="row" data-astro-cid-yryy6k5j="">Protein</th>
                    <td data-astro-cid-yryy6k5j="">0 g</td>
                    <td data-astro-cid-yryy6k5j="">-</td>
                  </tr>
                </tbody>
              </table>
              <p className="facts__small" data-astro-cid-yryy6k5j="">
                {"*Based on a 2000 kcal diet. Store in a cool, dry & hygienic place, away from direct sunlight. Once opened, consume completely. Best served chilled."}
              </p>
            </div>
          </div>
          <div className="band__stage-wrap" data-astro-cid-yryy6k5j="">
            <div className="stage" data-magnifier="" data-zoom="2.6" style={{ aspectRatio: "3040 / 2276" } as CSSProperties} data-astro-cid-yryy6k5j="">
              <img src="/_astro/ginger-ale.CjWzKhR6_1dAoMl.webp" srcSet="/_astro/ginger-ale.CjWzKhR6_vWLdT.webp 600w, /_astro/ginger-ale.CjWzKhR6_27h0If.webp 900w, /_astro/ginger-ale.CjWzKhR6_yolQM.webp 1200w, /_astro/ginger-ale.CjWzKhR6_2bIIDv.webp 1600w" alt="The full Ginger Ale The Original can label, laid flat: nutrition information, ingredients and maker details." sizes="(max-width: 899px) 92vw, 62vw" loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="3040" height="2276" className="stage__label" />
              <img src="/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp" srcSet="/_astro/ginger-ale.5zPkhjRd_Zuf09s.webp 160w, /_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_Z1LI7EV.webp 320w, /_astro/ginger-ale.5zPkhjRd_JpBLu.webp 440w" alt="Ginger Ale The Original can, 250 mL" sizes="(max-width: 899px) 30vw, 20vw" style={{ width: "34.45%", height: "118%", left: "32.77%", top: "-9%" } as CSSProperties} loading="lazy" data-astro-cid-yryy6k5j="true" decoding="async" width="1276" height="3272" className="stage__can" />
              <div className="lens" aria-hidden="true" hidden data-astro-cid-yryy6k5j="">
                <div className="lens__layer" data-src-label="/_astro/ginger-ale.CjWzKhR6_gundC.webp" data-src-can="/_astro/ginger-ale.5zPkhjRd_Z1WUQoz.webp" data-astro-cid-yryy6k5j="">
                  <img className="lens__label" alt="" data-astro-cid-yryy6k5j="" />
                  <img className="lens__can" alt="" style={{ width: "34.45%", height: "118%", left: "32.77%", top: "-9%" } as CSSProperties} data-astro-cid-yryy6k5j="" />
                </div>
              </div>
            </div>
            <p className="band__hint t-label" aria-hidden="true" data-astro-cid-yryy6k5j="">
              <span className="hint--hover" data-astro-cid-yryy6k5j="">Hover over the label to read it up close</span>
              <span className="hint--touch" data-astro-cid-yryy6k5j="">Tap the label to read it up close</span>
            </p>
          </div>
          <div className="sitter" data-sitter="" data-max-h="345" hidden aria-hidden="true" data-astro-cid-6544wacv="">
            <svg className="sitter__svg" viewBox="30 160 340 312" data-activity="sipping from a can" data-astro-cid-6544wacv="">
              <ellipse className="sitter__shadow" data-shadow="" cx="190" cy="468" rx="120" ry="8" data-astro-cid-6544wacv="" />
              <g className="character" data-figure="" data-astro-cid-6544wacv="">
                <clipPath id="sit-ginger-ale-floor"><rect x="-300" y="-200" width="900" height="670" /></clipPath>
                <g clipPath="url(#sit-ginger-ale-floor)">
                  <g transform="translate(0 144)">
                    <g transform="rotate(-6 102 302) rotate(-104 82 170)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#8c612d" d="M72 162 L91 162 L89 252 L71 252 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M71 248 L89 248 L89 258 L71 258 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M71 257 Q80 253 89 258 Q90 270 81 272 Q71 269 71 263 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#8c612d" d="M72 162 L91 162 L89 252 L71 252 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M71 248 L89 248 L89 258 L71 258 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M71 257 Q80 253 89 258 Q90 270 81 272 Q71 269 71 263 Z" />
                      </g>
                      <g transform="rotate(110 80 264)">
                        <g className="char-fill" transform="translate(3 2.5)">
                          {"\n          "}
                          <g>
                            {"\n            \n  "}
                            <path fill="#fbf2e0" d="M71 237 L89 237 L89 271 L71 271 Z" />
                            {"\n  "}
                            <path className="noink" fill="#dbac61" d="M71 246 L89 246 L89 257 L71 257 Z" />
                            {"\n  "}
                            <path fill="#d9dde0" d="M72 233 L88 233 L89 237 L71 237 Z" />
                            {"\n            "}
                            <animateTransform attributeName="transform" type="rotate" dur="5s" repeatCount="indefinite" values="0 80 264; 0 80 264; -39 80 264; -50 80 264; -39 80 264; 0 80 264; 0 80 264" keyTimes="0; 0.16; 0.32; 0.48; 0.58; 0.74; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; .4 0 .6 1; .45 0 .3 1; 0 0 1 1" />
                            {"\n          "}
                          </g>
                        </g>
                        <g className="char-ink">
                          {"\n          "}
                          <g>
                            {"\n            \n  "}
                            <path fill="#fbf2e0" d="M71 237 L89 237 L89 271 L71 271 Z" />
                            {"\n  "}
                            <path className="noink" fill="#dbac61" d="M71 246 L89 246 L89 257 L71 257 Z" />
                            {"\n  "}
                            <path fill="#d9dde0" d="M72 233 L88 233 L89 237 L71 237 Z" />
                            {"\n            "}
                            <animateTransform attributeName="transform" type="rotate" dur="5s" repeatCount="indefinite" values="0 80 264; 0 80 264; -39 80 264; -50 80 264; -39 80 264; 0 80 264; 0 80 264" keyTimes="0; 0.16; 0.32; 0.48; 0.58; 0.74; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; .4 0 .6 1; .45 0 .3 1; 0 0 1 1" />
                            {"\n          "}
                          </g>
                        </g>
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="5s" repeatCount="indefinite" values="0 82 170; 0 82 170; -21 82 170; -21 82 170; 0 82 170; 0 82 170" keyTimes="0; 0.16; 0.32; 0.58; 0.74; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; 0 0 1 1; .45 0 .3 1; 0 0 1 1" />
                    </g>
                    <g>
                      <clipPath id="sit-ginger-ale-leg-back-th"><rect x="-100" y="-100" width="500" height="477" /></clipPath>
                      <clipPath id="sit-ginger-ale-leg-back-sh"><rect x="-100" y="377" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="159.1" cy="253.37" r="12" fill="#efe1c2" />
                      <g transform="translate(57.1 -123.63) rotate(-40.02 102 377)">
                        <g clipPath="url(#sit-ginger-ale-leg-back-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#efe1c2" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#efe1c2" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-130.42 102 302)">
                        <g clipPath="url(#sit-ginger-ale-leg-back-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#efe1c2" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#efe1c2" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g>
                      <clipPath id="sit-ginger-ale-leg-front-th"><rect x="-100" y="-100" width="500" height="477" /></clipPath>
                      <clipPath id="sit-ginger-ale-leg-front-sh"><rect x="-100" y="377" width="500" height="400" /></clipPath>
                      <circle className="char-knee" cx="173.77" cy="280.23" r="12" fill="#fbf2e0" />
                      <g transform="translate(71.77 -96.77) rotate(-62.8 102 377)">
                        <g clipPath="url(#sit-ginger-ale-leg-front-sh)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#fbf2e0" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#fbf2e0" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                        </g>
                      </g>
                      <g transform="rotate(-106.88 102 302)">
                        <g clipPath="url(#sit-ginger-ale-leg-front-th)">
                          <g className="char-fill" transform="translate(3 2.5)">
                            {"\n  "}
                            <path fill="#fbf2e0" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                          <g className="char-ink">
                            {"\n  "}
                            <path fill="#fbf2e0" d="M90 300 L114 300 L116 440 L92 440 Z" />
                            {"\n  "}
                            <path className="thin" fill="none" d="M97 308 L98 438 M106 308 L108 438" />
                            {"\n  "}
                            <path fill="#6b4a2b" d="M88 439 L116 439 Q133 445 133 458 L86 461 Q85 448 88 439 Z" />
                          </g>
                        </g>
                      </g>
                    </g>
                    <g transform="rotate(-6 102 302) rotate(0 104 302)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#c48a62" d="M96 122 L111 122 L112 160 L95 160 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M66 162 L138 160 L144 250 L146 362 L120 364 L114 246 L96 246 L90 364 L62 362 L66 250 Z" />
                        {"\n        "}
                        <path fill="#dbac61" d="M91 166 L118 164 L123 260 L106 274 L90 260 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M96 158 L106 178 L115 158 Z" />
                        {"\n        "}
                        <path fill="#8c612d" d="M95 163 L106 170 L95 178 Z M116 163 L106 170 L116 178 Z" />
                        {"\n        "}
                        <path className="solid" d="M104.5 200 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z M105 220 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z M105.5 240 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M108 226 Q116 238 121 226" />
                        {"\n        "}
                        <path fill="#a37338" d="M88 160 L102 200 L92 196 L82 164 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M124 160 L112 198 L120 194 L130 164 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#c48a62" d="M96 122 L111 122 L112 160 L95 160 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M66 162 L138 160 L144 250 L146 362 L120 364 L114 246 L96 246 L90 364 L62 362 L66 250 Z" />
                        {"\n        "}
                        <path fill="#dbac61" d="M91 166 L118 164 L123 260 L106 274 L90 260 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M96 158 L106 178 L115 158 Z" />
                        {"\n        "}
                        <path fill="#8c612d" d="M95 163 L106 170 L95 178 Z M116 163 L106 170 L116 178 Z" />
                        {"\n        "}
                        <path className="solid" d="M104.5 200 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z M105 220 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z M105.5 240 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M108 226 Q116 238 121 226" />
                        {"\n        "}
                        <path fill="#a37338" d="M88 160 L102 200 L92 196 L82 164 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M124 160 L112 198 L120 194 L130 164 Z" />
                      </g>
                    </g>
                    <g transform="rotate(-6 102 302) rotate(-4 104 124)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#c48a62" d="M86 80 Q76 80 78 92 Q80 100 88 98 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M82 76 Q82 46 106 44 Q129 46 131 70 Q145 78 143 92 Q141 102 129 100 Q131 104 128 107 Q120 122 104 122 Q88 120 84 104 Q80 92 82 76 Z" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M80 90 Q70 70 78 54 Q74 40 90 36 Q94 26 108 30 Q120 22 128 34 Q142 34 136 50 Q128 44 120 49 Q110 41 100 49 Q90 47 88 61 Q84 73 88 90 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M84 52 Q90 46 97 48 M103 36 Q111 31 118 36 M80 68 Q84 64 87 66" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M109 63 Q118 56 129 62 Q120 61 110 67 Z" />
                        {"\n        "}
                        <path fill="none" d="M112 75 Q119 71 126 75" />
                        {"\n        "}
                        <path className="solid" d="M116.6 75.5 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M110 75 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M128 101 Q136 96 144 101 Q150 104 153 98 Q154 92 149 92 Q154 88 157 95 Q158 107 144 107 Q136 107 128 104 Q120 106 113 104 Q104 106 101 100 Q98 94 102 92 Q101 98 106 100 Q117 96 128 101 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#c48a62" d="M86 80 Q76 80 78 92 Q80 100 88 98 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M82 76 Q82 46 106 44 Q129 46 131 70 Q145 78 143 92 Q141 102 129 100 Q131 104 128 107 Q120 122 104 122 Q88 120 84 104 Q80 92 82 76 Z" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M80 90 Q70 70 78 54 Q74 40 90 36 Q94 26 108 30 Q120 22 128 34 Q142 34 136 50 Q128 44 120 49 Q110 41 100 49 Q90 47 88 61 Q84 73 88 90 Z" />
                        {"\n        "}
                        <path className="thin" fill="none" d="M84 52 Q90 46 97 48 M103 36 Q111 31 118 36 M80 68 Q84 64 87 66" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M109 63 Q118 56 129 62 Q120 61 110 67 Z" />
                        {"\n        "}
                        <path fill="none" d="M112 75 Q119 71 126 75" />
                        {"\n        "}
                        <path className="solid" d="M116.6 75.5 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0 Z" />
                        {"\n        "}
                        <path fill="none" d="M110 75 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" />
                        {"\n        "}
                        <path fill="#efe6d4" d="M128 101 Q136 96 144 101 Q150 104 153 98 Q154 92 149 92 Q154 88 157 95 Q158 107 144 107 Q136 107 128 104 Q120 106 113 104 Q104 106 101 100 Q98 94 102 92 Q101 98 106 100 Q117 96 128 101 Z" />
                      </g>
                      {"\n        "}
                      <animateTransform attributeName="transform" type="rotate" additive="sum" dur="5s" repeatCount="indefinite" values="0 104 124; 0 104 124; -2 104 124; -7 104 124; -2 104 124; 0 104 124; 0 104 124" keyTimes="0; 0.16; 0.32; 0.48; 0.58; 0.74; 1" calcMode="spline" keySplines="0 0 1 1; .45 0 .3 1; .4 0 .6 1; .4 0 .6 1; .45 0 .3 1; 0 0 1 1" />
                    </g>
                    <g transform="rotate(-6 102 302) rotate(-28 121 170)">
                      <g className="char-fill" transform="translate(3 2.5)">
                        {"\n        "}
                        <path fill="#6b4a2b" d="M121 254 L127 254 L154 464 L147 464 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M112 160 L131 162 L133 250 L114 252 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M114 247 L133 245 L133 255 L114 257 Z" />
                        {"\n        "}
                        <path fill="#dbac61" d="M118 252 a6.5 6.5 0 1 0 13 0 a6.5 6.5 0 1 0 -13 0 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M114 257 Q124 253 134 259 Q135 271 125 273 Q114 271 114 263 Z" />
                      </g>
                      <g className="char-ink">
                        {"\n        "}
                        <path fill="#6b4a2b" d="M121 254 L127 254 L154 464 L147 464 Z" />
                        {"\n        "}
                        <path fill="#a37338" d="M112 160 L131 162 L133 250 L114 252 Z" />
                        {"\n        "}
                        <path fill="#fbf2e0" d="M114 247 L133 245 L133 255 L114 257 Z" />
                        {"\n        "}
                        <path fill="#dbac61" d="M118 252 a6.5 6.5 0 1 0 13 0 a6.5 6.5 0 1 0 -13 0 Z" />
                        {"\n        "}
                        <path fill="#c48a62" d="M114 257 Q124 253 134 259 Q135 271 125 273 Q114 271 114 263 Z" />
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
