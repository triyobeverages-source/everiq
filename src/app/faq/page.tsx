import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import "@/styles/faq.inline.css";

export const metadata: Metadata = {
  title: { absolute: "FAQ — Everiq" },
  description: "Got questions about Everiq? Calories, quinine, sugar-free options, how to serve, where to buy: everything about our products, answered.",
  openGraph: {
    type: "website",
    title: "FAQ — Everiq",
    description: "Got questions about Everiq? Calories, quinine, sugar-free options, how to serve, where to buy: everything about our products, answered.",
    siteName: "Everiq",
  },
};

export default function FaqPage() {
  return (
    <SiteShell current="/faq/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"So, what is Everiq?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Honestly? It’s the mixer we always wished someone had made. Three tonic waters and a ginger ale, built in India for people who actually care about what’s in their glass. Pour one over ice, dress it up with a fresh twist, or drink it straight from a cold can. It works every way.\"}},{\"@type\":\"Question\",\"name\":\"What does “Everiq” even mean?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Ever-Intelligent. It’s our way of saying the little things matter: knowing what to add, and having the guts to leave the rest out.\"}},{\"@type\":\"Question\",\"name\":\"Who’s behind it?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A small team that started with a plate of dosa and a conversation we couldn’t stop thinking about. Everiq is owned and marketed by Triyo Beverages Pvt. Ltd. in Pune. Every can is made for us by Patel Beverages Pvt. Ltd. in Vadodara, Gujarat, in an FSSAI-licensed facility.\"}},{\"@type\":\"Question\",\"name\":\"Is it made in India?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every single can. Proudly a product of India.\"}},{\"@type\":\"Question\",\"name\":\"Is there any alcohol in Everiq?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"None. Zero. All four drinks are completely non-alcoholic, and they’re made to taste great just as they are.\"}},{\"@type\":\"Question\",\"name\":\"What’s in the lineup?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Four cans. Four moods. All 250 ml. Plain & Simple Tonic Water: clean, classic, pure. Tonic the way it’s meant to taste. Sugar Free Tonic Water: light and crisp. Zero sugar, zero calories, all the fizz. Pink Grapefruit Tonic Water: elegant, zesty, a little bit extra. Ginger Ale (Original): bold, vivid and warm, with a kick you’ll feel.\"}},{\"@type\":\"Question\",\"name\":\"Okay, but which one’s for me?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Love that classic bitter bite? Plain & Simple. Keeping an eye on sugar? Sugar Free. Want something fruity and fresh? Pink Grapefruit. Want warmth and spice, with no bitterness at all? Ginger Ale. Still can’t decide? Get all four. We won’t judge.\"}},{\"@type\":\"Question\",\"name\":\"What’s the difference between Plain & Simple and Sugar Free?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Same classic tonic, same quinine bite. Plain & Simple is sweetened with sugar. Sugar Free swaps that for sucralose and acesulfame potassium, so you get 0 g sugar and 0 calories.\"}},{\"@type\":\"Question\",\"name\":\"Is Ginger Ale a tonic water?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Nope. It’s its own thing: a sparkling drink with ginger and lemon flavours. There’s no quinine in it, so there’s no bitter edge, just warmth.\"}},{\"@type\":\"Question\",\"name\":\"How many calories and how much sugar are we talking?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No fine print here. This is what’s in each 250 ml can, worked out from the per-100 ml values on our labels: Plain & Simple Tonic Water, 82, 20.5, Sugar, Yes, 100. Sugar Free Tonic Water, 0, 0, Sucralose + acesulfame potassium, Yes, 100. Pink Grapefruit Tonic Water, 82, 20.5, Sugar, Yes, 100. Ginger Ale, 82, 20.5, Sugar, No, 100 All four have 0 g fat and 0 g protein. The full nutrition panel is on every can.\"}},{\"@type\":\"Question\",\"name\":\"What actually goes into each can?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Short lists, on purpose: Plain & Simple Tonic Water: treated water, carbon dioxide, sugar, citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative). Sugar Free Tonic Water: treated water, carbon dioxide, sweeteners (sucralose, acesulfame potassium), citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative). Pink Grapefruit Tonic Water: treated water, carbon dioxide, sugar, citric acid, grapefruit flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative). Ginger Ale: treated water, carbon dioxide, sugar, acidity regulators (citric acid, trisodium citrate, malic acid), ginger and lemon flavouring substances (natural and nature-identical), natural caramel colour (INS 150d), sodium benzoate (preservative).\"}},{\"@type\":\"Question\",\"name\":\"What’s quinine, and why is it in my tonic?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Quinine is the soul of a tonic. It’s what gives that crisp, bitter edge you either love instantly or learn to crave. All three Everiq tonics have it. Our Ginger Ale doesn’t.\"}},{\"@type\":\"Question\",\"name\":\"Is there real grapefruit or ginger juice in the drinks?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We’ll be straight with you: no. Pink Grapefruit and Ginger Ale get their flavour from natural and nature-identical flavourings, not juice. The fruit on the can is there to show you what it tastes like.\"}},{\"@type\":\"Question\",\"name\":\"Is Everiq vegetarian?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Look for the green dot on every can.\"}},{\"@type\":\"Question\",\"name\":\"Is there caffeine in it?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Not a drop. None of the four has any caffeine, so an evening glass won’t keep you up.\"}},{\"@type\":\"Question\",\"name\":\"I’m managing diabetes. Is Sugar Free okay for me?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Sugar Free Tonic Water has 0 g sugar and 0 calories, and it’s sweetened with sucralose and acesulfame potassium. But you know your body, and your doctor knows your health. Please check with them about what’s right for you.\"}},{\"@type\":\"Question\",\"name\":\"Can kids drink Everiq?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Our Sugar Free Tonic Water contains non-caloric sweeteners and isn’t recommended for children. Our tonics also contain quinine, and that bitter bite is made for grown-up taste buds. Ginger Ale has no quinine and no sweeteners, but it does have sugar.\"}},{\"@type\":\"Question\",\"name\":\"I’m pregnant or breastfeeding. Can I have Everiq?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Sugar Free Tonic Water isn’t recommended for pregnant or breastfeeding women. All three tonics contain quinine, so if you’re pregnant, breastfeeding, sensitive to quinine or on any medication, please check with your doctor first. Better safe than sorry.\"}},{\"@type\":\"Question\",\"name\":\"What’s the best way to serve it?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Cold. Really cold. Chill the can, fill your glass with more ice than you think you need, and pour slowly down the side to keep every bubble. Finish with a garnish that suits the flavour. That first sip? That’s the moment.\"}},{\"@type\":\"Question\",\"name\":\"Can I just drink it on its own?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Please do. Straight from a chilled can, over ice, on a random Wednesday evening. A good drink doesn’t need an occasion.\"}},{\"@type\":\"Question\",\"name\":\"Give me some easy drinks to make at home.\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No bartending skills needed: Classic tonic & lime, Plain & Simple Tonic Water, Over big ice with a lime wheel and a sprig of thyme. Pink grapefruit spritz, Pink Grapefruit Tonic Water, Over ice with a grapefruit wedge, rosemary and a splash of orange juice. Cucumber mint cooler, Sugar Free Tonic Water, Over ice with a cucumber ribbon, mint and a squeeze of lime. Ginger highball, Ginger Ale, Over a tall stick of ice with a lemon twist. Ginger lime fizz, Ginger Ale, Over crushed ice with fresh lime juice and mint. Espresso tonic, Plain & Simple Tonic Water, Tonic over ice, then a shot of espresso poured slowly on top, with orange peel\"}},{\"@type\":\"Question\",\"name\":\"Why did my drink go flat so fast?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Warmth is the enemy of fizz. Keep cans in the fridge, use plenty of ice, pour gently, and don’t let it sit around. Drink it while it’s still alive.\"}},{\"@type\":\"Question\",\"name\":\"How should I store my cans?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Somewhere cool, dry and clean, away from direct sunlight. Then into the fridge before you serve.\"}},{\"@type\":\"Question\",\"name\":\"Where’s the expiry date?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Flip the can over. The batch number, manufacturing date, expiry date and MRP are all printed on the bottom.\"}},{\"@type\":\"Question\",\"name\":\"Can I save half a can for later?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We wouldn’t. Once it’s open, the fizz starts fading fast. Finish it, or share it.\"}},{\"@type\":\"Question\",\"name\":\"Are the cans recyclable?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Give your empty can a quick rinse and recycle it. Good drinks shouldn’t leave a mess behind.\"}},{\"@type\":\"Question\",\"name\":\"Where can I get my hands on Everiq?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Order from us by either building a mix box or just getting a pack of a specific one!\"}},{\"@type\":\"Question\",\"name\":\"How much does it cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The MRP (inclusive of all taxes) is Rs.60/- for 250 ml, and you can find the price on the bottom of every can.\"}},{\"@type\":\"Question\",\"name\":\"Do you deliver across India?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes, we do! Build your mix box or buy a pack of a specific one\"}},{\"@type\":\"Question\",\"name\":\"I run a restaurant, bar or café, or I’m planning an event. Can I order in bulk?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We’d love to be on your menu. Text us on WhatsApp at +917517315517 or drop an email at business@triyobeverages.com\"}},{\"@type\":\"Question\",\"name\":\"I want to distribute Everiq. Who do I talk to?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Let’s talk. Text us on WhatsApp at +917517315517 or drop an email at business@triyobeverages.com\"}},{\"@type\":\"Question\",\"name\":\"My can arrived damaged, or something tastes off. What now?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"That’s not the Everiq experience, and we’re sorry. Send us a photo of the can and the order number to care@triyobeverages.com, and we’ll make it right.\"}},{\"@type\":\"Question\",\"name\":\"How do I reach you?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We actually read every message. Email for support: care@triyobeverages.com Email for orders: business@triyobeverages.com Phone for support: +91 81404 93862 Phone for orders: +91 7517315517 Website: www.triyobeverages.com\"}}]}" }} />
      <section className="intro container" aria-labelledby="faq-title" data-astro-cid-vagwt47q="">
        <h1 id="faq-title" className="visually-hidden" data-astro-cid-vagwt47q="">FAQ</h1>
        <nav className="topics" aria-label="FAQ topics" data-astro-cid-vagwt47q="">
          <a className="topics__link" href="#about" data-astro-cid-vagwt47q="">About Everiq</a>
          <a className="topics__link" href="#range" data-astro-cid-vagwt47q="">The range</a>
          <a className="topics__link" href="#ingredients" data-astro-cid-vagwt47q="">{"Ingredients & nutrition"}</a>
          <a className="topics__link" href="#health" data-astro-cid-vagwt47q="">{"Health & dietary questions"}</a>
          <a className="topics__link" href="#serving" data-astro-cid-vagwt47q="">{"Serving & mixing"}</a>
          <a className="topics__link" href="#storage" data-astro-cid-vagwt47q="">{"Storage, expiry & recycling"}</a>
          <a className="topics__link" href="#orders" data-astro-cid-vagwt47q="">{"Buying, orders & saying hello"}</a>
        </nav>
      </section>
      <div className="container sections" data-astro-cid-vagwt47q="">
        <section className="group" id="about" aria-labelledby="about-h" data-astro-cid-vagwt47q="">
          <h2 id="about-h" className="group__title" data-astro-cid-vagwt47q="">About Everiq</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="what-is-everiq" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">So, what is Everiq?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">Honestly? It’s the mixer we always wished someone had made.</p>
                  <p data-astro-cid-6dtxihah="">
                    Three tonic waters and a ginger ale, built in India for people who actually care about what’s in their glass. Pour one over ice, dress it up with a fresh twist, or drink it straight from a cold can. It works every way.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="meaning" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">What does “Everiq” even mean?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Ever-Intelligent. It’s our way of saying the little things matter: knowing what to add, and having the guts to leave the rest out.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="who" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Who’s behind it?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    A small team that started with a plate of dosa and a conversation we couldn’t stop thinking about.
                  </p>
                  <p data-astro-cid-6dtxihah="">
                    Everiq is owned and marketed by Triyo Beverages Pvt. Ltd. in Pune. Every can is made for us by Patel Beverages Pvt. Ltd. in Vadodara, Gujarat, in an FSSAI-licensed facility.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="made-in-india" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is it made in India?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">Every single can. Proudly a product of India.</p>
                </div>
              </div>
            </details>
            <details className="qa" id="alcohol" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is there any alcohol in Everiq?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    None. Zero. All four drinks are completely non-alcoholic, and they’re made to taste great just as they are.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="range" aria-labelledby="range-h" data-astro-cid-vagwt47q="">
          <h2 id="range-h" className="group__title" data-astro-cid-vagwt47q="">The range</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="lineup" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">What’s in the lineup?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">Four cans. Four moods. All 250 ml.</p>
                  <ul data-astro-cid-6dtxihah="">
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">{"Plain & Simple Tonic Water"}</strong>
                      : clean, classic, pure. Tonic the way it’s meant to taste.
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Sugar Free Tonic Water</strong>
                      : light and crisp. Zero sugar, zero calories, all the fizz.
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Pink Grapefruit Tonic Water</strong>
                      : elegant, zesty, a little bit extra.
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Ginger Ale (Original)</strong>
                      : bold, vivid and warm, with a kick you’ll feel.
                    </li>
                  </ul>
                </div>
              </div>
            </details>
            <details className="qa" id="which-one" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Okay, but which one’s for me?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <ul data-astro-cid-6dtxihah="">
                    <li data-astro-cid-6dtxihah="">
                      {"Love that classic bitter bite? "}
                      <strong data-astro-cid-6dtxihah="">{"Plain & Simple."}</strong>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Keeping an eye on sugar? "}
                      <strong data-astro-cid-6dtxihah="">Sugar Free.</strong>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Want something fruity and fresh? "}
                      <strong data-astro-cid-6dtxihah="">Pink Grapefruit.</strong>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Want warmth and spice, with no bitterness at all? "}
                      <strong data-astro-cid-6dtxihah="">Ginger Ale.</strong>
                    </li>
                  </ul>
                  <p data-astro-cid-6dtxihah="">Still can’t decide? Get all four. We won’t judge.</p>
                  <a className="answer__cta" href="/build-your-box/" data-astro-cid-6dtxihah="">Make your own mix box</a>
                </div>
              </div>
            </details>
            <details className="qa" id="plain-vs-sugar-free" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">{"What’s the difference between Plain & Simple and Sugar Free?"}</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"Same classic tonic, same quinine bite. Plain & Simple is sweetened with sugar. Sugar Free swaps that for sucralose and acesulfame potassium, so you get 0 g sugar and 0 calories."}
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="ginger-ale-tonic" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is Ginger Ale a tonic water?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Nope. It’s its own thing: a sparkling drink with ginger and lemon flavours. There’s no quinine in it, so there’s no bitter edge, just warmth.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="ingredients" aria-labelledby="ingredients-h" data-astro-cid-vagwt47q="">
          <h2 id="ingredients-h" className="group__title" data-astro-cid-vagwt47q="">{"Ingredients & nutrition"}</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="calories-sugar" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">How many calories and how much sugar are we talking?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    No fine print here. This is what’s in each 250 ml can, worked out from the per-100 ml values on our labels:
                  </p>
                  <div className="answer__table" tabIndex={0} role="region" aria-label="Table" data-astro-cid-6dtxihah="">
                    <table data-astro-cid-6dtxihah="">
                      <thead data-astro-cid-6dtxihah="">
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="col" data-astro-cid-6dtxihah="">Drink</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Energy (kcal)</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Sugar (g)</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Sweetened with</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Quinine</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Sodium (mg)</th>
                        </tr>
                      </thead>
                      <tbody data-astro-cid-6dtxihah="">
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">{"Plain & Simple Tonic Water"}</th>
                          <td data-astro-cid-6dtxihah="">82</td>
                          <td data-astro-cid-6dtxihah="">20.5</td>
                          <td data-astro-cid-6dtxihah="">Sugar</td>
                          <td data-astro-cid-6dtxihah="">Yes</td>
                          <td data-astro-cid-6dtxihah="">100</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Sugar Free Tonic Water</th>
                          <td data-astro-cid-6dtxihah="">0</td>
                          <td data-astro-cid-6dtxihah="">0</td>
                          <td data-astro-cid-6dtxihah="">Sucralose + acesulfame potassium</td>
                          <td data-astro-cid-6dtxihah="">Yes</td>
                          <td data-astro-cid-6dtxihah="">100</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Pink Grapefruit Tonic Water</th>
                          <td data-astro-cid-6dtxihah="">82</td>
                          <td data-astro-cid-6dtxihah="">20.5</td>
                          <td data-astro-cid-6dtxihah="">Sugar</td>
                          <td data-astro-cid-6dtxihah="">Yes</td>
                          <td data-astro-cid-6dtxihah="">100</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Ginger Ale</th>
                          <td data-astro-cid-6dtxihah="">82</td>
                          <td data-astro-cid-6dtxihah="">20.5</td>
                          <td data-astro-cid-6dtxihah="">Sugar</td>
                          <td data-astro-cid-6dtxihah="">No</td>
                          <td data-astro-cid-6dtxihah="">100</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p data-astro-cid-6dtxihah="">All four have 0 g fat and 0 g protein. The full nutrition panel is on every can.</p>
                  <a className="answer__cta" href="/collection/" data-astro-cid-6dtxihah="">Shop now</a>
                </div>
              </div>
            </details>
            <details className="qa" id="ingredients-list" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">What actually goes into each can?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">Short lists, on purpose:</p>
                  <ul data-astro-cid-6dtxihah="">
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">{"Plain & Simple Tonic Water"}</strong>
                      : treated water, carbon dioxide, sugar, citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Sugar Free Tonic Water</strong>
                      : treated water, carbon dioxide, sweeteners (sucralose, acesulfame potassium), citric acid, flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Pink Grapefruit Tonic Water</strong>
                      : treated water, carbon dioxide, sugar, citric acid, grapefruit flavouring substances (natural and nature-identical), quinine, sodium benzoate (preservative).
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      <strong data-astro-cid-6dtxihah="">Ginger Ale</strong>
                      : treated water, carbon dioxide, sugar, acidity regulators (citric acid, trisodium citrate, malic acid), ginger and lemon flavouring substances (natural and nature-identical), natural caramel colour (INS 150d), sodium benzoate (preservative).
                    </li>
                  </ul>
                </div>
              </div>
            </details>
            <details className="qa" id="quinine" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">What’s quinine, and why is it in my tonic?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Quinine is the soul of a tonic. It’s what gives that crisp, bitter edge you either love instantly or learn to crave. All three Everiq tonics have it. Our Ginger Ale doesn’t.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="real-juice" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is there real grapefruit or ginger juice in the drinks?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    We’ll be straight with you: no. Pink Grapefruit and Ginger Ale get their flavour from natural and nature-identical flavourings, not juice. The fruit on the can is there to show you what it tastes like.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="vegetarian" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is Everiq vegetarian?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">Yes. Look for the green dot on every can.</p>
                </div>
              </div>
            </details>
            <details className="qa" id="caffeine" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Is there caffeine in it?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Not a drop. None of the four has any caffeine, so an evening glass won’t keep you up.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="health" aria-labelledby="health-h" data-astro-cid-vagwt47q="">
          <h2 id="health-h" className="group__title" data-astro-cid-vagwt47q="">{"Health & dietary questions"}</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="diabetes" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">I’m managing diabetes. Is Sugar Free okay for me?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Sugar Free Tonic Water has 0 g sugar and 0 calories, and it’s sweetened with sucralose and acesulfame potassium. But you know your body, and your doctor knows your health. Please check with them about what’s right for you.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="kids" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Can kids drink Everiq?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Our Sugar Free Tonic Water contains non-caloric sweeteners and isn’t recommended for children. Our tonics also contain quinine, and that bitter bite is made for grown-up taste buds. Ginger Ale has no quinine and no sweeteners, but it does have sugar.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="pregnancy" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">I’m pregnant or breastfeeding. Can I have Everiq?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Sugar Free Tonic Water isn’t recommended for pregnant or breastfeeding women. All three tonics contain quinine, so if you’re pregnant, breastfeeding, sensitive to quinine or on any medication, please check with your doctor first. Better safe than sorry.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="serving" aria-labelledby="serving-h" data-astro-cid-vagwt47q="">
          <h2 id="serving-h" className="group__title" data-astro-cid-vagwt47q="">{"Serving & mixing"}</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="best-serve" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">What’s the best way to serve it?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Cold. Really cold. Chill the can, fill your glass with more ice than you think you need, and pour slowly down the side to keep every bubble. Finish with a garnish that suits the flavour. That first sip? That’s the moment.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="on-its-own" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Can I just drink it on its own?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Please do. Straight from a chilled can, over ice, on a random Wednesday evening. A good drink doesn’t need an occasion.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="easy-drinks" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Give me some easy drinks to make at home.</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">No bartending skills needed:</p>
                  <div className="answer__table" tabIndex={0} role="region" aria-label="Table" data-astro-cid-6dtxihah="">
                    <table data-astro-cid-6dtxihah="">
                      <thead data-astro-cid-6dtxihah="">
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="col" data-astro-cid-6dtxihah="">Drink</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Everiq</th>
                          <th scope="col" data-astro-cid-6dtxihah="">Make it</th>
                        </tr>
                      </thead>
                      <tbody data-astro-cid-6dtxihah="">
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">{"Classic tonic & lime"}</th>
                          <td data-astro-cid-6dtxihah="">{"Plain & Simple Tonic Water"}</td>
                          <td data-astro-cid-6dtxihah="">Over big ice with a lime wheel and a sprig of thyme</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Pink grapefruit spritz</th>
                          <td data-astro-cid-6dtxihah="">Pink Grapefruit Tonic Water</td>
                          <td data-astro-cid-6dtxihah="">Over ice with a grapefruit wedge, rosemary and a splash of orange juice</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Cucumber mint cooler</th>
                          <td data-astro-cid-6dtxihah="">Sugar Free Tonic Water</td>
                          <td data-astro-cid-6dtxihah="">Over ice with a cucumber ribbon, mint and a squeeze of lime</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Ginger highball</th>
                          <td data-astro-cid-6dtxihah="">Ginger Ale</td>
                          <td data-astro-cid-6dtxihah="">Over a tall stick of ice with a lemon twist</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Ginger lime fizz</th>
                          <td data-astro-cid-6dtxihah="">Ginger Ale</td>
                          <td data-astro-cid-6dtxihah="">Over crushed ice with fresh lime juice and mint</td>
                        </tr>
                        <tr data-astro-cid-6dtxihah="">
                          <th scope="row" data-astro-cid-6dtxihah="">Espresso tonic</th>
                          <td data-astro-cid-6dtxihah="">{"Plain & Simple Tonic Water"}</td>
                          <td data-astro-cid-6dtxihah="">Tonic over ice, then a shot of espresso poured slowly on top, with orange peel</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </details>
            <details className="qa" id="flat" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Why did my drink go flat so fast?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Warmth is the enemy of fizz. Keep cans in the fridge, use plenty of ice, pour gently, and don’t let it sit around. Drink it while it’s still alive.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="storage" aria-labelledby="storage-h" data-astro-cid-vagwt47q="">
          <h2 id="storage-h" className="group__title" data-astro-cid-vagwt47q="">{"Storage, expiry & recycling"}</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="store" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">How should I store my cans?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Somewhere cool, dry and clean, away from direct sunlight. Then into the fridge before you serve.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="expiry" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Where’s the expiry date?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Flip the can over. The batch number, manufacturing date, expiry date and MRP are all printed on the bottom.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="half-can" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Can I save half a can for later?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    We wouldn’t. Once it’s open, the fizz starts fading fast. Finish it, or share it.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="recycle" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Are the cans recyclable?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    Yes. Give your empty can a quick rinse and recycle it. Good drinks shouldn’t leave a mess behind.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
        <section className="group" id="orders" aria-labelledby="orders-h" data-astro-cid-vagwt47q="">
          <h2 id="orders-h" className="group__title" data-astro-cid-vagwt47q="">{"Buying, orders & saying hello"}</h2>
          <div className="group__items" data-astro-cid-vagwt47q="">
            <details className="qa" id="where-to-buy" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Where can I get my hands on Everiq?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"Order from us by either "}
                    <a href="/build-your-box/" data-astro-cid-6dtxihah="">building a mix box</a>
                    {" or just "}
                    <a href="/collection/" data-astro-cid-6dtxihah="">getting a pack of a specific one</a>
                    !
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="price" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">How much does it cost?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    The MRP (inclusive of all taxes) is Rs.60/- for 250 ml, and you can find the price on the bottom of every can.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="delivery" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">Do you deliver across India?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"Yes, we do! "}
                    <a href="/build-your-box/" data-astro-cid-6dtxihah="">Build your mix box</a>
                    {" or "}
                    <a href="/collection/" data-astro-cid-6dtxihah="">buy a pack of a specific one</a>
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="bulk" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">
                  I run a restaurant, bar or café, or I’m planning an event. Can I order in bulk?
                </span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"We’d love to be on your menu. Text us on WhatsApp at "}
                    <a href="https://wa.me/917517315517" target="_blank" rel="noopener" data-astro-cid-6dtxihah="">+917517315517</a>
                    {" or drop an email at "}
                    <a href="mailto:business@triyobeverages.com" data-astro-cid-6dtxihah="">business@triyobeverages.com</a>
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="distribute" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">I want to distribute Everiq. Who do I talk to?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"Let’s talk. Text us on WhatsApp at "}
                    <a href="https://wa.me/917517315517" target="_blank" rel="noopener" data-astro-cid-6dtxihah="">+917517315517</a>
                    {" or drop an email at "}
                    <a href="mailto:business@triyobeverages.com" data-astro-cid-6dtxihah="">business@triyobeverages.com</a>
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="damaged" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">My can arrived damaged, or something tastes off. What now?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">
                    {"That’s not the Everiq experience, and we’re sorry. Send us a photo of the can and the order number to "}
                    <a href="mailto:care@triyobeverages.com" data-astro-cid-6dtxihah="">care@triyobeverages.com</a>
                    , and we’ll make it right.
                  </p>
                </div>
              </div>
            </details>
            <details className="qa" id="contact" data-astro-cid-vagwt47q="">
              <summary className="qa__q" data-astro-cid-vagwt47q="">
                <span data-astro-cid-vagwt47q="">How do I reach you?</span>
                <span className="qa__icon" aria-hidden="true" data-astro-cid-vagwt47q="" />
              </summary>
              <div className="qa__a" data-astro-cid-vagwt47q="">
                <div className="answer" data-astro-cid-6dtxihah="">
                  <p data-astro-cid-6dtxihah="">We actually read every message.</p>
                  <ul data-astro-cid-6dtxihah="">
                    <li data-astro-cid-6dtxihah="">
                      {"Email for support: "}
                      <a href="mailto:care@triyobeverages.com" data-astro-cid-6dtxihah="">care@triyobeverages.com</a>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Email for orders: "}
                      <a href="mailto:business@triyobeverages.com" data-astro-cid-6dtxihah="">business@triyobeverages.com</a>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Phone for support: "}
                      <a href="https://wa.me/918140493862" target="_blank" rel="noopener" data-astro-cid-6dtxihah="">+91 81404 93862</a>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Phone for orders: "}
                      <a href="https://wa.me/917517315517" target="_blank" rel="noopener" data-astro-cid-6dtxihah="">+91 7517315517</a>
                    </li>
                    <li data-astro-cid-6dtxihah="">
                      {"Website: "}
                      <a href="https://www.triyobeverages.com" target="_blank" rel="noopener" data-astro-cid-6dtxihah="">
                        www.triyobeverages.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </section>
      </div>
      <Script src="/scripts/faq-1.js" type="module" crossOrigin="anonymous" strategy="afterInteractive" />
    </SiteShell>
  );
}
