/**
 * The shop's price list and cart rules.
 *
 * The browser keeps the cart, but the server never trusts its prices: when a customer
 * pays, /api/checkout/order re-prices every line from this file before asking Razorpay
 * for an order. Change prices, pack sizes or box sizes here only.
 *
 *  - Single flavours are sold in packs of 6, 8, 12, 16 or 24 cans (Collection page).
 *  - Mixed boxes hold 6, 12 or 24 cans and must be exactly full (Build Your Box).
 *    The two lists differ on purpose: mixed boxes are limited by packaging.
 *  - Every can is Rs. 60. Delivery is free (client, 23 Dec 2026).
 *  - Christmas offer (client, 25 Dec 2026): every pack or mix box of 6 gets 2 free cans,
 *    every pack or mix box of 12 gets 6 free cans, until 31 Dec 2026 11:59 pm IST.
 *    The free cans' flavours are picked by the Everiq team. See OFFER below.
 */

export type Slug = "plain-and-simple" | "sugar-free" | "pink-grapefruit" | "ginger-ale";

export const PRODUCTS: Record<Slug, { name: string; price: number }> = {
  "plain-and-simple": { name: "Plain & Simple Tonic Water", price: 60 },
  "sugar-free": { name: "Sugar Free Tonic Water", price: 60 },
  "pink-grapefruit": { name: "Pink Grapefruit Tonic Water", price: 60 },
  "ginger-ale": { name: "Ginger Ale The Original", price: 60 },
};

export const SLUGS = Object.keys(PRODUCTS) as Slug[];

/**
 * Flavours that can't be bought right now (client, 25 Dec 2026: Sugar Free).
 * Out-of-stock flavours show "Out of stock" on the Collection page and Build Your Box,
 * are removed from carts, and are refused by the server. To bring one back, take it out
 * of this list and redeploy.
 */
export const OUT_OF_STOCK: Slug[] = ["sugar-free"];
export const isOutOfStock = (slug: string) => (OUT_OF_STOCK as string[]).includes(slug);
export const PACK_SIZES = [6, 8, 12, 16, 24] as const;
export const BOX_SIZES = [6, 12, 24] as const;
export const DELIVERY_FEE = 0;

/**
 * The Christmas offer. Free cans per pack/box size; nothing is charged for them.
 * It switches itself off at `endsAt` (the popup, the cart and the server all check this).
 * To end it early or change it, edit here and redeploy.
 */
export const OFFER = {
  id: "christmas-2026",
  name: "Christmas offer",
  endsAt: "2026-12-31T23:59:59+05:30",
  freeBySize: { 6: 2, 12: 6 } as Record<number, number>,
};
export const offerActive = (now = Date.now()) => now <= Date.parse(OFFER.endsAt);
const freeFor = (cans: number, on: boolean) => (on ? OFFER.freeBySize[cans] ?? 0 : 0);

/** Sanity limits, so one order can't be absurd by mistake. */
export const MAX_LINES = 12;
export const MAX_QTY = 20;

/** What the browser sends for one cart line. */
export type CartLine =
  | { type: "pack"; slug: Slug; cans: number; qty: number }
  | { type: "box"; size: number; mix: Partial<Record<Slug, number>>; qty: number };

export type PricedLine = {
  title: string; // "Plain & Simple Tonic Water, 12 cans" or "Mix box, 12 cans"
  detail: string; // for a box: "Plain & Simple Tonic Water × 6, Ginger Ale The Original × 6"
  code: string; // compact form kept on the Razorpay order: "P:plain-and-simple:12x1"
  cans: number; // cans paid for in one pack/box
  free: number; // free cans for the whole line (all qty), from the offer
  qty: number;
  amount: number; // rupees, for all qty
};

export type PricedCart = {
  lines: PricedLine[];
  cans: number; // paid cans
  freeCans: number; // free cans from the offer (flavours picked by the team)
  offer: boolean; // was the offer applied
  subtotal: number;
  delivery: number;
  total: number;
};

const isInt = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n);

/** Check and price one line. Returns null if anything about it is not on sale. */
export function priceLine(raw: unknown, offer = false, checkStock = true): PricedLine | null {
  if (!raw || typeof raw !== "object") return null;
  const l = raw as Record<string, unknown>;
  const qty = l.qty;
  if (!isInt(qty) || qty < 1 || qty > MAX_QTY) return null;

  if (l.type === "pack") {
    const slug = l.slug as Slug;
    const cans = l.cans;
    if (!SLUGS.includes(slug) || (checkStock && isOutOfStock(slug)) || !isInt(cans) || !(PACK_SIZES as readonly number[]).includes(cans)) return null;
    const p = PRODUCTS[slug];
    return { title: `${p.name}, ${cans} cans`, detail: "", code: `P:${slug}:${cans}x${qty}`, cans, free: freeFor(cans, offer) * qty, qty, amount: cans * p.price * qty };
  }

  if (l.type === "box") {
    const size = l.size;
    if (!isInt(size) || !(BOX_SIZES as readonly number[]).includes(size)) return null;
    if (!l.mix || typeof l.mix !== "object" || Array.isArray(l.mix)) return null;
    const mix = l.mix as Record<string, unknown>;
    if (Object.keys(mix).some((k) => !SLUGS.includes(k as Slug))) return null;
    let filled = 0;
    let amount = 0;
    const parts: string[] = [];
    const codes: string[] = [];
    for (const slug of SLUGS) {
      const n = mix[slug] ?? 0;
      if (!isInt(n) || n < 0) return null;
      if (n === 0) continue;
      if (checkStock && isOutOfStock(slug)) return null;
      filled += n;
      amount += n * PRODUCTS[slug].price;
      parts.push(`${PRODUCTS[slug].name} × ${n}`);
      codes.push(`${slug}=${n}`);
    }
    if (filled !== size) return null; // a box must be exactly full
    return { title: `Mix box, ${size} cans`, detail: parts.join(", "), code: `B:${size}:${codes.join(",")}x${qty}`, cans: size, free: freeFor(size, offer) * qty, qty, amount: amount * qty };
  }
  return null;
}

/**
 * Price a whole cart. Any bad line makes the whole cart invalid (null).
 * `offer` says whether the Christmas offer applies (decided when the order is created).
 * `checkStock` is false only when re-reading an order that was already created (and paid).
 */
export function priceCart(raw: unknown, offer = offerActive(), checkStock = true): PricedCart | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_LINES) return null;
  const lines: PricedLine[] = [];
  for (const r of raw) {
    const line = priceLine(r, offer, checkStock);
    if (!line) return null;
    lines.push(line);
  }
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const cans = lines.reduce((s, l) => s + l.cans * l.qty, 0);
  const freeCans = lines.reduce((s, l) => s + l.free, 0);
  return { lines, cans, freeCans, offer: freeCans > 0, subtotal, delivery: DELIVERY_FEE, total: subtotal + DELIVERY_FEE };
}

export const rupees = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
