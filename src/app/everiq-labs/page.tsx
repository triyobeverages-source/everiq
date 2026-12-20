import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import "@/styles/everiq-labs.css";
import "@/styles/home.inline.css";

export const metadata: Metadata = {
  title: { absolute: "Everiq Labs — Everiq" },
  description: "Tell us what you're in the mood for, pick your Everiq and discover a combination worth trying.",
  openGraph: {
    type: "website",
    title: "Everiq Labs — Everiq",
    description: "Tell us what you're in the mood for, pick your Everiq and discover a combination worth trying.",
    siteName: "Everiq",
  },
};

export default function EveriqLabsPage() {
  return (
    <SiteShell current="/everiq-labs/">
      <section className="intro container" aria-labelledby="labs-title" data-astro-cid-oemqixki="">
        <h1 id="labs-title" className="intro__title" data-astro-cid-oemqixki="">
          <span className="lw" data-astro-cid-ij447lg7="">
            <svg className="lw__logo" viewBox="2166 660.5 289.5 58.5" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Everiq" focusable="false">
              <defs>
                <clipPath id="logo-clip-labs-title">
                  <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" />
                </clipPath>
              </defs>
              <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" fill="currentColor" />
              <g clipPath="url(#logo-clip-labs-title)">
                <path d="M3633.3,301.6c4.9-8.3,13.5,4.1,24.6,0.1c11.9-4.3,12.3-6,24.2-1.2c12.4,5,13-6.7,32.3-1.7c10.4,2.7,10.5,3.2,21.5,0.2c11.5-3.2,11.6,6.5,18.9,2.7" transform="matrix(2.20962,0,0,4.11758,-5861.47,-531.974)" fill="#fff" fillOpacity="0.32" fillRule="evenodd" />
              </g>
            </svg>
            <span className="lw__labs" data-astro-cid-ij447lg7="">
              <span className="visually-hidden">Labs</span>
              <span aria-hidden="true">
                <span className="tint tint--0">L</span>
                <span className="tint tint--1">a</span>
                <span className="tint tint--2">b</span>
                <span className="tint tint--3">s</span>
              </span>
            </span>
          </span>
        </h1>
        <p className="intro__sub" data-astro-cid-oemqixki="">You bring the ideas. We’ll help with the mix.</p>
        <p className="intro__body" data-astro-cid-oemqixki="">
          Tell us what you’re in the mood for, pick your Everiq and discover a combination worth trying.
        </p>
      </section>
      <div className="container" data-astro-cid-oemqixki="">
        <form className="lab" data-lab="" data-products={"[{\"slug\":\"plain-and-simple\",\"name\":\"Plain & Simple Tonic Water\",\"variant\":\"Plain & Simple\",\"range\":\"Tonic Water\",\"can\":\"/_astro/plain-and-simple.DyWiwAmT_1pU7yS.webp\"},{\"slug\":\"pink-grapefruit\",\"name\":\"Pink Grapefruit Tonic Water\",\"variant\":\"Pink Grapefruit\",\"range\":\"Tonic Water\",\"can\":\"/_astro/pink-grapefruit.C_RmR62g_Z1huT3i.webp\"},{\"slug\":\"sugar-free\",\"name\":\"Sugar Free Tonic Water\",\"variant\":\"Sugar Free\",\"range\":\"Tonic Water\",\"can\":\"/_astro/sugar-free.Czk3xMC0_1UDcB7.webp\"},{\"slug\":\"ginger-ale\",\"name\":\"Ginger Ale The Original\",\"variant\":\"Original\",\"range\":\"Ginger Ale\",\"can\":\"/_astro/ginger-ale.5zPkhjRd_P0Ymi.webp\"}]"} data-recipes={"[{\"id\":\"the-tonic-shot\",\"name\":\"The Tonic Shot\",\"description\":\"A coffee-and-tonic experiment with a bright, bitter and refreshing finish.\",\"categories\":[\"coffee-experiments\"],\"product\":\"plain-and-simple\",\"ingredients\":[{\"name\":\"Everiq Plain Tonic Water\",\"quantity\":\"120 ml\",\"ref\":\"plain-and-simple\"},{\"name\":\"Cooled espresso\",\"quantity\":\"30 ml\",\"ref\":\"espresso\"},{\"name\":\"Orange peel\",\"quantity\":\"1 strip\",\"ref\":\"orange\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Fill a glass with ice.\",\"Add the tonic water.\",\"Slowly pour the cooled espresso over the back of a spoon.\",\"Garnish with orange peel.\"],\"prepTime\":5,\"difficulty\":\"intermediate\",\"tags\":[\"coffee\",\"espresso\",\"bitter\",\"citrus\",\"experimental\"],\"status\":\"published\"},{\"id\":\"the-pink-caffeine\",\"name\":\"The Pink Caffeine\",\"description\":\"A lively meeting of espresso and pink grapefruit tonic, with a citrus-led finish.\",\"categories\":[\"coffee-experiments\"],\"product\":\"pink-grapefruit\",\"ingredients\":[{\"name\":\"Everiq Pink Grapefruit Tonic Water\",\"quantity\":\"120 ml\",\"ref\":\"pink-grapefruit\"},{\"name\":\"Cooled espresso\",\"quantity\":\"30 ml\",\"ref\":\"espresso\"},{\"name\":\"Grapefruit slice\",\"quantity\":\"1\",\"ref\":\"grapefruit\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Fill a glass with ice.\",\"Add the grapefruit tonic.\",\"Slowly layer the cooled espresso over the drink.\",\"Garnish with a grapefruit slice.\"],\"prepTime\":5,\"difficulty\":\"intermediate\",\"tags\":[\"coffee\",\"espresso\",\"grapefruit\",\"citrus\",\"experimental\"],\"status\":\"published\"},{\"id\":\"the-ginger-brew\",\"name\":\"The Ginger Brew\",\"description\":\"A coffee experiment that brings together chilled cold brew and the warm character of ginger ale.\",\"categories\":[\"coffee-experiments\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"120 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Chilled cold brew\",\"quantity\":\"45 ml\",\"ref\":\"cold-brew\"},{\"name\":\"Lemon juice\",\"quantity\":\"5 ml\",\"ref\":\"lemon\"},{\"name\":\"Lemon peel\",\"quantity\":\"1 strip\",\"ref\":\"lemon\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Fill a glass with ice.\",\"Add cold brew and lemon juice.\",\"Top with ginger ale.\",\"Stir gently and garnish with lemon peel.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"coffee\",\"cold-brew\",\"ginger\",\"lemon\",\"experimental\"],\"status\":\"published\"},{\"id\":\"the-pink-affair\",\"name\":\"The Pink Affair\",\"description\":\"A fruit-forward, citrus-led zero-proof creation with grapefruit at its centre.\",\"categories\":[\"cocktail-builder\"],\"product\":\"pink-grapefruit\",\"ingredients\":[{\"name\":\"Everiq Pink Grapefruit Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"pink-grapefruit\"},{\"name\":\"Orange juice\",\"quantity\":\"20 ml\",\"ref\":\"orange\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Rosemary\",\"quantity\":\"1 small sprig\",\"ref\":\"rosemary\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine the orange and lime juices.\",\"Add ice to a glass.\",\"Pour in the juice mixture and grapefruit tonic.\",\"Stir gently and garnish with rosemary.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"zero-proof\",\"grapefruit\",\"orange\",\"citrus\",\"herbal\"],\"status\":\"published\"},{\"id\":\"the-golden-hour\",\"name\":\"The Golden Hour\",\"description\":\"A warm, fruit-led zero-proof drink with apple, ginger and a hint of lime.\",\"categories\":[\"cocktail-builder\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"150 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Apple juice\",\"quantity\":\"40 ml\",\"ref\":\"apple\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Cinnamon stick\",\"quantity\":\"1 small piece\",\"ref\":\"cinnamon\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine apple juice and lime juice.\",\"Add ice to a glass.\",\"Pour in the juice mixture.\",\"Top with ginger ale.\",\"Garnish with cinnamon.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"zero-proof\",\"apple\",\"ginger\",\"warm-spice\",\"fruity\"],\"status\":\"published\"},{\"id\":\"the-botanical-edit\",\"name\":\"The Botanical Edit\",\"description\":\"A crisp, herbaceous zero-proof creation with cucumber, thyme and tonic.\",\"categories\":[\"cocktail-builder\"],\"product\":\"plain-and-simple\",\"ingredients\":[{\"name\":\"Everiq Plain Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"plain-and-simple\"},{\"name\":\"Cucumber\",\"quantity\":\"3 slices\",\"ref\":\"cucumber\"},{\"name\":\"Thyme\",\"quantity\":\"1 small sprig\",\"ref\":\"thyme\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Gently press cucumber and thyme with lime juice.\",\"Add ice.\",\"Pour in the tonic water.\",\"Stir gently and garnish with thyme.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"zero-proof\",\"botanical\",\"cucumber\",\"thyme\",\"citrus\"],\"status\":\"published\"},{\"id\":\"the-golden-citrus\",\"name\":\"The Golden Citrus\",\"description\":\"A bright, citrus-led zero-proof drink with lemon and a clean tonic finish.\",\"categories\":[\"cocktail-builder\"],\"product\":\"sugar-free\",\"ingredients\":[{\"name\":\"Everiq Sugar Free Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"sugar-free\"},{\"name\":\"Fresh lemon juice\",\"quantity\":\"15 ml\",\"ref\":\"lemon\"},{\"name\":\"Orange juice\",\"quantity\":\"20 ml\",\"ref\":\"orange\"},{\"name\":\"Orange peel\",\"quantity\":\"1 strip\",\"ref\":\"orange\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine lemon juice and orange juice.\",\"Add ice to a glass.\",\"Pour in the juice mixture.\",\"Top with Sugar Free Tonic Water.\",\"Stir gently and garnish with orange peel.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"zero-proof\",\"sugar-free\",\"orange\",\"lemon\",\"citrus\"],\"status\":\"published\"},{\"id\":\"the-green-hour\",\"name\":\"The Green Hour\",\"description\":\"A cooling combination of cucumber, mint and lime.\",\"categories\":[\"teetotaler-mixes\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"150 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Cucumber\",\"quantity\":\"4 slices\",\"ref\":\"cucumber\"},{\"name\":\"Mint\",\"quantity\":\"5 leaves\",\"ref\":\"mint\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Gently press cucumber and mint with lime juice.\",\"Add ice.\",\"Top with ginger ale.\",\"Stir gently and garnish with cucumber.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"alcohol-free\",\"cucumber\",\"mint\",\"lime\",\"refreshing\"],\"status\":\"published\"},{\"id\":\"berry-in-the-moment\",\"name\":\"Berry In The Moment\",\"description\":\"A fruity, slightly tart combination of berries and pink grapefruit tonic.\",\"categories\":[\"teetotaler-mixes\"],\"product\":\"pink-grapefruit\",\"ingredients\":[{\"name\":\"Everiq Pink Grapefruit Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"pink-grapefruit\"},{\"name\":\"Strawberries\",\"quantity\":\"3\",\"ref\":\"strawberry\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Honey\",\"quantity\":\"5 ml\",\"ref\":\"honey\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Mash strawberries with honey and lime juice.\",\"Add ice.\",\"Pour in the grapefruit tonic.\",\"Stir gently.\"],\"prepTime\":7,\"difficulty\":\"easy\",\"tags\":[\"alcohol-free\",\"strawberry\",\"grapefruit\",\"fruity\",\"tart\"],\"status\":\"published\"},{\"id\":\"pear-and-proper\",\"name\":\"Pear & Proper\",\"description\":\"A mellow combination of pear, rosemary and ginger.\",\"categories\":[\"teetotaler-mixes\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"150 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Pear juice\",\"quantity\":\"40 ml\",\"ref\":\"pear\"},{\"name\":\"Rosemary\",\"quantity\":\"1 small sprig\",\"ref\":\"rosemary\"},{\"name\":\"Lemon juice\",\"quantity\":\"5 ml\",\"ref\":\"lemon\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine pear juice and lemon juice.\",\"Add ice.\",\"Top with ginger ale.\",\"Garnish with rosemary.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"alcohol-free\",\"pear\",\"rosemary\",\"ginger\",\"botanical\"],\"status\":\"published\"},{\"id\":\"the-quiet-garden\",\"name\":\"The Quiet Garden\",\"description\":\"A delicate botanical combination of cucumber, basil and tonic.\",\"categories\":[\"teetotaler-mixes\"],\"product\":\"plain-and-simple\",\"ingredients\":[{\"name\":\"Everiq Plain Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"plain-and-simple\"},{\"name\":\"Cucumber\",\"quantity\":\"2 slices\",\"ref\":\"cucumber\"},{\"name\":\"Basil\",\"quantity\":\"2 leaves\",\"ref\":\"basil\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Gently press cucumber and basil with lime juice.\",\"Add ice.\",\"Pour in the tonic water.\",\"Stir gently.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"alcohol-free\",\"botanical\",\"cucumber\",\"basil\",\"refreshing\"],\"status\":\"published\"},{\"id\":\"the-citrus-affair\",\"name\":\"The Citrus Affair\",\"description\":\"A bright, layered citrus combination with orange and grapefruit.\",\"categories\":[\"teetotaler-mixes\"],\"product\":\"pink-grapefruit\",\"ingredients\":[{\"name\":\"Everiq Pink Grapefruit Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"pink-grapefruit\"},{\"name\":\"Orange juice\",\"quantity\":\"30 ml\",\"ref\":\"orange\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Orange slice\",\"quantity\":\"1\",\"ref\":\"orange\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine orange juice and lime juice.\",\"Add ice.\",\"Pour in the grapefruit tonic.\",\"Stir gently and garnish with orange.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"alcohol-free\",\"citrus\",\"orange\",\"grapefruit\",\"fruity\"],\"status\":\"published\"},{\"id\":\"the-apple-cooler\",\"name\":\"The Apple Cooler\",\"description\":\"An easy everyday combination of apple, lime and ginger ale.\",\"categories\":[\"everyday-refreshments\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"150 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Apple juice\",\"quantity\":\"40 ml\",\"ref\":\"apple\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Green apple\",\"quantity\":\"2 slices\",\"ref\":\"apple\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Combine apple juice and lime juice.\",\"Add ice.\",\"Top with ginger ale.\",\"Garnish with green apple.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"everyday\",\"apple\",\"ginger\",\"lime\",\"fruity\"],\"status\":\"published\"},{\"id\":\"lemon-theory\",\"name\":\"Lemon Theory\",\"description\":\"A straightforward lemon-led tonic with a fresh citrus finish.\",\"categories\":[\"everyday-refreshments\"],\"product\":\"sugar-free\",\"ingredients\":[{\"name\":\"Everiq Sugar Free Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"sugar-free\"},{\"name\":\"Lemon juice\",\"quantity\":\"15 ml\",\"ref\":\"lemon\"},{\"name\":\"Orange slice\",\"quantity\":\"1\",\"ref\":\"orange\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Add lemon juice to a glass.\",\"Fill with ice.\",\"Pour in Sugar Free Tonic Water.\",\"Stir gently and garnish with orange.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"everyday\",\"sugar-free\",\"lemon\",\"citrus\",\"simple\"],\"status\":\"published\"},{\"id\":\"the-ginger-garden\",\"name\":\"The Ginger Garden\",\"description\":\"A simple, aromatic ginger ale refreshment with cucumber and lime.\",\"categories\":[\"everyday-refreshments\"],\"product\":\"ginger-ale\",\"ingredients\":[{\"name\":\"Everiq Ginger Ale\",\"quantity\":\"150 ml\",\"ref\":\"ginger-ale\"},{\"name\":\"Cucumber\",\"quantity\":\"3 slices\",\"ref\":\"cucumber\"},{\"name\":\"Lime juice\",\"quantity\":\"10 ml\",\"ref\":\"lime\"},{\"name\":\"Mint\",\"quantity\":\"3 leaves\",\"ref\":\"mint\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Gently press cucumber and mint with lime juice.\",\"Add ice.\",\"Pour in ginger ale.\",\"Stir gently.\"],\"prepTime\":5,\"difficulty\":\"easy\",\"tags\":[\"everyday\",\"ginger\",\"cucumber\",\"mint\",\"lime\"],\"status\":\"published\"},{\"id\":\"the-pink-pause\",\"name\":\"The Pink Pause\",\"description\":\"A simple grapefruit and citrus refreshment with a bright, clean finish.\",\"categories\":[\"everyday-refreshments\"],\"product\":\"pink-grapefruit\",\"ingredients\":[{\"name\":\"Everiq Pink Grapefruit Tonic Water\",\"quantity\":\"150 ml\",\"ref\":\"pink-grapefruit\"},{\"name\":\"Lime juice\",\"quantity\":\"5 ml\",\"ref\":\"lime\"},{\"name\":\"Grapefruit wedge\",\"quantity\":\"1\",\"ref\":\"grapefruit\"},{\"name\":\"Ice\",\"quantity\":\"As needed\",\"ref\":\"ice\"}],\"steps\":[\"Fill a glass with ice.\",\"Add lime juice.\",\"Pour in Pink Grapefruit Tonic Water.\",\"Garnish with grapefruit.\"],\"prepTime\":3,\"difficulty\":\"easy\",\"tags\":[\"everyday\",\"grapefruit\",\"citrus\",\"simple\",\"refreshing\"],\"status\":\"published\"}]"} noValidate data-astro-cid-wgftldx6="">
          <section className="step" aria-labelledby="step-mood" data-astro-cid-wgftldx6="">
            <header className="step__head" data-astro-cid-wgftldx6="">
              <span className="step__no" aria-hidden="true" data-astro-cid-wgftldx6="">01</span>
              <h2 id="step-mood" className="step__title" data-astro-cid-wgftldx6="">What are you in the mood for?</h2>
            </header>
            <div className="moods" data-astro-cid-wgftldx6="">
              <label className="mood" data-astro-cid-wgftldx6="">
                <input type="radio" name="mood" value="coffee-experiments" data-astro-cid-wgftldx6="" />
                <span className="mood__label" data-astro-cid-wgftldx6="">Coffee Experiments</span>
                <span className="mood__line" data-astro-cid-wgftldx6="">Coffee meets fizz. Unexpected combinations.</span>
              </label>
              <label className="mood" data-astro-cid-wgftldx6="">
                <input type="radio" name="mood" value="cocktail-builder" data-astro-cid-wgftldx6="" />
                <span className="mood__label" data-astro-cid-wgftldx6="">Cocktail Builder</span>
                <span className="mood__line" data-astro-cid-wgftldx6="">Zero-proof cocktail-style creations.</span>
              </label>
              <label className="mood" data-astro-cid-wgftldx6="">
                <input type="radio" name="mood" value="teetotaler-mixes" data-astro-cid-wgftldx6="" />
                <span className="mood__label" data-astro-cid-wgftldx6="">Teetotaler Mixes</span>
                <span className="mood__line" data-astro-cid-wgftldx6="">Thoughtful, alcohol-free drinks.</span>
              </label>
              <label className="mood" data-astro-cid-wgftldx6="">
                <input type="radio" name="mood" value="everyday-refreshments" data-astro-cid-wgftldx6="" />
                <span className="mood__label" data-astro-cid-wgftldx6="">Everyday Refreshments</span>
                <span className="mood__line" data-astro-cid-wgftldx6="">Easy drinks for any part of the day.</span>
              </label>
              <label className="mood" data-astro-cid-wgftldx6="">
                <input type="radio" name="mood" value="surprise-me" data-astro-cid-wgftldx6="" />
                <span className="mood__label" data-astro-cid-wgftldx6="">Surprise me</span>
                <span className="mood__line" data-astro-cid-wgftldx6="">Let us pick something for you.</span>
              </label>
            </div>
          </section>
          <section className="step" aria-labelledby="step-everiq" data-astro-cid-wgftldx6="">
            <header className="step__head" data-astro-cid-wgftldx6="">
              <span className="step__no" aria-hidden="true" data-astro-cid-wgftldx6="">02</span>
              <h2 id="step-everiq" className="step__title" data-astro-cid-wgftldx6="">Pick your Everiq</h2>
            </header>
            <div className="cans" data-cans="" data-astro-cid-wgftldx6="">
              <label className="can" data-product="plain-and-simple" data-astro-cid-wgftldx6="">
                <input type="radio" name="product" value="plain-and-simple" data-astro-cid-wgftldx6="" />
                <img src="/_astro/plain-and-simple.DyWiwAmT_ZtCVDb.webp" srcSet="/_astro/plain-and-simple.DyWiwAmT_ZUCpWp.webp 120w, /_astro/plain-and-simple.DyWiwAmT_Zi7cRr.webp 180w, /_astro/plain-and-simple.DyWiwAmT_Ld2Br.webp 240w" alt="" sizes="(max-width: 559px) 30vw, 12vw" data-astro-cid-wgftldx6="true" loading="lazy" decoding="async" width="1276" height="3272" className="can__img" />
                <span className="can__variant" data-astro-cid-wgftldx6="">{"Plain & Simple"}</span>
                <span className="can__range t-label" data-astro-cid-wgftldx6="">Tonic Water</span>
              </label>
              <label className="can" data-product="sugar-free" data-astro-cid-wgftldx6="">
                <input type="radio" name="product" value="sugar-free" data-astro-cid-wgftldx6="" />
                <img src="/_astro/sugar-free.Czk3xMC0_Zunsy.webp" srcSet="/_astro/sugar-free.Czk3xMC0_Z2osI08.webp 120w, /_astro/sugar-free.Czk3xMC0_Z1ksvhs.webp 180w, /_astro/sugar-free.Czk3xMC0_ZepfGv.webp 240w" alt="" sizes="(max-width: 559px) 30vw, 12vw" data-astro-cid-wgftldx6="true" loading="lazy" decoding="async" width="1275" height="3272" className="can__img" />
                <span className="can__variant" data-astro-cid-wgftldx6="">Sugar Free</span>
                <span className="can__range t-label" data-astro-cid-wgftldx6="">Tonic Water</span>
              </label>
              <label className="can" data-product="ginger-ale" data-astro-cid-wgftldx6="">
                <input type="radio" name="product" value="ginger-ale" data-astro-cid-wgftldx6="" />
                <img src="/_astro/ginger-ale.5zPkhjRd_ZNC8Xu.webp" srcSet="/_astro/ginger-ale.5zPkhjRd_114GXR.webp 120w, /_astro/ginger-ale.5zPkhjRd_254TGx.webp 180w, /_astro/ginger-ale.5zPkhjRd_Z1k2sVk.webp 240w" alt="" sizes="(max-width: 559px) 30vw, 12vw" data-astro-cid-wgftldx6="true" loading="lazy" decoding="async" width="1276" height="3272" className="can__img" />
                <span className="can__variant" data-astro-cid-wgftldx6="">Original</span>
                <span className="can__range t-label" data-astro-cid-wgftldx6="">Ginger Ale</span>
              </label>
              <label className="can" data-product="pink-grapefruit" data-astro-cid-wgftldx6="">
                <input type="radio" name="product" value="pink-grapefruit" data-astro-cid-wgftldx6="" />
                <img src="/_astro/pink-grapefruit.C_RmR62g_Z1FAS81.webp" srcSet="/_astro/pink-grapefruit.C_RmR62g_1A3UiA.webp 120w, /_astro/pink-grapefruit.C_RmR62g_eKyT.webp 180w, /_astro/pink-grapefruit.C_RmR62g_Z2nO3LO.webp 240w" alt="" sizes="(max-width: 559px) 30vw, 12vw" data-astro-cid-wgftldx6="true" loading="lazy" decoding="async" width="1275" height="3272" className="can__img" />
                <span className="can__variant" data-astro-cid-wgftldx6="">Pink Grapefruit</span>
                <span className="can__range t-label" data-astro-cid-wgftldx6="">Tonic Water</span>
              </label>
            </div>
          </section>
          <section className="step" aria-labelledby="step-spirit" data-spirit-step="" data-astro-cid-wgftldx6="">
            <header className="step__head" data-astro-cid-wgftldx6="">
              <span className="step__no" aria-hidden="true" data-astro-cid-wgftldx6="">03</span>
              <h2 id="step-spirit" className="step__title" data-astro-cid-wgftldx6="">
                {"Pick your spirit "}
                <span className="step__optional" data-astro-cid-wgftldx6="">Optional</span>
              </h2>
            </header>
            <div className="spirits" role="radiogroup" aria-labelledby="step-spirit" data-astro-cid-wgftldx6="">
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="none" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">No alcohol</span>
              </label>
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="gin" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Gin</span>
              </label>
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="vodka" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Vodka</span>
              </label>
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="rum" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Rum</span>
              </label>
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="whisky" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Whisky</span>
              </label>
              <label className="pill" data-astro-cid-wgftldx6="">
                <input type="radio" name="spirit" value="tequila" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Tequila</span>
              </label>
            </div>
            <p className="spirit-note" data-spirit-note="" data-astro-cid-wgftldx6="">
              For adults of legal drinking age only. Please drink responsibly.
            </p>
          </section>
          <section className="step" aria-labelledby="step-kitchen" data-astro-cid-wgftldx6="">
            <header className="step__head" data-astro-cid-wgftldx6="">
              <span className="step__no" aria-hidden="true" data-astro-cid-wgftldx6="">04</span>
              <h2 id="step-kitchen" className="step__title" data-astro-cid-wgftldx6="">
                {"What’s in your kitchen? "}
                <span className="step__optional" data-astro-cid-wgftldx6="">Optional</span>
              </h2>
            </header>
            <label className="search" data-astro-cid-wgftldx6="">
              <span className="visually-hidden" data-astro-cid-wgftldx6="">Search ingredients</span>
              <input type="search" placeholder="Search ingredients" autoComplete="off" data-search="" data-astro-cid-wgftldx6="" />
            </label>
            <div className="chips" data-chips="" data-astro-cid-wgftldx6="">
              <label className="pill chip" data-name="lemon lemons nimbu lemon juice lemon peel fresh lemon juice" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="lemon" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Lemon</span>
              </label>
              <label className="pill chip" data-name="lime limes lime juice lime wedge" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="lime" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Lime</span>
              </label>
              <label className="pill chip" data-name="orange oranges orange peel orange juice orange slice santra" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="orange" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Orange</span>
              </label>
              <label className="pill chip" data-name="grapefruit grapefruits grapefruit slice grapefruit wedge" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="grapefruit" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Grapefruit</span>
              </label>
              <label className="pill chip" data-name="apple apples apple juice green apple seb" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="apple" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Apple</span>
              </label>
              <label className="pill chip" data-name="pear pears pear juice nashpati" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="pear" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Pear</span>
              </label>
              <label className="pill chip" data-name="strawberries strawberry strawberries" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="strawberry" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Strawberries</span>
              </label>
              <label className="pill chip" data-name="cucumber cucumbers kheera" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="cucumber" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Cucumber</span>
              </label>
              <label className="pill chip" data-name="mint mint leaves pudina fresh mint" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="mint" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Mint</span>
              </label>
              <label className="pill chip" data-name="basil basil leaves sweet basil" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="basil" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Basil</span>
              </label>
              <label className="pill chip" data-name="rosemary rosemary sprig" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="rosemary" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Rosemary</span>
              </label>
              <label className="pill chip" data-name="thyme thyme sprig" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="thyme" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Thyme</span>
              </label>
              <label className="pill chip" data-name="cinnamon cinnamon stick dalchini" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="cinnamon" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Cinnamon</span>
              </label>
              <label className="pill chip" data-name="honey shahad" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="honey" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Honey</span>
              </label>
              <label className="pill chip" data-name="espresso espresso shot coffee shot coffee cooled espresso" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="espresso" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Espresso</span>
              </label>
              <label className="pill chip" data-name="cold brew cold brew coffee coldbrew chilled cold brew" data-astro-cid-wgftldx6="">
                <input type="checkbox" name="ingredient" value="cold-brew" data-astro-cid-wgftldx6="" />
                <span data-astro-cid-wgftldx6="">Cold brew</span>
              </label>
              <p className="chips__empty" data-chips-empty="" hidden data-astro-cid-wgftldx6="">
                No ingredient by that name yet. Add it below.
              </p>
            </div>
            <label className="free" data-astro-cid-wgftldx6="">
              <span className="free__label" data-astro-cid-wgftldx6="">Anything else?</span>
              <input type="text" name="freeText" placeholder="e.g. lemons, basil" autoComplete="off" data-astro-cid-wgftldx6="" />
              <span className="free__hint" data-astro-cid-wgftldx6="">
                Separate with commas. We only use ingredients from our list.
              </span>
            </label>
          </section>
          <div className="find" data-astro-cid-wgftldx6="">
            <button type="submit" className="find__btn" data-astro-cid-wgftldx6="">Find my mix</button>
            <p className="find__error" data-error="" role="alert" hidden data-astro-cid-wgftldx6="">
              Pick a mood or an Everiq to start.
            </p>
          </div>
        </form>
        <section className="results" data-results="" hidden aria-labelledby="results-title" tabIndex={-1} data-astro-cid-wgftldx6="">
          <header className="results__head" data-astro-cid-wgftldx6="">
            <h2 id="results-title" className="results__title" data-astro-cid-wgftldx6="">Your mix</h2>
            <p className="results__count t-label" data-count-label="" data-astro-cid-wgftldx6="" />
          </header>
          <p className="results__note" data-note="" hidden data-astro-cid-wgftldx6="" />
          <div data-mix="" data-astro-cid-wgftldx6="" />
          <div className="actions" data-actions="" data-astro-cid-wgftldx6="">
            <a className="act act--primary" data-view="" href="#" data-astro-cid-wgftldx6="">View recipe</a>
            <button type="button" className="act" data-next="" data-astro-cid-wgftldx6="">Try another</button>
            <button type="button" className="act" data-explore="" data-astro-cid-wgftldx6="">Explore another Everiq</button>
            <button type="button" className="act" data-share="" data-astro-cid-wgftldx6="">Share recipe</button>
            <button type="button" className="act act--quiet" data-reset="" data-astro-cid-wgftldx6="">Start again</button>
          </div>
          <p className="visually-hidden" aria-live="polite" data-live="" data-astro-cid-wgftldx6="" />
        </section>
        <Script src="/_astro/LabBuilder.astro_astro_type_script_index_0_lang.CSjdQG1s.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
      </div>
    </SiteShell>
  );
}
