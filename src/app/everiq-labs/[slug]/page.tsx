import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import { recipes } from "@/data/recipes";
import "@/styles/recipe.inline.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(recipes).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = recipes[slug];
  if (!r) return {};
  return {
    title: { absolute: r.title },
    description: r.description,
    openGraph: { type: "website", title: r.title, description: r.description, siteName: "Everiq" },
  };
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const r = recipes[slug];
  if (!r) notFound();
  const c = { "data-astro-cid-k7ofvfli": "" };
  return (
    <SiteShell current="/everiq-labs/">
      <article className="recipe container" data-product={r.product} {...c}>
        <a className="back t-label" href="/everiq-labs/" {...c}>← Everiq Labs</a>
        <div className="recipe__grid" {...c}>
          <div className="recipe__visual" {...c}>
            <img src={r.image.src} srcSet={r.image.srcSet} alt={r.image.alt} sizes={r.image.sizes} data-astro-cid-k7ofvfli="true" loading="lazy" decoding="async" width={r.image.width} height={r.image.height} />
          </div>
          <div className="recipe__body" {...c}>
            <p className="kicker t-label" {...c}>{r.kicker}</p>
            <h1 className="recipe__name" {...c}>{r.name}</h1>
            <p className="recipe__desc" {...c}>{r.desc}</p>
            <p className="tags" {...c}>{r.tags}</p>
            <div className="cols" {...c}>
              <section aria-labelledby="need" {...c}>
                <h2 id="need" {...c}>You’ll need</h2>
                <ul {...c}>
                  {r.need.map((item, i) => (
                    <li key={i} {...c}>{item}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="method" {...c}>
                <h2 id="method" {...c}>Method</h2>
                <ol {...c}>
                  {r.method.map((step, i) => (
                    <li key={i} {...c}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>
            <aside className="spirit" data-spirit="" hidden {...c}>
              <h2 data-spirit-title="" {...c} />
              <p data-spirit-text="" {...c} />
              <p className="spirit__age" {...c}>For adults of legal drinking age only. Please drink responsibly.</p>
            </aside>
            <div className="mixed" {...c}>
              <p {...c}>
                {"Mixed with "}
                <a href={r.productHref} {...c}>{r.productLabel}</a>
              </p>
              <a className="order" href={r.orderHref} target="_blank" rel="noopener" {...c}>
                Order on WhatsApp
                <span className="visually-hidden" {...c}>{" (opens in a new tab)"}</span>
              </a>
            </div>
          </div>
        </div>
      </article>
      <Script src="/_astro/_recipe_.astro_astro_type_script_index_0_lang.DTd4kgRx.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
    </SiteShell>
  );
}
