# Everiq website (Next.js)

Next.js 15 (App Router) version of the Everiq site. It renders the same markup, CSS, images,
fonts and scripts as the original Astro build, so every page looks and behaves the same.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-check + lint included)
npm start
```

## How it is put together

```
src/
  app/
    layout.tsx                  <html>/<body>, base CSS, favicon, theme colour
    page.tsx                    Home
    our-story/ collection/ build-your-box/ everiq-labs/ faq/ partner/ privacy-policy/
    everiq-labs/[slug]/page.tsx One template for all 17 recipe pages (data in src/data/recipes.ts)
    not-found.tsx               404 page
    checkout/ order-confirmed/  Checkout (delivery details + Razorpay) and the thank-you page
    api/enquiry/route.ts        Partner form endpoint (port of the old api/enquiry.php, sends via Resend)
    api/checkout/order/         Prices the cart on the server and creates the Razorpay order
    api/checkout/verify/        Checks the payment signature, confirms the payment, emails the order
    api/razorpay/webhook/       Razorpay's own confirmation (if the customer closed the page early)
  lib/
    shop.ts                     Price list, pack sizes, box sizes: the ONLY place prices live
    orders.ts / razorpay.ts     Order details, emails, Razorpay API calls and signature checks
  components/
    SiteShell.tsx               Skip link + header + <main> + footer + cookie banner (the old BaseLayout)
    SiteHeader.tsx / SiteFooter.tsx / CookieConsent.tsx
    CartDrawer.tsx              The cart panel (run by public/scripts/cart.js)
  data/
    recipes.ts                  Everiq Labs recipe content
    partner-form.json           Partner form definition (questions, states, dial codes)
  styles/
    base.css                    Global styles + @font-face (Barlow Condensed, Zilla Slab, Sofia Sans Condensed, Archivo)
    home.css, collection.css, everiq-labs.css, build-your-box.css, partner.css, *.inline.css
public/
  _astro/                       Fonts, responsive images and the original page scripts (Lab builder, support chat, recipe)
  scripts/                      Page scripts (header/menu, cookie consent, box builder, collection, FAQ, partner form)
  textures/, favicon.svg
```

Notes
- CSS is the original compiled CSS. Components keep their `data-astro-cid-*` attributes because the
  scoped selectors depend on them; keep those attributes when editing markup.
- Links are plain `<a>` tags (full page loads, like the original) so each page's scripts start fresh.
- `/art-of-mixing/` permanently redirects to `/everiq-labs/` (see `next.config.mjs`).
- URLs keep their trailing slash (`trailingSlash: true`), same as the original site.

## Partner form email (Resend)

1. Create an API key at https://resend.com and verify the `triyobeverages.com` domain (add its DNS records in GoDaddy).
2. Set `RESEND_API_KEY` (locally in `.env.local`, on Vercel under Project → Settings → Environment Variables).

The endpoint keeps the PHP version's rules: same-site posts only, hidden spam trap, minimum fill time,
5 enquiries per visitor per 10 minutes, field validation against `partner-form.json`, an email to
business@triyobeverages.com with Reply-To set to the visitor, and an acknowledgement email to the visitor.
Each enquiry is also written to the server log (serverless hosting has no disk for the old enquiries file).

## Cart and checkout (Razorpay)

How an order works:
1. **Cart.** "Add to cart" on the Collection page (packs of 6/8/12/16/24) and Build Your Box (full
   boxes of 6/12/24) puts items in the cart. The cart is kept in the visitor's browser
   (`localStorage["everiq-cart"]`, see `public/scripts/cart.js`). Delivery is free.
2. **Checkout** (`/checkout/`, `public/scripts/checkout.js`). The visitor enters delivery details.
   `/api/checkout/order/` re-prices the cart from `src/lib/shop.ts` (prices from the browser are
   ignored) and creates a Razorpay order for that exact amount. Razorpay's payment window opens.
3. **Confirmation.** `/api/checkout/verify/` checks Razorpay's signature, asks Razorpay that the
   payment really went through, then emails the order to business@triyobeverages.com (Reply-To:
   the customer) and a confirmation to the customer. `/api/razorpay/webhook/` does the same if the
   customer closed the page before step 3; the order is only ever emailed once.

There is no database: the customer's details and the items are stored on the Razorpay order
("notes"), so every order is also visible in the Razorpay dashboard under Orders. Each paid order
is also added as a row to the team's Google Sheet, if one is set up (see "Orders Google Sheet").

Setup on Vercel (Project → Settings → Environment Variables), then redeploy:
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`: Razorpay dashboard → Account & Settings → API Keys.
  Start with the **test** keys, place a test order, then replace them with the **live** keys.
