import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import "@/styles/not-found.inline.css";

export const metadata: Metadata = {
  title: { absolute: "Page not found — Everiq" },
  description: "Everiq makes mixers and sparkling drinks that complement what is in your glass instead of overpowering it. Tonic waters and ginger ale for coffee, mocktails, everyday refreshment and more.",
  openGraph: {
    type: "website",
    title: "Page not found — Everiq",
    description: "Everiq makes mixers and sparkling drinks that complement what is in your glass instead of overpowering it. Tonic waters and ginger ale for coffee, mocktails, everyday refreshment and more.",
    siteName: "Everiq",
  },
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="nf container" data-astro-cid-ibpinaeu="">
        <p className="t-label" data-astro-cid-ibpinaeu="">Error 404</p>
        <h1 className="nf__title" data-astro-cid-ibpinaeu="">Lost the fizz.</h1>
        <p className="t-lead" data-astro-cid-ibpinaeu="">
          The page you were looking for isn’t here. It may have moved, or the link may be mistyped.
        </p>
        <a className="link-arrow" href="/" data-astro-cid-ibpinaeu="">Back to home</a>
      </section>
    </SiteShell>
  );
}
