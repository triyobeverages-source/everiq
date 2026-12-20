// Everiq Labs recipes (one entry per /everiq-labs/<slug>/ page).
export type Recipe = {
  title: string;
  description: string;
  product: "plain-and-simple" | "pink-grapefruit" | "sugar-free" | "ginger-ale";
  image: { src: string; srcSet: string; alt: string; sizes: string; width: string; height: string };
  kicker: string;
  name: string;
  desc: string;
  tags: string;
  need: string[];
  method: string[];
  productLabel: string;
  productHref: string;
  orderHref: string;
};

export const recipes: Record<string, Recipe> = {
  "berry-in-the-moment": {
    "title": "Berry In The Moment · Everiq Labs — Everiq",
    "description": "A fruity, slightly tart combination of berries and pink grapefruit tonic.",
    "product": "pink-grapefruit",
    "image": {
      "src": "/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp",
      "srcSet": "/_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_1RRlMq.webp 360w, /_astro/pink-grapefruit.C_RmR62g_1cAW9W.webp 480w",
      "alt": "Pink Grapefruit Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Teetotaler Mixes · 7 min · Easy",
    "name": "Berry In The Moment",
    "desc": "A fruity, slightly tart combination of berries and pink grapefruit tonic.",
    "tags": "Alcohol free · Strawberry · Grapefruit · Fruity · Tart",
    "need": [
      "Everiq Pink Grapefruit Tonic Water: 150 ml",
      "Strawberries: 3",
      "Lime juice: 10 ml",
      "Honey: 5 ml",
      "Ice: As needed"
    ],
    "method": [
      "Mash strawberries with honey and lime juice.",
      "Add ice.",
      "Pour in the grapefruit tonic.",
      "Stir gently."
    ],
    "productLabel": "Pink Grapefruit Tonic Water",
    "productHref": "/collection/#pink-grapefruit",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Pink%20Grapefruit%20Tonic%20Water."
  },
  "lemon-theory": {
    "title": "Lemon Theory · Everiq Labs — Everiq",
    "description": "A straightforward lemon-led tonic with a fresh citrus finish.",
    "product": "sugar-free",
    "image": {
      "src": "/_astro/sugar-free.Czk3xMC0_Mg8pe.webp",
      "srcSet": "/_astro/sugar-free.Czk3xMC0_Z1lS2S1.webp 240w, /_astro/sugar-free.Czk3xMC0_NappB.webp 360w, /_astro/sugar-free.Czk3xMC0_Raptn.webp 480w",
      "alt": "Sugar Free Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Everyday Refreshments · 5 min · Easy",
    "name": "Lemon Theory",
    "desc": "A straightforward lemon-led tonic with a fresh citrus finish.",
    "tags": "Everyday · Sugar free · Lemon · Citrus · Simple",
    "need": [
      "Everiq Sugar Free Tonic Water: 150 ml",
      "Lemon juice: 15 ml",
      "Orange slice: 1",
      "Ice: As needed"
    ],
    "method": [
      "Add lemon juice to a glass.",
      "Fill with ice.",
      "Pour in Sugar Free Tonic Water.",
      "Stir gently and garnish with orange."
    ],
    "productLabel": "Sugar Free Tonic Water",
    "productHref": "/collection/#sugar-free",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Sugar%20Free%20Tonic%20Water."
  },
  "pear-and-proper": {
    "title": "Pear & Proper · Everiq Labs — Everiq",
    "description": "A mellow combination of pear, rosemary and ginger.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Teetotaler Mixes · 5 min · Easy",
    "name": "Pear & Proper",
    "desc": "A mellow combination of pear, rosemary and ginger.",
    "tags": "Alcohol free · Pear · Rosemary · Ginger · Botanical",
    "need": [
      "Everiq Ginger Ale: 150 ml",
      "Pear juice: 40 ml",
      "Rosemary: 1 small sprig",
      "Lemon juice: 5 ml",
      "Ice: As needed"
    ],
    "method": [
      "Combine pear juice and lemon juice.",
      "Add ice.",
      "Top with ginger ale.",
      "Garnish with rosemary."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-apple-cooler": {
    "title": "The Apple Cooler · Everiq Labs — Everiq",
    "description": "An easy everyday combination of apple, lime and ginger ale.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Everyday Refreshments · 5 min · Easy",
    "name": "The Apple Cooler",
    "desc": "An easy everyday combination of apple, lime and ginger ale.",
    "tags": "Everyday · Apple · Ginger · Lime · Fruity",
    "need": [
      "Everiq Ginger Ale: 150 ml",
      "Apple juice: 40 ml",
      "Lime juice: 10 ml",
      "Green apple: 2 slices",
      "Ice: As needed"
    ],
    "method": [
      "Combine apple juice and lime juice.",
      "Add ice.",
      "Top with ginger ale.",
      "Garnish with green apple."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-botanical-edit": {
    "title": "The Botanical Edit · Everiq Labs — Everiq",
    "description": "A crisp, herbaceous zero-proof creation with cucumber, thyme and tonic.",
    "product": "plain-and-simple",
    "image": {
      "src": "/_astro/plain-and-simple.DyWiwAmT_x7Ph.webp",
      "srcSet": "/_astro/plain-and-simple.DyWiwAmT_2qfll3.webp 240w, /_astro/plain-and-simple.DyWiwAmT_Z20eHvr.webp 360w, /_astro/plain-and-simple.DyWiwAmT_ZApuII.webp 480w",
      "alt": "Plain & Simple Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Cocktail Builder · 5 min · Easy",
    "name": "The Botanical Edit",
    "desc": "A crisp, herbaceous zero-proof creation with cucumber, thyme and tonic.",
    "tags": "Zero proof · Botanical · Cucumber · Thyme · Citrus",
    "need": [
      "Everiq Plain Tonic Water: 150 ml",
      "Cucumber: 3 slices",
      "Thyme: 1 small sprig",
      "Lime juice: 10 ml",
      "Ice: As needed"
    ],
    "method": [
      "Gently press cucumber and thyme with lime juice.",
      "Add ice.",
      "Pour in the tonic water.",
      "Stir gently and garnish with thyme."
    ],
    "productLabel": "Plain & Simple Tonic Water",
    "productHref": "/collection/#plain-and-simple",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Plain%20%26%20Simple%20Tonic%20Water."
  },
  "the-citrus-affair": {
    "title": "The Citrus Affair · Everiq Labs — Everiq",
    "description": "A bright, layered citrus combination with orange and grapefruit.",
    "product": "pink-grapefruit",
    "image": {
      "src": "/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp",
      "srcSet": "/_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_1RRlMq.webp 360w, /_astro/pink-grapefruit.C_RmR62g_1cAW9W.webp 480w",
      "alt": "Pink Grapefruit Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Teetotaler Mixes · 5 min · Easy",
    "name": "The Citrus Affair",
    "desc": "A bright, layered citrus combination with orange and grapefruit.",
    "tags": "Alcohol free · Citrus · Orange · Grapefruit · Fruity",
    "need": [
      "Everiq Pink Grapefruit Tonic Water: 150 ml",
      "Orange juice: 30 ml",
      "Lime juice: 10 ml",
      "Orange slice: 1",
      "Ice: As needed"
    ],
    "method": [
      "Combine orange juice and lime juice.",
      "Add ice.",
      "Pour in the grapefruit tonic.",
      "Stir gently and garnish with orange."
    ],
    "productLabel": "Pink Grapefruit Tonic Water",
    "productHref": "/collection/#pink-grapefruit",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Pink%20Grapefruit%20Tonic%20Water."
  },
  "the-ginger-brew": {
    "title": "The Ginger Brew · Everiq Labs — Everiq",
    "description": "A coffee experiment that brings together chilled cold brew and the warm character of ginger ale.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Coffee Experiments · 5 min · Easy",
    "name": "The Ginger Brew",
    "desc": "A coffee experiment that brings together chilled cold brew and the warm character of ginger ale.",
    "tags": "Coffee · Cold brew · Ginger · Lemon · Experimental",
    "need": [
      "Everiq Ginger Ale: 120 ml",
      "Chilled cold brew: 45 ml",
      "Lemon juice: 5 ml",
      "Lemon peel: 1 strip",
      "Ice: As needed"
    ],
    "method": [
      "Fill a glass with ice.",
      "Add cold brew and lemon juice.",
      "Top with ginger ale.",
      "Stir gently and garnish with lemon peel."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-ginger-garden": {
    "title": "The Ginger Garden · Everiq Labs — Everiq",
    "description": "A simple, aromatic ginger ale refreshment with cucumber and lime.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Everyday Refreshments · 5 min · Easy",
    "name": "The Ginger Garden",
    "desc": "A simple, aromatic ginger ale refreshment with cucumber and lime.",
    "tags": "Everyday · Ginger · Cucumber · Mint · Lime",
    "need": [
      "Everiq Ginger Ale: 150 ml",
      "Cucumber: 3 slices",
      "Lime juice: 10 ml",
      "Mint: 3 leaves",
      "Ice: As needed"
    ],
    "method": [
      "Gently press cucumber and mint with lime juice.",
      "Add ice.",
      "Pour in ginger ale.",
      "Stir gently."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-golden-citrus": {
    "title": "The Golden Citrus · Everiq Labs — Everiq",
    "description": "A bright, citrus-led zero-proof drink with lemon and a clean tonic finish.",
    "product": "sugar-free",
    "image": {
      "src": "/_astro/sugar-free.Czk3xMC0_Mg8pe.webp",
      "srcSet": "/_astro/sugar-free.Czk3xMC0_Z1lS2S1.webp 240w, /_astro/sugar-free.Czk3xMC0_NappB.webp 360w, /_astro/sugar-free.Czk3xMC0_Raptn.webp 480w",
      "alt": "Sugar Free Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Cocktail Builder · 5 min · Easy",
    "name": "The Golden Citrus",
    "desc": "A bright, citrus-led zero-proof drink with lemon and a clean tonic finish.",
    "tags": "Zero proof · Sugar free · Orange · Lemon · Citrus",
    "need": [
      "Everiq Sugar Free Tonic Water: 150 ml",
      "Fresh lemon juice: 15 ml",
      "Orange juice: 20 ml",
      "Orange peel: 1 strip",
      "Ice: As needed"
    ],
    "method": [
      "Combine lemon juice and orange juice.",
      "Add ice to a glass.",
      "Pour in the juice mixture.",
      "Top with Sugar Free Tonic Water.",
      "Stir gently and garnish with orange peel."
    ],
    "productLabel": "Sugar Free Tonic Water",
    "productHref": "/collection/#sugar-free",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Sugar%20Free%20Tonic%20Water."
  },
  "the-golden-hour": {
    "title": "The Golden Hour · Everiq Labs — Everiq",
    "description": "A warm, fruit-led zero-proof drink with apple, ginger and a hint of lime.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Cocktail Builder · 5 min · Easy",
    "name": "The Golden Hour",
    "desc": "A warm, fruit-led zero-proof drink with apple, ginger and a hint of lime.",
    "tags": "Zero proof · Apple · Ginger · Warm spice · Fruity",
    "need": [
      "Everiq Ginger Ale: 150 ml",
      "Apple juice: 40 ml",
      "Lime juice: 10 ml",
      "Cinnamon stick: 1 small piece",
      "Ice: As needed"
    ],
    "method": [
      "Combine apple juice and lime juice.",
      "Add ice to a glass.",
      "Pour in the juice mixture.",
      "Top with ginger ale.",
      "Garnish with cinnamon."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-green-hour": {
    "title": "The Green Hour · Everiq Labs — Everiq",
    "description": "A cooling combination of cucumber, mint and lime.",
    "product": "ginger-ale",
    "image": {
      "src": "/_astro/ginger-ale.5zPkhjRd_ZQC5H.webp",
      "srcSet": "/_astro/ginger-ale.5zPkhjRd_Z2rvg7P.webp 240w, /_astro/ginger-ale.5zPkhjRd_ZhrMOd.webp 360w, /_astro/ginger-ale.5zPkhjRd_ZdrMKr.webp 480w",
      "alt": "Ginger Ale The Original can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Teetotaler Mixes · 5 min · Easy",
    "name": "The Green Hour",
    "desc": "A cooling combination of cucumber, mint and lime.",
    "tags": "Alcohol free · Cucumber · Mint · Lime · Refreshing",
    "need": [
      "Everiq Ginger Ale: 150 ml",
      "Cucumber: 4 slices",
      "Mint: 5 leaves",
      "Lime juice: 10 ml",
      "Ice: As needed"
    ],
    "method": [
      "Gently press cucumber and mint with lime juice.",
      "Add ice.",
      "Top with ginger ale.",
      "Stir gently and garnish with cucumber."
    ],
    "productLabel": "Ginger Ale The Original",
    "productHref": "/collection/#ginger-ale",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Ginger%20Ale%20The%20Original."
  },
  "the-pink-affair": {
    "title": "The Pink Affair · Everiq Labs — Everiq",
    "description": "A fruit-forward, citrus-led zero-proof creation with grapefruit at its centre.",
    "product": "pink-grapefruit",
    "image": {
      "src": "/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp",
      "srcSet": "/_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_1RRlMq.webp 360w, /_astro/pink-grapefruit.C_RmR62g_1cAW9W.webp 480w",
      "alt": "Pink Grapefruit Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Cocktail Builder · 5 min · Easy",
    "name": "The Pink Affair",
    "desc": "A fruit-forward, citrus-led zero-proof creation with grapefruit at its centre.",
    "tags": "Zero proof · Grapefruit · Orange · Citrus · Herbal",
    "need": [
      "Everiq Pink Grapefruit Tonic Water: 150 ml",
      "Orange juice: 20 ml",
      "Lime juice: 10 ml",
      "Rosemary: 1 small sprig",
      "Ice: As needed"
    ],
    "method": [
      "Combine the orange and lime juices.",
      "Add ice to a glass.",
      "Pour in the juice mixture and grapefruit tonic.",
      "Stir gently and garnish with rosemary."
    ],
    "productLabel": "Pink Grapefruit Tonic Water",
    "productHref": "/collection/#pink-grapefruit",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Pink%20Grapefruit%20Tonic%20Water."
  },
  "the-pink-caffeine": {
    "title": "The Pink Caffeine · Everiq Labs — Everiq",
    "description": "A lively meeting of espresso and pink grapefruit tonic, with a citrus-led finish.",
    "product": "pink-grapefruit",
    "image": {
      "src": "/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp",
      "srcSet": "/_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_1RRlMq.webp 360w, /_astro/pink-grapefruit.C_RmR62g_1cAW9W.webp 480w",
      "alt": "Pink Grapefruit Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Coffee Experiments · 5 min · Intermediate",
    "name": "The Pink Caffeine",
    "desc": "A lively meeting of espresso and pink grapefruit tonic, with a citrus-led finish.",
    "tags": "Coffee · Espresso · Grapefruit · Citrus · Experimental",
    "need": [
      "Everiq Pink Grapefruit Tonic Water: 120 ml",
      "Cooled espresso: 30 ml",
      "Grapefruit slice: 1",
      "Ice: As needed"
    ],
    "method": [
      "Fill a glass with ice.",
      "Add the grapefruit tonic.",
      "Slowly layer the cooled espresso over the drink.",
      "Garnish with a grapefruit slice."
    ],
    "productLabel": "Pink Grapefruit Tonic Water",
    "productHref": "/collection/#pink-grapefruit",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Pink%20Grapefruit%20Tonic%20Water."
  },
  "the-pink-pause": {
    "title": "The Pink Pause · Everiq Labs — Everiq",
    "description": "A simple grapefruit and citrus refreshment with a bright, clean finish.",
    "product": "pink-grapefruit",
    "image": {
      "src": "/_astro/pink-grapefruit.C_RmR62g_Z1yzop.webp",
      "srcSet": "/_astro/pink-grapefruit.C_RmR62g_Lyc3T.webp 240w, /_astro/pink-grapefruit.C_RmR62g_1RRlMq.webp 360w, /_astro/pink-grapefruit.C_RmR62g_1cAW9W.webp 480w",
      "alt": "Pink Grapefruit Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1275",
      "height": "3272"
    },
    "kicker": "Everyday Refreshments · 3 min · Easy",
    "name": "The Pink Pause",
    "desc": "A simple grapefruit and citrus refreshment with a bright, clean finish.",
    "tags": "Everyday · Grapefruit · Citrus · Simple · Refreshing",
    "need": [
      "Everiq Pink Grapefruit Tonic Water: 150 ml",
      "Lime juice: 5 ml",
      "Grapefruit wedge: 1",
      "Ice: As needed"
    ],
    "method": [
      "Fill a glass with ice.",
      "Add lime juice.",
      "Pour in Pink Grapefruit Tonic Water.",
      "Garnish with grapefruit."
    ],
    "productLabel": "Pink Grapefruit Tonic Water",
    "productHref": "/collection/#pink-grapefruit",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Pink%20Grapefruit%20Tonic%20Water."
  },
  "the-quiet-garden": {
    "title": "The Quiet Garden · Everiq Labs — Everiq",
    "description": "A delicate botanical combination of cucumber, basil and tonic.",
    "product": "plain-and-simple",
    "image": {
      "src": "/_astro/plain-and-simple.DyWiwAmT_x7Ph.webp",
      "srcSet": "/_astro/plain-and-simple.DyWiwAmT_2qfll3.webp 240w, /_astro/plain-and-simple.DyWiwAmT_Z20eHvr.webp 360w, /_astro/plain-and-simple.DyWiwAmT_ZApuII.webp 480w",
      "alt": "Plain & Simple Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Teetotaler Mixes · 5 min · Easy",
    "name": "The Quiet Garden",
    "desc": "A delicate botanical combination of cucumber, basil and tonic.",
    "tags": "Alcohol free · Botanical · Cucumber · Basil · Refreshing",
    "need": [
      "Everiq Plain Tonic Water: 150 ml",
      "Cucumber: 2 slices",
      "Basil: 2 leaves",
      "Lime juice: 10 ml",
      "Ice: As needed"
    ],
    "method": [
      "Gently press cucumber and basil with lime juice.",
      "Add ice.",
      "Pour in the tonic water.",
      "Stir gently."
    ],
    "productLabel": "Plain & Simple Tonic Water",
    "productHref": "/collection/#plain-and-simple",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Plain%20%26%20Simple%20Tonic%20Water."
  },
  "the-tonic-shot": {
    "title": "The Tonic Shot · Everiq Labs — Everiq",
    "description": "A coffee-and-tonic experiment with a bright, bitter and refreshing finish.",
    "product": "plain-and-simple",
    "image": {
      "src": "/_astro/plain-and-simple.DyWiwAmT_x7Ph.webp",
      "srcSet": "/_astro/plain-and-simple.DyWiwAmT_2qfll3.webp 240w, /_astro/plain-and-simple.DyWiwAmT_Z20eHvr.webp 360w, /_astro/plain-and-simple.DyWiwAmT_ZApuII.webp 480w",
      "alt": "Plain & Simple Tonic Water can",
      "sizes": "(max-width: 899px) 40vw, 22vw",
      "width": "1276",
      "height": "3272"
    },
    "kicker": "Coffee Experiments · 5 min · Intermediate",
    "name": "The Tonic Shot",
    "desc": "A coffee-and-tonic experiment with a bright, bitter and refreshing finish.",
    "tags": "Coffee · Espresso · Bitter · Citrus · Experimental",
    "need": [
      "Everiq Plain Tonic Water: 120 ml",
      "Cooled espresso: 30 ml",
      "Orange peel: 1 strip",
      "Ice: As needed"
    ],
    "method": [
      "Fill a glass with ice.",
      "Add the tonic water.",
      "Slowly pour the cooled espresso over the back of a spoon.",
      "Garnish with orange peel."
    ],
    "productLabel": "Plain & Simple Tonic Water",
    "productHref": "/collection/#plain-and-simple",
    "orderHref": "https://wa.me/917517315517?text=Hi%20Everiq%2C%20I%20would%20like%20to%20order%20Plain%20%26%20Simple%20Tonic%20Water."
  }
};