- `RAZORPAY_WEBHOOK_SECRET`: any long random text. In Razorpay → Account & Settings → Webhooks,
  add `https://www.triyobeverages.com/api/razorpay/webhook/` (keep the final slash), the same
  secret, and the event `payment.captured`.
- `RESEND_API_KEY`: already used by the partner form; order emails use it too.

Payments should be set to capture automatically in Razorpay (the default), otherwise payments
stay "authorized" and Razorpay refunds them after a few days.

To change prices, pack sizes or box sizes: edit `src/lib/shop.ts` **and** the matching numbers in
the Collection / Build Your Box page markup (`data-price`, the quantity options, the size radios).

## Orders Google Sheet

Each paid order is added as one row (date, order number, Test/Live, customer, address, items, cans,
free cans, total, payment method, Razorpay ids) to a Google Sheet, through a small Apps Script web
app attached to the sheet (`google-sheet/orders-sheet.gs`, called from `src/lib/sheet.ts`). No Google
Cloud project, API key or package is needed. An order is never added twice. If the sheet can't be
reached, the emails still go out and the Razorpay webhook retries the sheet later.

Setup:
1. In Google Drive, create a new Google Sheet (e.g. "Everiq orders").
2. In the sheet: Extensions → Apps Script. Delete what's there, paste all of
   `google-sheet/orders-sheet.gs`, and replace `PASTE-YOUR-SECRET-HERE` with your own long random
   text. Save.
3. Deploy → New deployment → type **Web app**. Execute as: **Me**. Who has access: **Anyone**.
   Deploy, allow the permissions Google asks for, and copy the **Web app URL** (ends in `/exec`).
4. In Vercel → Settings → Environment Variables (Production, and Preview if you want test orders
   from previews too): `ORDERS_SHEET_URL` = the Web app URL, `ORDERS_SHEET_SECRET` = the same
   secret text. Redeploy.
5. Place an order. An "Orders" tab with headings appears on the first order.

Don't rename, reorder or delete the columns (you can add your own columns to the right of
"Razorpay order id"). If you change the script, use Deploy → Manage deployments → Edit → New
version, so the URL stays the same.

## Christmas offer (until 31 Dec 2026, 11:59 pm IST)

Every pack or mix box of 6 gets 2 free cans; every pack or mix box of 12 gets 6 free cans
(flavours picked by the team). Set in `OFFER` in `src/lib/shop.ts`. The strip above the header,
the once-per-visit popup (`src/components/OfferPopup.tsx`, `public/scripts/offer.js`), the cart,
checkout and the order emails all switch off by themselves at `endsAt`; no redeploy needed.
Orders created while the offer ran keep their free cans (the Razorpay order gets an `offer` note).
To end it early or run another offer, change `OFFER` and redeploy.

## Out of stock

List flavours in `OUT_OF_STOCK` in `src/lib/shop.ts` (currently none; e.g. `["sugar-free"]`). They show an
"Out of stock" label and can't be chosen on the Collection page or in Build Your Box, are taken
out of carts (with a note), and the server refuses them. Orders created before a flavour went out
of stock are still emailed normally. To bring a flavour back, remove it from the list and redeploy.
