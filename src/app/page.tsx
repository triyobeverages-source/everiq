import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import "@/styles/home.css";
import "@/styles/home.inline.css";

export const metadata: Metadata = {
  title: { absolute: "Everiq — Perfectly Balanced, Thoughtfully Made" },
  description: "Everiq makes mixers and sparkling drinks that complement what is in your glass instead of overpowering it. Tonic waters and ginger ale for coffee, mocktails, everyday refreshment and more.",
  openGraph: {
    type: "website",
    title: "Everiq — Perfectly Balanced, Thoughtfully Made",
    description: "Everiq makes mixers and sparkling drinks that complement what is in your glass instead of overpowering it. Tonic waters and ginger ale for coffee, mocktails, everyday refreshment and more.",
    siteName: "Everiq",
  },
};

export default function HomePage() {
  return (
    <SiteShell current="/" footerRule={false} afterFooter={
        <>
          <div className="sc" data-sc="" data-index={"[{\"id\":\"what-is-everiq\",\"q\":\"So, what is Everiq?\",\"keywords\":[\"what\",\"everiq\",\"brand\",\"mixer\",\"about\",\"product\"],\"section\":\"about\"},{\"id\":\"meaning\",\"q\":\"What does “Everiq” even mean?\",\"keywords\":[\"meaning\",\"name\",\"everiq\",\"intelligent\"],\"section\":\"about\"},{\"id\":\"who\",\"q\":\"Who’s behind it?\",\"keywords\":[\"who\",\"company\",\"owner\",\"manufacturer\",\"fssai\",\"triyo\",\"factory\"],\"section\":\"about\"},{\"id\":\"made-in-india\",\"q\":\"Is it made in India?\",\"keywords\":[\"india\",\"made\",\"manufacturer\"],\"section\":\"about\"},{\"id\":\"alcohol\",\"q\":\"Is there any alcohol in Everiq?\",\"keywords\":[\"alcohol\"],\"section\":\"about\"},{\"id\":\"lineup\",\"q\":\"What’s in the lineup?\",\"keywords\":[\"lineup\",\"range\",\"flavour\",\"product\",\"size\",\"ml\",\"variant\"],\"section\":\"range\"},{\"id\":\"which-one\",\"q\":\"Okay, but which one’s for me?\",\"keywords\":[\"which\",\"choose\",\"recommend\",\"best\",\"pick\",\"suggest\",\"favourite\"],\"section\":\"range\"},{\"id\":\"plain-vs-sugar-free\",\"q\":\"What’s the difference between Plain & Simple and Sugar Free?\",\"keywords\":[\"difference\",\"plain\",\"sugarfree\",\"compare\",\"versus\"],\"section\":\"range\"},{\"id\":\"ginger-ale-tonic\",\"q\":\"Is Ginger Ale a tonic water?\",\"keywords\":[\"ginger\",\"tonic\"],\"section\":\"range\"},{\"id\":\"calories-sugar\",\"q\":\"How many calories and how much sugar are we talking?\",\"keywords\":[\"calorie\",\"sugar\",\"nutrition\",\"sodium\",\"salt\",\"fat\",\"protein\",\"energy\",\"sweetener\"],\"section\":\"ingredients\"},{\"id\":\"ingredients-list\",\"q\":\"What actually goes into each can?\",\"keywords\":[\"ingredient\",\"contain\",\"inside\",\"preservative\",\"flavouring\",\"colour\",\"additive\",\"artificial\"],\"section\":\"ingredients\"},{\"id\":\"quinine\",\"q\":\"What’s quinine, and why is it in my tonic?\",\"keywords\":[\"quinine\",\"bitter\"],\"section\":\"ingredients\"},{\"id\":\"real-juice\",\"q\":\"Is there real grapefruit or ginger juice in the drinks?\",\"keywords\":[\"juice\",\"real\",\"fruit\",\"grapefruit\",\"ginger\"],\"section\":\"ingredients\"},{\"id\":\"vegetarian\",\"q\":\"Is Everiq vegetarian?\",\"keywords\":[\"vegetarian\",\"veg\"],\"section\":\"ingredients\"},{\"id\":\"caffeine\",\"q\":\"Is there caffeine in it?\",\"keywords\":[\"caffeine\",\"sleep\"],\"section\":\"ingredients\"},{\"id\":\"diabetes\",\"q\":\"I’m managing diabetes. Is Sugar Free okay for me?\",\"keywords\":[\"diabetes\",\"sugarfree\",\"health\",\"doctor\"],\"section\":\"health\"},{\"id\":\"kids\",\"q\":\"Can kids drink Everiq?\",\"keywords\":[\"kid\",\"age\"],\"section\":\"health\"},{\"id\":\"pregnancy\",\"q\":\"I’m pregnant or breastfeeding. Can I have Everiq?\",\"keywords\":[\"pregnant\",\"medication\",\"doctor\",\"health\",\"allergy\"],\"section\":\"health\"},{\"id\":\"best-serve\",\"q\":\"What’s the best way to serve it?\",\"keywords\":[\"serve\",\"pour\",\"ice\",\"cold\",\"garnish\",\"glass\",\"best\"],\"section\":\"serving\"},{\"id\":\"on-its-own\",\"q\":\"Can I just drink it on its own?\",\"keywords\":[\"own\",\"straight\",\"alone\",\"neat\",\"plain\"],\"section\":\"serving\"},{\"id\":\"easy-drinks\",\"q\":\"Give me some easy drinks to make at home.\",\"keywords\":[\"recipe\",\"drink\",\"make\",\"home\",\"mocktail\",\"cocktail\",\"mix\",\"idea\",\"coffee\",\"espresso\"],\"section\":\"serving\"},{\"id\":\"flat\",\"q\":\"Why did my drink go flat so fast?\",\"keywords\":[\"flat\",\"fizz\",\"warm\"],\"section\":\"serving\"},{\"id\":\"store\",\"q\":\"How should I store my cans?\",\"keywords\":[\"store\",\"fridge\",\"sunlight\",\"keep\"],\"section\":\"storage\"},{\"id\":\"expiry\",\"q\":\"Where’s the expiry date?\",\"keywords\":[\"expiry\",\"date\",\"batch\",\"manufacturing\",\"shelf\"],\"section\":\"storage\"},{\"id\":\"half-can\",\"q\":\"Can I save half a can for later?\",\"keywords\":[\"half\",\"later\",\"open\",\"save\",\"leftover\"],\"section\":\"storage\"},{\"id\":\"recycle\",\"q\":\"Are the cans recyclable?\",\"keywords\":[\"recycle\",\"environment\",\"aluminium\",\"waste\"],\"section\":\"storage\"},{\"id\":\"where-to-buy\",\"q\":\"Where can I get my hands on Everiq?\",\"keywords\":[\"buy\",\"hands\",\"store\",\"available\",\"shop\",\"everiq\"],\"section\":\"orders\"},{\"id\":\"price\",\"q\":\"How much does it cost?\",\"keywords\":[\"price\",\"mrp\",\"tax\"],\"section\":\"orders\"},{\"id\":\"delivery\",\"q\":\"Do you deliver across India?\",\"keywords\":[\"deliver\",\"india\",\"city\",\"pincode\"],\"section\":\"orders\"},{\"id\":\"bulk\",\"q\":\"I run a restaurant, bar or café, or I’m planning an event. Can I order in bulk?\",\"keywords\":[\"bulk\",\"restaurant\",\"event\",\"wholesale\",\"menu\",\"business\",\"corporate\"],\"section\":\"orders\"},{\"id\":\"distribute\",\"q\":\"I want to distribute Everiq. Who do I talk to?\",\"keywords\":[\"distribute\",\"partner\",\"retail\",\"franchise\"],\"section\":\"orders\"},{\"id\":\"damaged\",\"q\":\"My can arrived damaged, or something tastes off. What now?\",\"keywords\":[\"damaged\",\"complaint\",\"refund\",\"replace\",\"taste\",\"wrong\",\"problem\"],\"section\":\"orders\"},{\"id\":\"contact\",\"q\":\"How do I reach you?\",\"keywords\":[\"contact\",\"reach\",\"phone\",\"email\",\"support\",\"help\",\"talk\",\"human\"],\"section\":\"orders\"}]"} data-topics={"[{\"id\":\"about\",\"label\":\"About Everiq\"},{\"id\":\"range\",\"label\":\"The range\"},{\"id\":\"ingredients\",\"label\":\"Ingredients & nutrition\"},{\"id\":\"health\",\"label\":\"Health & diet\"},{\"id\":\"serving\",\"label\":\"Serving & mixing\"},{\"id\":\"storage\",\"label\":\"Storage & expiry\"},{\"id\":\"orders\",\"label\":\"Orders & contact\"}]"} data-handoff={"[{\"label\":\"Email for support: care@triyobeverages.com\",\"href\":\"mailto:care@triyobeverages.com\"},{\"label\":\"Phone for support: +91 81404 93862\",\"href\":\"https://wa.me/918140493862\"},{\"label\":\"WhatsApp for orders: +91 7517315517\",\"href\":\"https://wa.me/917517315517\"}]"} data-replies={"{\"unsure\":{\"before\":\"We’re not sure we got that. Did you mean one of these? Or contact us on \",\"link\":{\"label\":\"+91 7517315517\",\"href\":\"https://wa.me/917517315517\"},\"after\":\" to get your queries answered personally.\"},\"none\":{\"before\":\"We don’t have an answer for that here, but our team does. You can reach us at: \",\"link\":{\"label\":\"+91 8140493862\",\"href\":\"https://wa.me/918140493862\"},\"after\":\"\"}}"}>
            <button className="sc-fab" type="button" aria-expanded="false" aria-controls="sc-panel" data-sc-open="">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z" />
              </svg>
              <span>Questions?</span>
            </button>
            <div className="sc-panel" id="sc-panel" role="dialog" aria-label="Ask Everiq" hidden data-sc-panel="">
              <div className="sc-head">
                <p className="sc-title">Ask Everiq</p>
                <button className="sc-close" type="button" aria-label="Close" data-sc-close="">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <div className="sc-log" role="log" aria-live="polite" data-sc-log="" />
              <form className="sc-form" data-sc-form="">
                <label className="visually-hidden" htmlFor="sc-input">Type your question</label>
                <input id="sc-input" className="sc-input" type="text" autoComplete="off" maxLength={200} placeholder="Type your question…" data-sc-input="" />
                <button className="sc-send" type="submit" aria-label="Send">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </div>
            <template data-sc-answer="what-is-everiq" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Honestly? It’s the mixer we always wished someone had made.</p><p data-astro-cid-6dtxihah=\"\">Three tonic waters and a ginger ale, built in India for people who actually care about what’s in their glass. Pour one over ice, dress it up with a fresh twist, or drink it straight from a cold can. It works every way.</p></div>" }} />
            <template data-sc-answer="meaning" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Ever-Intelligent. It’s our way of saying the little things matter: knowing what to add, and having the guts to leave the rest out.</p></div>" }} />
            <template data-sc-answer="who" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">A small team that started with a plate of dosa and a conversation we couldn’t stop thinking about.</p><p data-astro-cid-6dtxihah=\"\">Everiq is owned and marketed by Triyo Beverages Pvt. Ltd. in Pune. Every can is made for us by Patel Beverages Pvt. Ltd. in Vadodara, Gujarat, in an FSSAI-licensed facility.</p></div>" }} />
            <template data-sc-answer="made-in-india" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Every single can. Proudly a product of India.</p></div>" }} />
            <template data-sc-answer="alcohol" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">None. Zero. All four drinks are completely non-alcoholic, and they’re made to taste great just as they are.</p></div>" }} />
            <template data-sc-answer="lineup" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Four cans. Four moods. All 250 ml.</p><ul data-astro-cid-6dtxihah=\"\"><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Plain &amp; Simple Tonic Water</strong>: clean, classic, pure. Tonic the way it’s meant to taste.</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water</strong>: light and crisp. Zero sugar, zero calories, all the fizz.</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Pink Grapefruit Tonic Water</strong>: elegant, zesty, a little bit extra.</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Ginger Ale (Original)</strong>: bold, vivid and warm, with a kick you’ll feel.</li></ul></div>" }} />
            <template data-sc-answer="which-one" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><ul data-astro-cid-6dtxihah=\"\"><li data-astro-cid-6dtxihah=\"\">Love that classic bitter bite? <strong data-astro-cid-6dtxihah=\"\">Plain &amp; Simple.</strong></li><li data-astro-cid-6dtxihah=\"\">Keeping an eye on sugar? <strong data-astro-cid-6dtxihah=\"\">Sugar Free.</strong></li><li data-astro-cid-6dtxihah=\"\">Want something fruity and fresh? <strong data-astro-cid-6dtxihah=\"\">Pink Grapefruit.</strong></li><li data-astro-cid-6dtxihah=\"\">Want warmth and spice, with no bitterness at all? <strong data-astro-cid-6dtxihah=\"\">Ginger Ale.</strong></li></ul><p data-astro-cid-6dtxihah=\"\">Still can’t decide? Get all four. We won’t judge.</p><a class=\"answer__cta\" href=\"/build-your-box/\" data-astro-cid-6dtxihah=\"\">Make your own mix box</a></div>" }} />
            <template data-sc-answer="plain-vs-sugar-free" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Same classic tonic, same quinine bite. Plain &amp; Simple is sweetened with sugar. Sugar Free swaps that for sucralose and acesulfame potassium, so you get 0 g sugar and 0 calories.</p></div>" }} />
            <template data-sc-answer="ginger-ale-tonic" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Nope. It’s its own thing: a sparkling drink with ginger and lemon flavours. There’s no quinine in it, so there’s no bitter edge, just warmth.</p></div>" }} />
            <template data-sc-answer="calories-sugar" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">No fine print here. This is what’s in each 250 ml can, worked out from the per-100 ml values on our labels:</p><div class=\"answer__table\" tabindex=\"0\" role=\"region\" aria-label=\"Table\" data-astro-cid-6dtxihah=\"\"><table data-astro-cid-6dtxihah=\"\"><thead data-astro-cid-6dtxihah=\"\"><tr data-astro-cid-6dtxihah=\"\"><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Drink</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Energy (kcal)</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Sugar (g)</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Sweetened with</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Quinine</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Sodium (mg)</th></tr></thead><tbody data-astro-cid-6dtxihah=\"\"><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Plain &amp; Simple Tonic Water</th><td data-astro-cid-6dtxihah=\"\">82</td><td data-astro-cid-6dtxihah=\"\">20.5</td><td data-astro-cid-6dtxihah=\"\">Sugar</td><td data-astro-cid-6dtxihah=\"\">Yes</td><td data-astro-cid-6dtxihah=\"\">100</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water</th><td data-astro-cid-6dtxihah=\"\">0</td><td data-astro-cid-6dtxihah=\"\">0</td><td data-astro-cid-6dtxihah=\"\">Sucralose + acesulfame potassium</td><td data-astro-cid-6dtxihah=\"\">Yes</td><td data-astro-cid-6dtxihah=\"\">100</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Pink Grapefruit Tonic Water</th><td data-astro-cid-6dtxihah=\"\">82</td><td data-astro-cid-6dtxihah=\"\">20.5</td><td data-astro-cid-6dtxihah=\"\">Sugar</td><td data-astro-cid-6dtxihah=\"\">Yes</td><td data-astro-cid-6dtxihah=\"\">100</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Ginger Ale</th><td data-astro-cid-6dtxihah=\"\">82</td><td data-astro-cid-6dtxihah=\"\">20.5</td><td data-astro-cid-6dtxihah=\"\">Sugar</td><td data-astro-cid-6dtxihah=\"\">No</td><td data-astro-cid-6dtxihah=\"\">100</td></tr></tbody></table></div><p data-astro-cid-6dtxihah=\"\">All four have 0 g fat and 0 g protein. The full nutrition panel is on every can.</p><a class=\"answer__cta\" href=\"/collection/\" data-astro-cid-6dtxihah=\"\">Shop now</a></div>" }} />
            <template data-sc-answer="ingredients-list" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Short lists, on purpose:</p><ul data-astro-cid-6dtxihah=\"\"><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Plain &amp; Simple Tonic Water</strong>: treated water, carbon dioxide, sugar, citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water</strong>: treated water, carbon dioxide, sweeteners (sucralose, acesulfame potassium), citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Pink Grapefruit Tonic Water</strong>: treated water, carbon dioxide, sugar, citric acid, grapefruit flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).</li><li data-astro-cid-6dtxihah=\"\"><strong data-astro-cid-6dtxihah=\"\">Ginger Ale</strong>: treated water, carbon dioxide, sugar, acidity regulators (citric acid, trisodium citrate, malic acid), ginger and lemon flavouring substances (natural and nature-identical), natural caramel colour (INS 150d), sodium benzoate (preservative).</li></ul></div>" }} />
            <template data-sc-answer="quinine" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Quinine is the soul of a tonic. It’s what gives that crisp, bitter edge you either love instantly or learn to crave. All three Everiq tonics have it. Our Ginger Ale doesn’t.</p></div>" }} />
            <template data-sc-answer="real-juice" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">We’ll be straight with you: no. Pink Grapefruit and Ginger Ale get their flavour from natural and nature-identical flavourings, not juice. The fruit on the can is there to show you what it tastes like.</p></div>" }} />
            <template data-sc-answer="vegetarian" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Yes. Look for the green dot on every can.</p></div>" }} />
            <template data-sc-answer="caffeine" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Not a drop. None of the four has any caffeine, so an evening glass won’t keep you up.</p></div>" }} />
            <template data-sc-answer="diabetes" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water has 0 g sugar and 0 calories, and it’s sweetened with sucralose and acesulfame potassium. But you know your body, and your doctor knows your health. Please check with them about what’s right for you.</p></div>" }} />
            <template data-sc-answer="kids" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Our Sugar Free Tonic Water contains non-caloric sweeteners and isn’t recommended for children. Our tonics also contain quinine, and that bitter bite is made for grown-up taste buds. Ginger Ale has no quinine and no sweeteners, but it does have sugar.</p></div>" }} />
            <template data-sc-answer="pregnancy" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water isn’t recommended for pregnant or breastfeeding women. All three tonics contain quinine, so if you’re pregnant, breastfeeding, sensitive to quinine or on any medication, please check with your doctor first. Better safe than sorry.</p></div>" }} />
            <template data-sc-answer="best-serve" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Cold. Really cold. Chill the can, fill your glass with more ice than you think you need, and pour slowly down the side to keep every bubble. Finish with a garnish that suits the flavour. That first sip? That’s the moment.</p></div>" }} />
            <template data-sc-answer="on-its-own" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Please do. Straight from a chilled can, over ice, on a random Wednesday evening. A good drink doesn’t need an occasion.</p></div>" }} />
            <template data-sc-answer="easy-drinks" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">No bartending skills needed:</p><div class=\"answer__table\" tabindex=\"0\" role=\"region\" aria-label=\"Table\" data-astro-cid-6dtxihah=\"\"><table data-astro-cid-6dtxihah=\"\"><thead data-astro-cid-6dtxihah=\"\"><tr data-astro-cid-6dtxihah=\"\"><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Drink</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Everiq</th><th scope=\"col\" data-astro-cid-6dtxihah=\"\">Make it</th></tr></thead><tbody data-astro-cid-6dtxihah=\"\"><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Classic tonic &amp; lime</th><td data-astro-cid-6dtxihah=\"\">Plain &amp; Simple Tonic Water</td><td data-astro-cid-6dtxihah=\"\">Over big ice with a lime wheel and a sprig of thyme</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Pink grapefruit spritz</th><td data-astro-cid-6dtxihah=\"\">Pink Grapefruit Tonic Water</td><td data-astro-cid-6dtxihah=\"\">Over ice with a grapefruit wedge, rosemary and a splash of orange juice</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Cucumber mint cooler</th><td data-astro-cid-6dtxihah=\"\">Sugar Free Tonic Water</td><td data-astro-cid-6dtxihah=\"\">Over ice with a cucumber ribbon, mint and a squeeze of lime</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Ginger highball</th><td data-astro-cid-6dtxihah=\"\">Ginger Ale</td><td data-astro-cid-6dtxihah=\"\">Over a tall stick of ice with a lemon twist</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Ginger lime fizz</th><td data-astro-cid-6dtxihah=\"\">Ginger Ale</td><td data-astro-cid-6dtxihah=\"\">Over crushed ice with fresh lime juice and mint</td></tr><tr data-astro-cid-6dtxihah=\"\"><th scope=\"row\" data-astro-cid-6dtxihah=\"\">Espresso tonic</th><td data-astro-cid-6dtxihah=\"\">Plain &amp; Simple Tonic Water</td><td data-astro-cid-6dtxihah=\"\">Tonic over ice, then a shot of espresso poured slowly on top, with orange peel</td></tr></tbody></table></div></div>" }} />
            <template data-sc-answer="flat" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Warmth is the enemy of fizz. Keep cans in the fridge, use plenty of ice, pour gently, and don’t let it sit around. Drink it while it’s still alive.</p></div>" }} />
            <template data-sc-answer="store" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Somewhere cool, dry and clean, away from direct sunlight. Then into the fridge before you serve.</p></div>" }} />
            <template data-sc-answer="expiry" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Flip the can over. The batch number, manufacturing date, expiry date and MRP are all printed on the bottom.</p></div>" }} />
            <template data-sc-answer="half-can" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">We wouldn’t. Once it’s open, the fizz starts fading fast. Finish it, or share it.</p></div>" }} />
            <template data-sc-answer="recycle" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Yes. Give your empty can a quick rinse and recycle it. Good drinks shouldn’t leave a mess behind.</p></div>" }} />
            <template data-sc-answer="where-to-buy" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Order from us by either <a href=\"/build-your-box/\" data-astro-cid-6dtxihah=\"\">building a mix box</a> or just <a href=\"/collection/\" data-astro-cid-6dtxihah=\"\">getting a pack of a specific one</a>!</p></div>" }} />
            <template data-sc-answer="price" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">The MRP (inclusive of all taxes) is Rs.60/- for 250 ml, and you can find the price on the bottom of every can.</p></div>" }} />
            <template data-sc-answer="delivery" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Yes, we do! <a href=\"/build-your-box/\" data-astro-cid-6dtxihah=\"\">Build your mix box</a> or <a href=\"/collection/\" data-astro-cid-6dtxihah=\"\">buy a pack of a specific one</a></p></div>" }} />
            <template data-sc-answer="bulk" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">We’d love to be on your menu. Text us on WhatsApp at <a href=\"https://wa.me/917517315517\" target=\"_blank\" rel=\"noopener\" data-astro-cid-6dtxihah=\"\">+917517315517</a> or drop an email at <a href=\"mailto:business@triyobeverages.com\" data-astro-cid-6dtxihah=\"\">business@triyobeverages.com</a></p></div>" }} />
            <template data-sc-answer="distribute" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">Let’s talk. Text us on WhatsApp at <a href=\"https://wa.me/917517315517\" target=\"_blank\" rel=\"noopener\" data-astro-cid-6dtxihah=\"\">+917517315517</a> or drop an email at <a href=\"mailto:business@triyobeverages.com\" data-astro-cid-6dtxihah=\"\">business@triyobeverages.com</a></p></div>" }} />
            <template data-sc-answer="damaged" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">That’s not the Everiq experience, and we’re sorry. Send us a photo of the can and the order number to <a href=\"mailto:care@triyobeverages.com\" data-astro-cid-6dtxihah=\"\">care@triyobeverages.com</a>, and we’ll make it right.</p></div>" }} />
            <template data-sc-answer="contact" dangerouslySetInnerHTML={{ __html: "<div class=\"answer answer--compact\" data-astro-cid-6dtxihah=\"\"><p data-astro-cid-6dtxihah=\"\">We actually read every message.</p><ul data-astro-cid-6dtxihah=\"\"><li data-astro-cid-6dtxihah=\"\">Email for support: <a href=\"mailto:care@triyobeverages.com\" data-astro-cid-6dtxihah=\"\">care@triyobeverages.com</a></li><li data-astro-cid-6dtxihah=\"\">Email for orders: <a href=\"mailto:business@triyobeverages.com\" data-astro-cid-6dtxihah=\"\">business@triyobeverages.com</a></li><li data-astro-cid-6dtxihah=\"\">Phone for support: <a href=\"https://wa.me/918140493862\" target=\"_blank\" rel=\"noopener\" data-astro-cid-6dtxihah=\"\">+91 81404 93862</a></li><li data-astro-cid-6dtxihah=\"\">Phone for orders: <a href=\"https://wa.me/917517315517\" target=\"_blank\" rel=\"noopener\" data-astro-cid-6dtxihah=\"\">+91 7517315517</a></li><li data-astro-cid-6dtxihah=\"\">Website: <a href=\"https://www.triyobeverages.com\" target=\"_blank\" rel=\"noopener\" data-astro-cid-6dtxihah=\"\">www.triyobeverages.com</a></li></ul></div>" }} />
          </div>
          <Script src="/_astro/SupportChat.astro_astro_type_script_index_0_lang.BiMaiGaJ.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
        </>
      }>
      <section className="hero" aria-labelledby="hero-title" data-astro-cid-fi6a2bfj="">
        <div className="hero__stage" data-astro-cid-fi6a2bfj="">
          <picture data-astro-cid-fi6a2bfj="">
            <source media="(max-width: 699.98px)" srcSet="/_astro/hero-tall.BbB-fyFu_ZC75qb.webp 480w, /_astro/hero-tall.BbB-fyFu_13HSde.webp 780w, /_astro/hero-tall.BbB-fyFu_hcg6D.webp 1100w, /_astro/hero-tall.BbB-fyFu_123bxJ.webp 1500w" sizes="100vw" type="image/webp" data-astro-cid-fi6a2bfj="" />
            <img src="/_astro/hero-wide.DbaNKzpe_Z1t6Vk1.webp" srcSet="/_astro/hero-wide.DbaNKzpe_Zq2eQo.webp 960w, /_astro/hero-wide.DbaNKzpe_Z29tx1h.webp 1440w, /_astro/hero-wide.DbaNKzpe_aEH58.webp 1920w, /_astro/hero-wide.DbaNKzpe_Z23sd6Y.webp 2560w, /_astro/hero-wide.DbaNKzpe_Z1t6Vk1.webp 3200w" sizes="100vw" width="3200" height="1306" alt={"The four Everiq cans, Ginger Ale, Plain & Simple, Sugar Free and Pink Grapefruit, chilled and lying on the grass in the sun"} loading="eager" fetchPriority="high" decoding="async" data-astro-cid-fi6a2bfj="" />
          </picture>
          <div className="hotspots hotspots--wide" data-astro-cid-fi6a2bfj="">
            <a className="hotspot" href="/collection/#plain-and-simple" data-product="plain-and-simple" style={{ left: "55.54%", top: "28%", width: "9.8%", height: "51%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">{"Plain & Simple Tonic Water"}</span>
            </a>
            <a className="hotspot" href="/collection/#pink-grapefruit" data-product="pink-grapefruit" style={{ left: "78.77%", top: "9%", width: "11.05%", height: "53%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Pink Grapefruit Tonic Water</span>
            </a>
            <a className="hotspot" href="/collection/#sugar-free" data-product="sugar-free" style={{ left: "66.53%", top: "42%", width: "13.06%", height: "51%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Sugar Free Tonic Water</span>
            </a>
            <a className="hotspot" href="/collection/#ginger-ale" data-product="ginger-ale" style={{ left: "43.29%", top: "26%", width: "10.23%", height: "44%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Ginger Ale The Original</span>
            </a>
          </div>
          <div className="hotspots hotspots--tall" data-astro-cid-fi6a2bfj="">
            <a className="hotspot" href="/collection/#plain-and-simple" data-product="plain-and-simple" style={{ left: "27.38%", top: "68%", width: "16%", height: "22.67%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">{"Plain & Simple Tonic Water"}</span>
            </a>
            <a className="hotspot" href="/collection/#pink-grapefruit" data-product="pink-grapefruit" style={{ left: "65.33%", top: "59.56%", width: "18.04%", height: "23.56%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Pink Grapefruit Tonic Water</span>
            </a>
            <a className="hotspot" href="/collection/#sugar-free" data-product="sugar-free" style={{ left: "45.33%", top: "74.22%", width: "21.33%", height: "22.67%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Sugar Free Tonic Water</span>
            </a>
            <a className="hotspot" href="/collection/#ginger-ale" data-product="ginger-ale" style={{ left: "7.38%", top: "67.11%", width: "16.71%", height: "19.56%" } as CSSProperties} data-astro-cid-fi6a2bfj="">
              <span className="hotspot__label" data-astro-cid-fi6a2bfj="">Ginger Ale The Original</span>
            </a>
          </div>
        </div>
        <div className="hero__copy" data-astro-cid-fi6a2bfj="">
          <h1 id="hero-title" className="hero__title" data-astro-cid-fi6a2bfj="">
            <span data-astro-cid-fi6a2bfj="">Made</span>
            <span data-astro-cid-fi6a2bfj="">to</span>
            <span data-astro-cid-fi6a2bfj="">complement.</span>
          </h1>
          <p className="hero__sub" data-astro-cid-fi6a2bfj="">
            A good mixer knows its place. And that makes all the difference.
          </p>
          <a className="hero-shop" href="/collection/" data-astro-cid-fi6a2bfj="">Shop now</a>
        </div>
      </section>
      <section className="marquee marquee--ruled" aria-label="Everiq" data-astro-cid-eykxo7h2="">
        <p className="visually-hidden" data-astro-cid-eykxo7h2="">
          Perfectly Balanced. Thoughtfully Made. Good things mix. Discover your next favourite mix
        </p>
        <div className="marquee__track" aria-hidden="true" data-astro-cid-eykxo7h2="">
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Perfectly Balanced</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Thoughtfully Made</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Discover your next favourite mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Perfectly Balanced</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Thoughtfully Made</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Discover your next favourite mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Perfectly Balanced</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Thoughtfully Made</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Discover your next favourite mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Perfectly Balanced</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Thoughtfully Made</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Discover your next favourite mix</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
        </div>
      </section>
      <section className="collection" aria-labelledby="collection-heading" data-astro-cid-36htf3aw="">
        <h2 id="collection-heading" className="visually-hidden" data-astro-cid-36htf3aw="">The collection</h2>
        <div className="collection__grid container" data-astro-cid-36htf3aw="">
          <div className="box" data-box="" data-astro-cid-36htf3aw="">
            <img src="/_astro/mix-box.B9MkoxNB_Z1rbL8H.webp" srcSet="/_astro/mix-box.B9MkoxNB_Zhkdml.webp 480w, /_astro/mix-box.B9MkoxNB_Zr3lLx.webp 720w, /_astro/mix-box.B9MkoxNB_htPSX.webp 1000w, /_astro/mix-box.B9MkoxNB_ZYi8Wf.webp 1500w" alt={"A hand picking a Sugar Free can out of an open Everiq carton holding Plain & Simple, Pink Grapefruit and Ginger Ale cans"} sizes="(max-width: 899px) 100vw, 42vw" data-astro-cid-36htf3aw="true" loading="lazy" decoding="async" width="2000" height="1778" className="box__img" />
          </div>
          <div className="collection__side" data-astro-cid-36htf3aw="">
            <ul className="cans" data-astro-cid-36htf3aw="">
              <li className="cans__item" data-product="plain-and-simple" data-astro-cid-36htf3aw="">
                <a className="cans__link" href="/collection/#plain-and-simple" data-astro-cid-36htf3aw="">
                  <span className="cans__glow" aria-hidden="true" data-astro-cid-36htf3aw="" />
                  <img src="/_astro/plain-and-simple.DyWiwAmT_Ld2Br.webp" srcSet="/_astro/plain-and-simple.DyWiwAmT_ZUCpWp.webp 120w, /_astro/plain-and-simple.DyWiwAmT_K1aIX.webp 180w, /_astro/plain-and-simple.DyWiwAmT_Ld2Br.webp 240w" alt={"Plain & Simple Tonic Water can, 250 mL"} sizes="(max-width: 899px) 22vw, 9vw" data-astro-cid-36htf3aw="true" loading="lazy" decoding="async" width="240" height="615" className="cans__img" />
                  <span className="cans__range t-label" data-astro-cid-36htf3aw="">Tonic Water</span>
                  <span className="cans__name" data-astro-cid-36htf3aw="">{"Plain & Simple"}</span>
                  <span className="cans__price" data-astro-cid-36htf3aw="">Rs. 60/can – 250ml</span>
                </a>
              </li>
              <li className="cans__item" data-product="sugar-free" data-astro-cid-36htf3aw="">
                <a className="cans__link" href="/collection/#sugar-free" data-astro-cid-36htf3aw="">
                  <span className="cans__glow" aria-hidden="true" data-astro-cid-36htf3aw="" />
                  <img src="/_astro/sugar-free.Czk3xMC0_ZepfGv.webp" srcSet="/_astro/sugar-free.Czk3xMC0_Z2osI08.webp 120w, /_astro/sugar-free.Czk3xMC0_Z1ksvhs.webp 180w, /_astro/sugar-free.Czk3xMC0_ZepfGv.webp 240w" alt="Sugar Free Tonic Water can, 250 mL" sizes="(max-width: 899px) 22vw, 9vw" data-astro-cid-36htf3aw="true" loading="lazy" decoding="async" width="240" height="616" className="cans__img" />
                  <span className="cans__range t-label" data-astro-cid-36htf3aw="">Tonic Water</span>
                  <span className="cans__name" data-astro-cid-36htf3aw="">Sugar Free</span>
                  <span className="cans__price" data-astro-cid-36htf3aw="">Rs. 60/can – 250ml</span>
                </a>
              </li>
              <li className="cans__item" data-product="pink-grapefruit" data-astro-cid-36htf3aw="">
                <a className="cans__link" href="/collection/#pink-grapefruit" data-astro-cid-36htf3aw="">
                  <span className="cans__glow" aria-hidden="true" data-astro-cid-36htf3aw="" />
                  <img src="/_astro/pink-grapefruit.C_RmR62g_Z2nO3LO.webp" srcSet="/_astro/pink-grapefruit.C_RmR62g_1A3UiA.webp 120w, /_astro/pink-grapefruit.C_RmR62g_eKyT.webp 180w, /_astro/pink-grapefruit.C_RmR62g_Z2nO3LO.webp 240w" alt="Pink Grapefruit Tonic Water can, 250 mL" sizes="(max-width: 899px) 22vw, 9vw" data-astro-cid-36htf3aw="true" loading="lazy" decoding="async" width="240" height="616" className="cans__img" />
                  <span className="cans__range t-label" data-astro-cid-36htf3aw="">Tonic Water</span>
                  <span className="cans__name" data-astro-cid-36htf3aw="">Pink Grapefruit</span>
                  <span className="cans__price" data-astro-cid-36htf3aw="">Rs. 60/can – 250ml</span>
                </a>
              </li>
              <li className="cans__item" data-product="ginger-ale" data-astro-cid-36htf3aw="">
                <a className="cans__link" href="/collection/#ginger-ale" data-astro-cid-36htf3aw="">
                  <span className="cans__glow" aria-hidden="true" data-astro-cid-36htf3aw="" />
                  <img src="/_astro/ginger-ale.5zPkhjRd_Z1k2sVk.webp" srcSet="/_astro/ginger-ale.5zPkhjRd_114GXR.webp 120w, /_astro/ginger-ale.5zPkhjRd_Z2q5Iwh.webp 180w, /_astro/ginger-ale.5zPkhjRd_Z1k2sVk.webp 240w" alt="Ginger Ale The Original can, 250 mL" sizes="(max-width: 899px) 22vw, 9vw" data-astro-cid-36htf3aw="true" loading="lazy" decoding="async" width="240" height="615" className="cans__img" />
                  <span className="cans__range t-label" data-astro-cid-36htf3aw="">Ginger Ale</span>
                  <span className="cans__name" data-astro-cid-36htf3aw="">Original</span>
                  <span className="cans__price" data-astro-cid-36htf3aw="">Rs. 60/can – 250ml</span>
                </a>
              </li>
            </ul>
            <div className="collection__cta" data-astro-cid-36htf3aw="">
              <a className="collection__button" href="/build-your-box/" data-astro-cid-36htf3aw="">Make your own mix box</a>
            </div>
          </div>
        </div>
      </section>
      <Script src="/scripts/home-1.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
      <section className="marquee marquee--ruled marquee--ruled-top marquee--reverse" aria-label="Flavours" data-astro-cid-eykxo7h2="">
        <p className="visually-hidden" data-astro-cid-eykxo7h2="">
          {"Plain & Simple Tonic Water. Sugar Free Tonic Water. Pink Grapefruit Tonic Water. Ginger Ale The Original"}
        </p>
        <div className="marquee__track" aria-hidden="true" data-astro-cid-eykxo7h2="">
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item marquee__item--product" data-product="plain-and-simple" data-astro-cid-eykxo7h2="">
              {"Plain & Simple Tonic Water"}
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="sugar-free" data-astro-cid-eykxo7h2="">
              Sugar Free Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="pink-grapefruit" data-astro-cid-eykxo7h2="">
              Pink Grapefruit Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="ginger-ale" data-astro-cid-eykxo7h2="">
              Ginger Ale The Original
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="plain-and-simple" data-astro-cid-eykxo7h2="">
              {"Plain & Simple Tonic Water"}
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="sugar-free" data-astro-cid-eykxo7h2="">
              Sugar Free Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="pink-grapefruit" data-astro-cid-eykxo7h2="">
              Pink Grapefruit Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="ginger-ale" data-astro-cid-eykxo7h2="">
              Ginger Ale The Original
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item marquee__item--product" data-product="plain-and-simple" data-astro-cid-eykxo7h2="">
              {"Plain & Simple Tonic Water"}
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="sugar-free" data-astro-cid-eykxo7h2="">
              Sugar Free Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="pink-grapefruit" data-astro-cid-eykxo7h2="">
              Pink Grapefruit Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="ginger-ale" data-astro-cid-eykxo7h2="">
              Ginger Ale The Original
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="plain-and-simple" data-astro-cid-eykxo7h2="">
              {"Plain & Simple Tonic Water"}
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="sugar-free" data-astro-cid-eykxo7h2="">
              Sugar Free Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="pink-grapefruit" data-astro-cid-eykxo7h2="">
              Pink Grapefruit Tonic Water
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item marquee__item--product" data-product="ginger-ale" data-astro-cid-eykxo7h2="">
              Ginger Ale The Original
            </span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
        </div>
      </section>
      <section className="mixing" aria-labelledby="aom-heading" data-astro-cid-zxym4mbc="">
        <div className="container mixing__grid" data-astro-cid-zxym4mbc="">
          <div className="mixing__head" data-astro-cid-zxym4mbc="">
            <h2 id="aom-heading" className="mixing__heading" data-astro-cid-zxym4mbc="">
              <span className="lw" data-astro-cid-ij447lg7="">
                <svg className="lw__logo" viewBox="2166 660.5 289.5 58.5" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Everiq" focusable="false">
                  <defs>
                    <clipPath id="logo-clip-home-labs">
                      <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" />
                    </clipPath>
                  </defs>
                  <path d="M2166.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2166.7z M2234.9,708.9l-22.8-46.8h14.4l16,34.3l15.9-34.3h13.6l-22.8,46.8H2234.9z M2275.7,708.9v-46.8h43.5v9.8h-30.3v8.7h27.3v9.4h-27.3v9.2h30.8v9.8H2275.7z M2326,708.9v-46.8h28.9c6.2,0,10.9,1.3,14.1,4c3.1,2.7,4.7,6.5,4.7,11.6c0,3.6-0.9,6.7-2.6,9.1c-1.7,2.4-4.2,4.2-7.5,5.4l10.6,16.7h-15l-9.1-15h-10.8v15H2326z M2353.6,671.8h-14.5v12.6h14.5c4.5,0,6.8-2,6.8-6v-0.7C2360.4,673.8,2358.2,671.8,2353.6,671.8z M2379.5,708.9v-46.8h13.2v46.8H2379.5z M2426.6,709.6c-5.9,0-11-1-15.1-3.1c-4.2-2.1-7.3-5-9.5-8.6c-2.2-3.6-3.3-7.8-3.3-12.4c0-4.7,1.1-8.8,3.3-12.5c2.2-3.6,5.3-6.5,9.5-8.6c4.2-2.1,9.2-3.2,15.2-3.2c6,0,11,1,15.2,3.1c4.2,2.1,7.3,5,9.5,8.6s3.3,7.8,3.3,12.5c0,4-0.8,7.6-2.5,10.9c-1.6,3.3-4,6-7.1,8.2l6.5,7.9l-10.3,6l-6.5-9.7C2432.1,709.4,2429.4,709.6,2426.6,709.6z M2426.6,699.4c4.5,0,8-1.1,10.7-3.4c2.6-2.3,4-5.5,4-9.7v-1.7c0-4.2-1.3-7.4-4-9.7c-2.6-2.3-6.2-3.4-10.7-3.4c-4.5,0-8,1.1-10.7,3.4c-2.6,2.3-4,5.5-4,9.7v1.7c0,4.2,1.3,7.4,4,9.7C2418.5,698.3,2422.1,699.4,2426.6,699.4z" fill="currentColor" />
                  <g clipPath="url(#logo-clip-home-labs)">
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
            </h2>
            <a className="mixing__cta" href="/everiq-labs/" data-astro-cid-zxym4mbc="">Start mixing</a>
          </div>
          <ul className="mix-list" data-astro-cid-zxym4mbc="">
            <li data-product="plain-and-simple" data-astro-cid-zxym4mbc="">
              <a href="/everiq-labs/?mood=coffee-experiments" data-astro-cid-zxym4mbc="">
                <span className="mix-list__no t-label" data-astro-cid-zxym4mbc="">01</span>
                <span className="mix-list__label" data-astro-cid-zxym4mbc="">Coffee Experiments</span>
              </a>
            </li>
            <li data-product="sugar-free" data-astro-cid-zxym4mbc="">
              <a href="/everiq-labs/?mood=cocktail-builder" data-astro-cid-zxym4mbc="">
                <span className="mix-list__no t-label" data-astro-cid-zxym4mbc="">02</span>
                <span className="mix-list__label" data-astro-cid-zxym4mbc="">Cocktail Builder</span>
              </a>
            </li>
            <li data-product="pink-grapefruit" data-astro-cid-zxym4mbc="">
              <a href="/everiq-labs/?mood=teetotaler-mixes" data-astro-cid-zxym4mbc="">
                <span className="mix-list__no t-label" data-astro-cid-zxym4mbc="">03</span>
                <span className="mix-list__label" data-astro-cid-zxym4mbc="">Teetotaler Mixes</span>
              </a>
            </li>
            <li data-product="ginger-ale" data-astro-cid-zxym4mbc="">
              <a href="/everiq-labs/?mood=everyday-refreshments" data-astro-cid-zxym4mbc="">
                <span className="mix-list__no t-label" data-astro-cid-zxym4mbc="">04</span>
                <span className="mix-list__label" data-astro-cid-zxym4mbc="">Everyday Refreshments</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className="marquee marquee--ruled marquee--ruled-top marquee--crew" aria-label="Everiq promises" data-astro-cid-eykxo7h2="">
        <div className="crew" aria-hidden="true" style={{ "--ledge": "0.6542", "--aspect": "0.5417" } as CSSProperties} data-astro-cid-vn7jisqf="">
          <svg className="crew__one" data-product="plain-and-simple" viewBox="40 0 260 480" data-astro-cid-vn7jisqf="">
            <g data-astro-cid-vn7jisqf="">
              <g transform="rotate(4 84 168)">
                <g className="char-fill" transform="translate(3 2.5)">
                  {"\n        "}
                  <path fill="#205b9b" d="M72 160 Q86 154 96 162 L96 252 L74 254 Z" />
                  {"\n        "}
                  <path fill="#b67c55" d="M77 252 L93 251 L90 318 L80 318 Z" />
                </g>
                <g className="char-ink">
                  {"\n        "}
                  <path fill="#205b9b" d="M72 160 Q86 154 96 162 L96 252 L74 254 Z" />
                  {"\n        "}
                  <path fill="#b67c55" d="M77 252 L93 251 L90 318 L80 318 Z" />
                </g>
              </g>
              <clipPath id="perch-plain-and-simple-leg-back-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
              <clipPath id="perch-plain-and-simple-leg-back-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.56s" begin="-0.78s" repeatCount="indefinite" values="0 176 300; -14 176 300; 0 176 300; 8.4 176 300; 0 176 300" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-plain-and-simple-leg-back-sh)">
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
              <circle className="char-knee" cx="176" cy="300" r="14" fill="#8db8db" />
              <g transform="rotate(-90 101 300)">
                <g clipPath="url(#perch-plain-and-simple-leg-back-th)">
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
              <clipPath id="perch-plain-and-simple-leg-front-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
              <clipPath id="perch-plain-and-simple-leg-front-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.56s" begin="0s" repeatCount="indefinite" values="0 176 300; -16 176 300; 0 176 300; 9.6 176 300; 0 176 300" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-plain-and-simple-leg-front-sh)">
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
              </g>
              <circle className="char-knee" cx="176" cy="300" r="14" fill="#a9cde8" />
              <g transform="rotate(-90 101 300)">
                <g clipPath="url(#perch-plain-and-simple-leg-front-th)">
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
              <clipPath id="perch-plain-and-simple-hem"><rect x="-100" y="-100" width="500" height="414" /></clipPath>
              <g transform="rotate(0 104 300)">
                <g clipPath="url(#perch-plain-and-simple-hem)">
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
              </g>
              <g transform="rotate(-6 104 126)">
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
                  {"\n        "}
                  <path className="solid" d="M107 70 L134 68 Q136 80 127 83 Q116 85 110 79 Z" />
                  {"\n        "}
                  <path fill="none" d="M107 72 L86 77" />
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
                  {"\n        "}
                  <path className="solid" d="M107 70 L134 68 Q136 80 127 83 Q116 85 110 79 Z" />
                  {"\n        "}
                  <path fill="none" d="M107 72 L86 77" />
                </g>
              </g>
              <g transform="rotate(8 120 168)">
                <g className="char-fill" transform="translate(3 2.5)">
                  {"\n        "}
                  <path fill="#2567b2" d="M106 158 Q130 150 139 168 L143 244 L113 248 Z" />
                  {"\n        "}
                  <path fill="#a9cde8" d="M112 238 L144 233 L145 251 L112 256 Z" />
                  {"\n        "}
                  <path fill="#b67c55" d="M116 255 L139 251 L134 336 L121 337 Z" />
                  {"\n        "}
                  <path fill="none" d="M113 335 Q128 343 143 333" />
                </g>
                <g className="char-ink">
                  {"\n        "}
                  <path fill="#2567b2" d="M106 158 Q130 150 139 168 L143 244 L113 248 Z" />
                  {"\n        "}
                  <path fill="#a9cde8" d="M112 238 L144 233 L145 251 L112 256 Z" />
                  {"\n        "}
                  <path fill="#b67c55" d="M116 255 L139 251 L134 336 L121 337 Z" />
                  {"\n        "}
                  <path fill="none" d="M113 335 Q128 343 143 333" />
                </g>
              </g>
            </g>
          </svg>
          <svg className="crew__one" data-product="sugar-free" viewBox="40 0 260 480" data-astro-cid-vn7jisqf="">
            <g data-astro-cid-vn7jisqf="">
              <g transform="rotate(6 84 168)">
                <g className="char-fill" transform="translate(3 2.5)">
                  {"\n        "}
                  <path fill="#d1a232" d="M75 160 L92 162 L89 288 L73 287 Z" />
                  {"\n        "}
                  <path fill="#fffcdc" d="M73 281 L89 282 L89 290 L73 289 Z" />
                  {"\n        "}
                  <path fill="#d4a07a" d="M73 289 Q82 285 90 291 Q91 302 82 305 Q73 301 73 295 Z" />
                  {"\n        "}
                  <path fill="#ba8b01" d="M84 300 L95 279 L98 281 L87 302 Z" />
                </g>
                <g className="char-ink">
                  {"\n        "}
                  <path fill="#d1a232" d="M75 160 L92 162 L89 288 L73 287 Z" />
                  {"\n        "}
                  <path fill="#fffcdc" d="M73 281 L89 282 L89 290 L73 289 Z" />
                  {"\n        "}
                  <path fill="#d4a07a" d="M73 289 Q82 285 90 291 Q91 302 82 305 Q73 301 73 295 Z" />
                  {"\n        "}
                  <path fill="#ba8b01" d="M84 300 L95 279 L98 281 L87 302 Z" />
                </g>
              </g>
              <clipPath id="perch-sugar-free-leg-back-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
              <clipPath id="perch-sugar-free-leg-back-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.95s" begin="-1.23s" repeatCount="indefinite" values="0 176 300; -10 176 300; 0 176 300; 6 176 300; 0 176 300" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-sugar-free-leg-back-sh)">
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
              <circle className="char-knee" cx="176" cy="300" r="10" fill="#f4ecbd" />
              <g transform="rotate(-90 101 300)">
                <g clipPath="url(#perch-sugar-free-leg-back-th)">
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
              <clipPath id="perch-sugar-free-leg-front-th"><rect x="-100" y="-100" width="500" height="475" /></clipPath>
              <clipPath id="perch-sugar-free-leg-front-sh"><rect x="-100" y="375" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.95s" begin="-0.26s" repeatCount="indefinite" values="0 176 300; -10 176 300; 0 176 300; 6 176 300; 0 176 300" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-sugar-free-leg-front-sh)">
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
              <circle className="char-knee" cx="176" cy="300" r="10" fill="#fffcdc" />
              <g transform="rotate(-90 101 300)">
                <g clipPath="url(#perch-sugar-free-leg-front-th)">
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
              <clipPath id="perch-sugar-free-hem"><rect x="-100" y="-100" width="500" height="414" /></clipPath>
              <g transform="rotate(0 102 300)">
                <g clipPath="url(#perch-sugar-free-hem)">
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
              </g>
              <g transform="rotate(10 103 124)">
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
              </g>
              <g transform="rotate(0 119 168)">
                <g className="char-fill" transform="translate(3 2.5)">
                  {"\n        "}
                  <path fill="#e4b643" d="M110 158 L128 160 L127 232 L112 234 Z" />
                  {"\n        "}
                  <path fill="#e4b643" d="M112 222 L126 220 L160 209 L163 224 L127 238 Z" />
                  {"\n        "}
                  <path fill="#d4a07a" d="M159 207 Q170 204 174 212 Q174 222 164 225 Z" />
                  {"\n        "}
                  <path fill="#fffcdc" d="M154 184 L177 180 L182 212 L159 216 Z" />
                  {"\n        "}
                  <path fill="#ba8b01" d="M154 184 L158 184 L163 215 L159 216 Z" />
                  {"\n        "}
                  <path className="thin" fill="none" d="M162 190 L176 188 M163 196 L177 194 M164 202 L174 200" />
                </g>
                <g className="char-ink">
                  {"\n        "}
                  <path fill="#e4b643" d="M110 158 L128 160 L127 232 L112 234 Z" />
                  {"\n        "}
                  <path fill="#e4b643" d="M112 222 L126 220 L160 209 L163 224 L127 238 Z" />
                  {"\n        "}
                  <path fill="#d4a07a" d="M159 207 Q170 204 174 212 Q174 222 164 225 Z" />
                  {"\n        "}
                  <path fill="#fffcdc" d="M154 184 L177 180 L182 212 L159 216 Z" />
                  {"\n        "}
                  <path fill="#ba8b01" d="M154 184 L158 184 L163 215 L159 216 Z" />
                  {"\n        "}
                  <path className="thin" fill="none" d="M162 190 L176 188 M163 196 L177 194 M164 202 L174 200" />
                </g>
              </g>
            </g>
          </svg>
          <svg className="crew__one" data-product="pink-grapefruit" viewBox="40 0 260 480" data-astro-cid-vn7jisqf="">
            <g data-astro-cid-vn7jisqf="">
              <g transform="rotate(8 80 172)">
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
              <clipPath id="perch-pink-grapefruit-leg-back-th"><rect x="-100" y="-100" width="500" height="474" /></clipPath>
              <clipPath id="perch-pink-grapefruit-leg-back-sh"><rect x="-100" y="374" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.17s" begin="-0.72s" repeatCount="indefinite" values="0 177 298; -18 177 298; 0 177 298; 10.799999999999999 177 298; 0 177 298" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(76 -76)">
                  <g clipPath="url(#perch-pink-grapefruit-leg-back-sh)">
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
              <circle className="char-knee" cx="177" cy="298" r="18" fill="#d94860" />
              <g transform="rotate(-90 101 298)">
                <g clipPath="url(#perch-pink-grapefruit-leg-back-th)">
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
              <clipPath id="perch-pink-grapefruit-leg-front-th"><rect x="-100" y="-100" width="500" height="474" /></clipPath>
              <clipPath id="perch-pink-grapefruit-leg-front-sh"><rect x="-100" y="374" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.17s" begin="-0.13s" repeatCount="indefinite" values="0 177 298; -20 177 298; 0 177 298; 12 177 298; 0 177 298" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(76 -76)">
                  <g clipPath="url(#perch-pink-grapefruit-leg-front-sh)">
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
              <circle className="char-knee" cx="177" cy="298" r="18" fill="#ee5971" />
              <g transform="rotate(-90 101 298)">
                <g clipPath="url(#perch-pink-grapefruit-leg-front-th)">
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
              <clipPath id="perch-pink-grapefruit-hem"><rect x="-100" y="-100" width="500" height="414" /></clipPath>
              <g transform="rotate(0 102 298)">
                <g clipPath="url(#perch-pink-grapefruit-hem)">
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
              </g>
              <g transform="rotate(-4 102 120)">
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
              </g>
              <g transform="rotate(-150 118 172)">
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
                <animateTransform attributeName="transform" type="rotate" additive="sum" dur="1.2s" repeatCount="indefinite" values="0 118 172; -14 118 172; 0 118 172" calcMode="spline" keyTimes="0; 0.5; 1" keySplines=".4 0 .6 1; .4 0 .6 1" />
              </g>
            </g>
          </svg>
          <svg className="crew__one" data-product="ginger-ale" viewBox="40 0 260 480" data-astro-cid-vn7jisqf="">
            <g data-astro-cid-vn7jisqf="">
              <g transform="rotate(-104 82 170)">
                <g className="char-fill" transform="translate(3 2.5)">
                  {"\n        "}
                  <path fill="#8c612d" d="M72 162 L91 162 L89 252 L71 252 Z" />
                  {"\n        "}
                  <path fill="#fbf2e0" d="M71 248 L89 248 L89 258 L71 258 Z" />
                  {"\n        "}
                  <path fill="#c48a62" d="M71 257 Q80 253 89 258 Q90 270 81 272 Q71 269 71 263 Z" />
                  <g transform="rotate(104 80 264)">
                    {"\n  "}
                    <path fill="#fbf2e0" d="M71 237 L89 237 L89 271 L71 271 Z" />
                    {"\n  "}
                    <path className="noink" fill="#dbac61" d="M71 246 L89 246 L89 257 L71 257 Z" />
                    {"\n  "}
                    <path fill="#d9dde0" d="M72 233 L88 233 L89 237 L71 237 Z" />
                  </g>
                </g>
                <g className="char-ink">
                  {"\n        "}
                  <path fill="#8c612d" d="M72 162 L91 162 L89 252 L71 252 Z" />
                  {"\n        "}
                  <path fill="#fbf2e0" d="M71 248 L89 248 L89 258 L71 258 Z" />
                  {"\n        "}
                  <path fill="#c48a62" d="M71 257 Q80 253 89 258 Q90 270 81 272 Q71 269 71 263 Z" />
                  <g transform="rotate(104 80 264)">
                    {"\n  "}
                    <path fill="#fbf2e0" d="M71 237 L89 237 L89 271 L71 271 Z" />
                    {"\n  "}
                    <path className="noink" fill="#dbac61" d="M71 246 L89 246 L89 257 L71 257 Z" />
                    {"\n  "}
                    <path fill="#d9dde0" d="M72 233 L88 233 L89 237 L71 237 Z" />
                  </g>
                </g>
              </g>
              <clipPath id="perch-ginger-ale-leg-back-th"><rect x="-100" y="-100" width="500" height="477" /></clipPath>
              <clipPath id="perch-ginger-ale-leg-back-sh"><rect x="-100" y="377" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="2.34s" begin="-1.69s" repeatCount="indefinite" values="0 177 302; -8 177 302; 0 177 302; 4.8 177 302; 0 177 302" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-ginger-ale-leg-back-sh)">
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
              <circle className="char-knee" cx="177" cy="302" r="12" fill="#efe1c2" />
              <g transform="rotate(-90 102 302)">
                <g clipPath="url(#perch-ginger-ale-leg-back-th)">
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
              <clipPath id="perch-ginger-ale-leg-front-th"><rect x="-100" y="-100" width="500" height="477" /></clipPath>
              <clipPath id="perch-ginger-ale-leg-front-sh"><rect x="-100" y="377" width="500" height="400" /></clipPath>
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="2.34s" begin="-0.52s" repeatCount="indefinite" values="0 177 302; -8 177 302; 0 177 302; 4.8 177 302; 0 177 302" keyTimes="0; 0.25; 0.5; 0.75; 1" calcMode="spline" keySplines=".4 0 .6 1; .4 0 .6 1; .4 0 .6 1; .4 0 .6 1" />
                <g transform="translate(75 -75)">
                  <g clipPath="url(#perch-ginger-ale-leg-front-sh)">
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
              <circle className="char-knee" cx="177" cy="302" r="12" fill="#fbf2e0" />
              <g transform="rotate(-90 102 302)">
                <g clipPath="url(#perch-ginger-ale-leg-front-th)">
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
              <clipPath id="perch-ginger-ale-hem"><rect x="-100" y="-100" width="500" height="414" /></clipPath>
              <g transform="rotate(0 104 302)">
                <g clipPath="url(#perch-ginger-ale-hem)">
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
              </g>
              <g transform="rotate(-4 104 124)">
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
              </g>
              <g transform="rotate(-6 121 170)">
                <g className="char-fill" transform="translate(3 2.5)">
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
          </svg>
        </div>
        <Script src="/scripts/home-2.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
        <p className="visually-hidden" data-astro-cid-eykxo7h2="">
          Balance in every pour. Made to complement, never compete. Good things come together
        </p>
        <div className="marquee__track" aria-hidden="true" data-astro-cid-eykxo7h2="">
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Balance in every pour</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Made to complement, never compete</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things come together</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Balance in every pour</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Made to complement, never compete</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things come together</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
          <div className="marquee__group" data-astro-cid-eykxo7h2="">
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Balance in every pour</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Made to complement, never compete</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things come together</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Balance in every pour</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Made to complement, never compete</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
            <span className="marquee__item" data-astro-cid-eykxo7h2="">Good things come together</span>
            <span className="marquee__star" data-astro-cid-eykxo7h2="">✦</span>
          </div>
        </div>
      </section>
      <section className="story" aria-labelledby="story-heading" data-astro-cid-ifouebka="">
        <div className="container story__grid" data-astro-cid-ifouebka="">
          <div className="story__head" data-astro-cid-ifouebka="">
            <p className="t-label story__kicker" data-astro-cid-ifouebka="">Everiq — Ever-Intelligent</p>
            <h2 id="story-heading" className="story__heading" data-astro-cid-ifouebka="">Our Story</h2>
          </div>
          <div className="story__body" data-astro-cid-ifouebka="">
            <p className="story__lead" data-astro-cid-ifouebka="">Good drinks deserve good company.</p>
            <p className="story__para" data-astro-cid-ifouebka="">
              Everiq began with a simple belief: a mixer should let your coffee, your spirit or your own creation taste like itself. Balanced, never loud, and made with care.
            </p>
            <a className="link-arrow" href="/our-story/" data-astro-cid-ifouebka="">Read our story</a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
