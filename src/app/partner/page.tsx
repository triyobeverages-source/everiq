import type { Metadata } from "next";
import Script from "next/script";
import SiteShell from "@/components/SiteShell";
import "@/styles/partner.css";

export const metadata: Metadata = {
  title: { absolute: "Partner With Us — Everiq" },
  description: "Distributors, stores, restaurants, cafés, hotels, corporate orders, events and brand collaborations: tell us what you have in mind and the Everiq team will be in touch.",
  openGraph: {
    type: "website",
    title: "Partner With Us — Everiq",
    description: "Distributors, stores, restaurants, cafés, hotels, corporate orders, events and brand collaborations: tell us what you have in mind and the Everiq team will be in touch.",
    siteName: "Everiq",
  },
};

export default function PartnerPage() {
  return (
    <SiteShell>
      <section className="intro container" aria-labelledby="partner-title" data-astro-cid-rgbk3eed="">
        <p className="t-label intro__kicker" data-astro-cid-rgbk3eed="">Partner with us</p>
        <h1 id="partner-title" className="intro__title" data-astro-cid-rgbk3eed="">{"Let's build something good."}</h1>
        <p className="intro__body" data-astro-cid-rgbk3eed="">
          {"Whether you're looking to bring Everiq to your market, stock us at your store, serve us at your establishment or collaborate on something exciting, we'd love to hear from you."}
        </p>
        <p className="intro__body" data-astro-cid-rgbk3eed="">
          Tell us a little about yourself and what you have in mind.
        </p>
      </section>
      <div className="container wrap" data-astro-cid-rgbk3eed="">
        <form className="card" data-partner="" noValidate data-astro-cid-rgbk3eed="">
          <div className="errors" data-error-summary="" tabIndex={-1} hidden data-astro-cid-rgbk3eed="" />
          <fieldset className="step" data-field="category" data-astro-cid-rgbk3eed="">
            <legend className="step__title" data-astro-cid-rgbk3eed="">
              <span className="step__num" data-astro-cid-rgbk3eed="">01 /</span>
              {" What brings you here?"}
            </legend>
            <p className="step__q" id="cat-q" data-astro-cid-rgbk3eed="">
              {"How would you like to partner with Everiq? "}
              <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
            </p>
            <div className="cats" role="radiogroup" aria-labelledby="cat-q" aria-required="true" data-astro-cid-rgbk3eed="">
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="distributor" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">01</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Distributor</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="retailer" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">02</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Retailer / Store</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="horeca" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">03</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Restaurant / Café / Hotel</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="corporate" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">04</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Corporate Orders</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="events" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">05</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">{"Events & Collaborations"}</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="brand" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">06</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Brand / Marketing Collaboration</span>
              </label>
              <label className="cat" data-astro-cid-rgbk3eed="">
                <input type="radio" name="category" value="other" required data-astro-cid-rgbk3eed="" />
                <span className="cat__num" data-astro-cid-rgbk3eed="">07</span>
                <span className="cat__label" data-astro-cid-rgbk3eed="">Other Enquiries</span>
              </label>
            </div>
            <p className="msg" data-msg="category" hidden data-astro-cid-rgbk3eed="" />
          </fieldset>
          <fieldset className="step" data-astro-cid-rgbk3eed="">
            <legend className="step__title" data-astro-cid-rgbk3eed="">
              <span className="step__num" data-astro-cid-rgbk3eed="">02 /</span>
              {" A little about you"}
            </legend>
            <div className="grid" data-astro-cid-rgbk3eed="">
              <div className="f" data-field="fullName" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-fullName" data-astro-cid-rgbk3eed="">
                  {"Full Name "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <input id="f-fullName" name="fullName" type="text" required autoComplete="name" maxLength={160} data-astro-cid-rgbk3eed="" />
                <p className="msg" data-msg="fullName" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f" data-field="business" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-business" data-astro-cid-rgbk3eed="">
                  {"Business / Organisation Name "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <input id="f-business" name="business" type="text" required autoComplete="organization" maxLength={160} data-astro-cid-rgbk3eed="" />
                <p className="msg" data-msg="business" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f" data-field="email" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-email" data-astro-cid-rgbk3eed="">
                  {"Work Email Address "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <input id="f-email" name="email" type="email" required autoComplete="email" maxLength={160} data-astro-cid-rgbk3eed="" />
                <p className="msg" data-msg="email" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f" data-field="phone" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-phone" data-astro-cid-rgbk3eed="">
                  {"Contact Number "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <div className="phone" data-astro-cid-rgbk3eed="">
                  <select name="dial" aria-label="Country code" data-astro-cid-rgbk3eed="" defaultValue="+91">
                    <option value="+91" data-astro-cid-rgbk3eed="">+91</option>
                    <option value="+1" data-astro-cid-rgbk3eed="">+1</option>
                    <option value="+44" data-astro-cid-rgbk3eed="">+44</option>
                    <option value="+61" data-astro-cid-rgbk3eed="">+61</option>
                    <option value="+65" data-astro-cid-rgbk3eed="">+65</option>
                    <option value="+971" data-astro-cid-rgbk3eed="">+971</option>
                  </select>
                  <input id="f-phone" name="phone" type="tel" required autoComplete="tel-national" inputMode="tel" maxLength={20} data-astro-cid-rgbk3eed="" />
                </div>
                <p className="msg" data-msg="phone" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f" data-field="city" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-city" data-astro-cid-rgbk3eed="">
                  {"City "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <input id="f-city" name="city" type="text" required autoComplete="address-level2" maxLength={80} data-astro-cid-rgbk3eed="" />
                <p className="msg" data-msg="city" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f" data-field="state" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-state" data-astro-cid-rgbk3eed="">
                  {"State "}
                  <span className="req" aria-hidden="true" data-astro-cid-rgbk3eed="">*</span>
                </label>
                <select id="f-state" name="state" required data-astro-cid-rgbk3eed="" defaultValue="">
                  <option value="" disabled data-astro-cid-rgbk3eed="">Select</option>
                  <option value="Andhra Pradesh" data-astro-cid-rgbk3eed="">Andhra Pradesh</option>
                  <option value="Arunachal Pradesh" data-astro-cid-rgbk3eed="">Arunachal Pradesh</option>
                  <option value="Assam" data-astro-cid-rgbk3eed="">Assam</option>
                  <option value="Bihar" data-astro-cid-rgbk3eed="">Bihar</option>
                  <option value="Chhattisgarh" data-astro-cid-rgbk3eed="">Chhattisgarh</option>
                  <option value="Goa" data-astro-cid-rgbk3eed="">Goa</option>
                  <option value="Gujarat" data-astro-cid-rgbk3eed="">Gujarat</option>
                  <option value="Haryana" data-astro-cid-rgbk3eed="">Haryana</option>
                  <option value="Himachal Pradesh" data-astro-cid-rgbk3eed="">Himachal Pradesh</option>
                  <option value="Jharkhand" data-astro-cid-rgbk3eed="">Jharkhand</option>
                  <option value="Karnataka" data-astro-cid-rgbk3eed="">Karnataka</option>
                  <option value="Kerala" data-astro-cid-rgbk3eed="">Kerala</option>
                  <option value="Madhya Pradesh" data-astro-cid-rgbk3eed="">Madhya Pradesh</option>
                  <option value="Maharashtra" data-astro-cid-rgbk3eed="">Maharashtra</option>
                  <option value="Manipur" data-astro-cid-rgbk3eed="">Manipur</option>
                  <option value="Meghalaya" data-astro-cid-rgbk3eed="">Meghalaya</option>
                  <option value="Mizoram" data-astro-cid-rgbk3eed="">Mizoram</option>
                  <option value="Nagaland" data-astro-cid-rgbk3eed="">Nagaland</option>
                  <option value="Odisha" data-astro-cid-rgbk3eed="">Odisha</option>
                  <option value="Punjab" data-astro-cid-rgbk3eed="">Punjab</option>
                  <option value="Rajasthan" data-astro-cid-rgbk3eed="">Rajasthan</option>
                  <option value="Sikkim" data-astro-cid-rgbk3eed="">Sikkim</option>
                  <option value="Tamil Nadu" data-astro-cid-rgbk3eed="">Tamil Nadu</option>
                  <option value="Telangana" data-astro-cid-rgbk3eed="">Telangana</option>
                  <option value="Tripura" data-astro-cid-rgbk3eed="">Tripura</option>
                  <option value="Uttar Pradesh" data-astro-cid-rgbk3eed="">Uttar Pradesh</option>
                  <option value="Uttarakhand" data-astro-cid-rgbk3eed="">Uttarakhand</option>
                  <option value="West Bengal" data-astro-cid-rgbk3eed="">West Bengal</option>
                  <option value="Andaman and Nicobar Islands" data-astro-cid-rgbk3eed="">Andaman and Nicobar Islands</option>
                  <option value="Chandigarh" data-astro-cid-rgbk3eed="">Chandigarh</option>
                  <option value="Dadra and Nagar Haveli and Daman and Diu" data-astro-cid-rgbk3eed="">
                    Dadra and Nagar Haveli and Daman and Diu
                  </option>
                  <option value="Delhi" data-astro-cid-rgbk3eed="">Delhi</option>
                  <option value="Jammu and Kashmir" data-astro-cid-rgbk3eed="">Jammu and Kashmir</option>
                  <option value="Ladakh" data-astro-cid-rgbk3eed="">Ladakh</option>
                  <option value="Lakshadweep" data-astro-cid-rgbk3eed="">Lakshadweep</option>
                  <option value="Puducherry" data-astro-cid-rgbk3eed="">Puducherry</option>
                </select>
                <p className="msg" data-msg="state" hidden data-astro-cid-rgbk3eed="" />
              </div>
              <div className="f f--wide" data-astro-cid-rgbk3eed="">
                <label htmlFor="f-web" data-astro-cid-rgbk3eed="">Website / Instagram Handle</label>
                <input id="f-web" name="web" type="text" maxLength={200} data-astro-cid-rgbk3eed="" />
              </div>
            </div>
          </fieldset>
          <fieldset className="step" data-s3="" hidden data-astro-cid-rgbk3eed="">
            <legend className="step__title" data-astro-cid-rgbk3eed="">
              <span className="step__num" data-astro-cid-rgbk3eed="">03 /</span>
              {" Tell us about your business"}
            </legend>
            <div className="qs" data-cat="distributor" hidden data-astro-cid-rgbk3eed="">
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-distributor-regions" data-astro-cid-rgbk3eed="">
                  Which cities or regions do you currently operate in?
                </label>
                <input id="q-distributor-regions" name="distributor.regions" type="text" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">Which distribution channels do you currently serve?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="General Trade" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">General Trade</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="Modern Trade" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Modern Trade</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="HoReCa" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">HoReCa</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="E-commerce" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">E-commerce</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="Quick Commerce" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Quick Commerce</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.channels" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">
                  What product categories are currently part of your portfolio?
                </legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.portfolio" value="Beverages" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Beverages</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.portfolio" value={"Packaged Food & FMCG"} disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">{"Packaged Food & FMCG"}</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.portfolio" value="Alcoholic Beverages" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Alcoholic Beverages</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.portfolio" value="Hospitality Supplies" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Hospitality Supplies</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="checkbox" name="distributor.portfolio" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">How long have you been in the distribution business?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.years" value="Less than 1 year" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Less than 1 year</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.years" value="1–3 years" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">1–3 years</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.years" value="3–5 years" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">3–5 years</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.years" value="5–10 years" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">5–10 years</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.years" value="10+ years" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">10+ years</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">
                  Approximately how many retail / hospitality outlets do you currently serve?
                </legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.outlets" value="Below 50" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Below 50</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.outlets" value="50–100" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">50–100</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.outlets" value="100–250" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">100–250</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.outlets" value="250–500" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">250–500</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="distributor.outlets" value="500+" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">500+</span>
                  </label>
                </div>
              </fieldset>
            </div>
            <div className="qs" data-cat="retailer" hidden data-astro-cid-rgbk3eed="">
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What type of retail establishment do you operate?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Supermarket" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Supermarket</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Grocery Store" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Grocery Store</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Premium / Gourmet Store" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Premium / Gourmet Store</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Convenience Store" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Convenience Store</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Online Store" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Online Store</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.storeType" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">How many outlets do you currently operate?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.outlets" value="1" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">1</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.outlets" value="2–5" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">2–5</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.outlets" value="6–10" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">6–10</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.outlets" value="10+" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">10+</span>
                  </label>
                </div>
              </fieldset>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-retailer-city" data-astro-cid-rgbk3eed="">
                  Which city are your outlets located in?
                </label>
                <input id="q-retailer-city" name="retailer.city" type="text" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">
                  Are you currently stocking other premium beverage brands?
                </legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.premium" value="Yes" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Yes</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="retailer.premium" value="No" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">No</span>
                  </label>
                </div>
              </fieldset>
            </div>
            <div className="qs" data-cat="horeca" hidden data-astro-cid-rgbk3eed="">
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What type of establishment do you operate?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Restaurant" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Restaurant</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Café" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Café</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Hotel" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Hotel</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Bar / Lounge" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Bar / Lounge</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Club" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Club</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Cloud Kitchen" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Cloud Kitchen</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.venueType" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">How many locations do you operate?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.locations" value="1" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">1</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.locations" value="2–5" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">2–5</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.locations" value="6–10" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">6–10</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.locations" value="10+" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">10+</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">How are you considering using Everiq?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.usage" value="Beverage Menu" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Beverage Menu</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.usage" value="Guest / Customer Refreshments" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Guest / Customer Refreshments</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.usage" value={"Events & Special Experiences"} disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">{"Events & Special Experiences"}</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.usage" value="Retail / Takeaway Sales" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Retail / Takeaway Sales</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.usage" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">
                  Would you like to explore a regular supply partnership?
                </legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.regular" value="Yes" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Yes</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.regular" value="No" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">No</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="horeca.regular" value="Would like to discuss" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Would like to discuss</span>
                  </label>
                </div>
              </fieldset>
            </div>
            <div className="qs" data-cat="corporate" hidden data-astro-cid-rgbk3eed="">
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What are you interested in?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Office Pantry / Workplace Refreshments" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Office Pantry / Workplace Refreshments</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Corporate Gifting" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Corporate Gifting</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Employee Engagement" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Employee Engagement</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Client / Guest Hospitality" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Client / Guest Hospitality</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Corporate Events" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Corporate Events</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.interest" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">Approximately how many cans are you looking to order?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.cans" value="Below 100" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Below 100</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.cans" value="100–250" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">100–250</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.cans" value="250–500" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">250–500</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.cans" value="500–1,000" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">500–1,000</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.cans" value="1,000+" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">1,000+</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">Is this a one-time order or a recurring requirement?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.frequency" value="One-time" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">One-time</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.frequency" value="Monthly" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Monthly</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.frequency" value="Quarterly" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Quarterly</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="corporate.frequency" value="Ongoing / Regular" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Ongoing / Regular</span>
                  </label>
                </div>
              </fieldset>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-corporate-deliveryCity" data-astro-cid-rgbk3eed="">
                  Expected delivery city
                </label>
                <input id="q-corporate-deliveryCity" name="corporate.deliveryCity" type="text" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
            </div>
            <div className="qs" data-cat="events" hidden data-astro-cid-rgbk3eed="">
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What kind of event are you planning?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value="Corporate Event" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Corporate Event</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value="Festival" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Festival</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value="Brand Launch" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Brand Launch</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value="Private Event" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Private Event</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value={"Food & Beverage Event"} disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">{"Food & Beverage Event"}</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.eventType" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-events-eventName" data-astro-cid-rgbk3eed="">Event Name</label>
                <input id="q-events-eventName" name="events.eventName" type="text" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-events-eventDate" data-astro-cid-rgbk3eed="">Event Date</label>
                <input id="q-events-eventDate" name="events.eventDate" type="date" min="2026-12-16" disabled data-astro-cid-rgbk3eed="" />
              </div>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">Expected Attendance</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.attendance" value="Below 100" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Below 100</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.attendance" value="100–250" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">100–250</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.attendance" value="250–500" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">250–500</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.attendance" value="500–1,000" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">500–1,000</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.attendance" value="1,000+" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">1,000+</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What kind of association are you exploring?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.association" value="Product Partnership" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Product Partnership</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.association" value="Beverage Sponsorship" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Beverage Sponsorship</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.association" value="Sampling / Product Placement" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Sampling / Product Placement</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.association" value="Co-branded Experience" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Co-branded Experience</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="events.association" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
            </div>
            <div className="qs" data-cat="brand" hidden data-astro-cid-rgbk3eed="">
              <fieldset className="q" data-astro-cid-rgbk3eed="">
                <legend className="q__label" data-astro-cid-rgbk3eed="">What kind of collaboration are you proposing?</legend>
                <div className="chips" data-astro-cid-rgbk3eed="">
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Co-branded Campaign" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Co-branded Campaign</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Social Media Collaboration" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Social Media Collaboration</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Content Partnership" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Content Partnership</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Product Collaboration" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Product Collaboration</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Experiential Marketing" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Experiential Marketing</span>
                  </label>
                  <label className="chip" data-astro-cid-rgbk3eed="">
                    <input type="radio" name="brand.collabType" value="Other" disabled data-astro-cid-rgbk3eed="" />
                    <span data-astro-cid-rgbk3eed="">Other</span>
                  </label>
                </div>
              </fieldset>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-brand-agency" data-astro-cid-rgbk3eed="">Brand / Agency Name</label>
                <input id="q-brand-agency" name="brand.agency" type="text" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-brand-brief" data-astro-cid-rgbk3eed="">
                  Tell us briefly about the collaboration.
                </label>
                <textarea id="q-brand-brief" name="brand.brief" rows={4} maxLength={3000} disabled data-astro-cid-rgbk3eed="" />
              </div>
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-brand-link" data-astro-cid-rgbk3eed="">Website / Social Media Link</label>
                <input id="q-brand-link" name="brand.link" type="url" maxLength={300} disabled data-astro-cid-rgbk3eed="" />
              </div>
            </div>
            <div className="qs" data-cat="other" hidden data-astro-cid-rgbk3eed="">
              <div className="q f" data-astro-cid-rgbk3eed="">
                <label className="q__label" htmlFor="q-other-about" data-astro-cid-rgbk3eed="">What is your enquiry about?</label>
                <textarea id="q-other-about" name="other.about" rows={4} maxLength={3000} disabled data-astro-cid-rgbk3eed="" />
              </div>
            </div>
          </fieldset>
          <fieldset className="step" data-astro-cid-rgbk3eed="">
            <legend className="step__title" data-astro-cid-rgbk3eed="">
              <span className="step__num" data-astro-cid-rgbk3eed="">04 /</span>
              {" Anything else?"}
            </legend>
            <div className="f" data-astro-cid-rgbk3eed="">
              <label htmlFor="f-notes" data-astro-cid-rgbk3eed="">{"Anything else you'd like us to know?"}</label>
              <textarea id="f-notes" name="notes" rows={5} maxLength={3000} placeholder="Tell us a little more about your requirements, plans or ideas..." data-astro-cid-rgbk3eed="" />
            </div>
          </fieldset>
          <div className="trap" aria-hidden="true" data-astro-cid-rgbk3eed="">
            <label data-astro-cid-rgbk3eed="">
              {"Leave this empty "}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" data-astro-cid-rgbk3eed="" />
            </label>
          </div>
          <div className="submit" data-astro-cid-rgbk3eed="">
            <button className="send" type="submit" data-send="" data-astro-cid-rgbk3eed="">Send enquiry</button>
            <p className="send__status" data-status="" role="status" aria-live="polite" data-astro-cid-rgbk3eed="" />
          </div>
        </form>
        <section className="done" data-done="" hidden tabIndex={-1} aria-labelledby="done-title" data-astro-cid-rgbk3eed="">
          <h2 id="done-title" className="done__title" data-astro-cid-rgbk3eed="">Thank you for reaching out.</h2>
          <p className="done__body" data-astro-cid-rgbk3eed="">
            {"We've received your enquiry. The Everiq team will be in touch with you soon."}
          </p>
          <a className="send send--link" href="/" data-astro-cid-rgbk3eed="">Back to Everiq home</a>
        </section>
      </div>
      <Script src="/scripts/partner-1.js" strategy="afterInteractive" />
    </SiteShell>
  );
}
