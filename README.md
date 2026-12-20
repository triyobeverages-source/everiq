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
    api/enquiry/route.ts        Partner form endpoint (port of the old api/enquiry.php, sends via Resend)
  components/
    SiteShell.tsx               Skip link + header + <main> + footer + cookie banner (the old BaseLayout)
    SiteHeader.tsx / SiteFooter.tsx / CookieConsent.tsx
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
