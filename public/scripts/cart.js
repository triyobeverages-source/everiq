/**
 * The Everiq cart. Runs on every page (loaded by SiteShell).
 *
 * The cart lives in this browser only (localStorage "everiq-cart"); nothing is sent
 * anywhere until the customer pays on /checkout/. A line is either
 *   { type: "pack", slug, cans, qty }        one flavour, from the Collection page
 *   { type: "box", size, mix: {slug: n}, qty } a mixed box, from Build Your Box
 * Other pages add to it with window.EveriqCart.add(line) (they can also dispatch an
 * "everiq:cart-add" event with the line as detail). The prices here are for display;
 * the server re-prices the cart from src/lib/shop.ts before taking payment.
 */
(() => {
  const KEY = "everiq-cart";
  const root = document.querySelector("[data-cart]");
  if (!root || window.EveriqCart) return;

  const catalog = JSON.parse(root.dataset.catalog || "{}");
  const products = catalog.products || {};
  const maxQty = catalog.maxQty || 20;
  const maxLines = catalog.maxLines || 12;
  const $ = (sel) => root.querySelector(sel);
  const panel = $(".cart__panel");
  const list = $("[data-cart-lines]");
  const added = $("[data-cart-added]");
  const rupees = (n) => `Rs. ${n.toLocaleString("en-IN")}`;
  const slugs = Object.keys(products);
  const soldOut = new Set(catalog.outOfStock || []);
  const hasSoldOut = (l) => (l.type === "pack" ? soldOut.has(l.slug) : Object.keys(l.mix || {}).some((s) => soldOut.has(s) && l.mix[s] > 0));
  let notice = ""; // shown once, e.g. when an out-of-stock item was taken out of the cart

  /* ---------- storage ---------- */

  const valid = (l) => {
    if (!l || typeof l !== "object" || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > maxQty) return false;
    if (l.type === "pack") return slugs.includes(l.slug) && (catalog.packs || []).includes(l.cans);
    if (l.type === "box") {
      if (!(catalog.boxes || []).includes(l.size) || !l.mix || typeof l.mix !== "object") return false;
      let n = 0;
      for (const [s, c] of Object.entries(l.mix)) {
        if (!slugs.includes(s) || !Number.isInteger(c) || c < 0) return false;
        n += c;
      }
      return n === l.size;
    }
    return false;
  };

  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      const all = Array.isArray(saved?.lines) ? saved.lines.filter(valid).slice(0, maxLines) : [];
      const kept = all.filter((l) => !hasSoldOut(l));
      if (kept.length < all.length) {
        const names = [...soldOut].map((s) => products[s]?.name).filter(Boolean).join(", ");
        notice = `${names} ${soldOut.size === 1 ? "is" : "are"} out of stock for now, so we took ${all.length - kept.length === 1 ? "that item" : "those items"} out of your cart.`;
        try {
          localStorage.setItem(KEY, JSON.stringify({ v: 1, lines: kept }));
        } catch {}
      }
      return kept;
    } catch {
      return [];
    }
  };

  let lines = read();

  const write = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, lines }));
    } catch {}
  };

  /* Two lines are the same item if everything but qty matches. */
  const keyOf = (l) =>
    l.type === "pack" ? `P:${l.slug}:${l.cans}` : `B:${l.size}:${slugs.map((s) => l.mix[s] || 0).join(",")}`;

  const priceOf = (l) =>
    l.type === "pack"
      ? products[l.slug].price * l.cans * l.qty
      : slugs.reduce((sum, s) => sum + (l.mix[s] || 0) * products[s].price, 0) * l.qty;

  const titleOf = (l) => (l.type === "pack" ? products[l.slug].name : `Mix box`);
  const detailOf = (l) =>
    l.type === "pack"
      ? `${l.cans} cans`
      : `${l.size} cans: ` + slugs.filter((s) => l.mix[s] > 0).map((s) => `${products[s].name} × ${l.mix[s]}`).join(", ");

  /* Christmas offer (src/lib/shop.ts): free cans per pack/box size, until offer.endsAt. */
  const offer = catalog.offer || null;
  const offerOn = () => !!offer && Date.now() <= Date.parse(offer.endsAt);
  const freeOf = (l) => (offerOn() ? (offer.freeBySize[l.type === "pack" ? l.cans : l.size] || 0) * l.qty : 0);
  const freeTotal = () => lines.reduce((n, l) => n + freeOf(l), 0);
  const offerText = () => {
    const n = freeTotal();
    return n ? `${offer.name}: ${n} free ${n === 1 ? "can has" : "cans have"} been added to your order. Our team picks the flavours.` : "";
  };

  const count = () => lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = () => lines.reduce((n, l) => n + priceOf(l), 0);

  /* ---------- rendering ---------- */

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  const renderBadges = () => {
    const n = count();
    document.querySelectorAll("[data-cart-count]").forEach((b) => {
      b.textContent = String(n);
      b.hidden = n === 0;
    });
    document.querySelectorAll("[data-cart-count-label]").forEach((b) => {
      b.textContent = n === 0 ? ", empty" : `, ${n} ${n === 1 ? "item" : "items"}`;
    });
  };

  const render = () => {
    list.replaceChildren(
      ...lines.map((l, i) => {
        const li = el("li", "cart-line");
        if (l.type === "pack") li.dataset.product = l.slug;
        const info = el("div", "cart-line__info");
        info.append(el("p", "cart-line__title", titleOf(l)), el("p", "cart-line__detail", detailOf(l)));
        if (freeOf(l)) info.append(el("p", "cart-line__free", `+ ${freeOf(l)} FREE ${freeOf(l) === 1 ? "can" : "cans"}`));

        const qty = el("div", "cart-line__qty");
        const minus = el("button", "cart-line__step", "−");
        minus.type = "button";
        minus.dataset.i = String(i);
        minus.dataset.step = "-1";
        minus.disabled = l.qty <= 1;
        minus.setAttribute("aria-label", `One fewer: ${titleOf(l)}, ${detailOf(l)}`);
        const out = el("output", "cart-line__n", String(l.qty));
        out.setAttribute("aria-label", "Quantity");
        const plus = el("button", "cart-line__step", "+");
        plus.type = "button";
        plus.dataset.i = String(i);
        plus.dataset.step = "1";
        plus.disabled = l.qty >= maxQty;
        plus.setAttribute("aria-label", `One more: ${titleOf(l)}, ${detailOf(l)}`);
        qty.append(minus, out, plus);

        const side = el("div", "cart-line__side");
        side.append(el("p", "cart-line__price", rupees(priceOf(l))));
        const rm = el("button", "cart-line__remove", "Remove");
        rm.type = "button";
        rm.dataset.i = String(i);
        rm.dataset.remove = "";
        rm.setAttribute("aria-label", `Remove ${titleOf(l)}, ${detailOf(l)}`);
        side.append(rm);

        li.append(info, qty, side);
        return li;
      }),
    );
    const empty = lines.length === 0;
    $("[data-cart-empty]").hidden = !empty;
    $("[data-cart-foot]").hidden = empty;
    $("[data-cart-subtotal]").textContent = rupees(subtotal());
    $("[data-cart-total]").textContent = rupees(subtotal());
    const note = $("[data-cart-offer]");
    note.textContent = offerText();
    note.hidden = !note.textContent;
    renderBadges();
    document.dispatchEvent(new CustomEvent("everiq:cart-change", { detail: { lines: lines.slice() } }));
  };

  /* ---------- open / close ---------- */

  let lastFocus = null;
  const open = (message = "") => {
    added.textContent = [notice, message].filter(Boolean).join(" ");
    notice = "";
    if (!root.hidden) return;
    lastFocus = document.activeElement;
    root.hidden = false;
    document.documentElement.classList.add("cart-open");
    requestAnimationFrame(() => root.classList.add("is-open"));
    panel.focus();
  };
  const close = () => {
    if (root.hidden) return;
    root.classList.remove("is-open");
    document.documentElement.classList.remove("cart-open");
    root.hidden = true;
    added.textContent = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  /* ---------- changes ---------- */

  const add = (line) => {
    const l = { ...line, qty: line.qty || 1 };
    if (l.type === "box") l.mix = Object.fromEntries(Object.entries(l.mix || {}).filter(([, n]) => n > 0));
    if (!valid(l) || hasSoldOut(l)) return false;
    const k = keyOf(l);
    const same = lines.find((x) => keyOf(x) === k);
    let msg;
    if (same) {
      same.qty = Math.min(maxQty, same.qty + l.qty);
      msg = `Added. You now have ${same.qty} × ${titleOf(l)} (${detailOf(l)}).`;
    } else {
      if (lines.length >= maxLines) {
        open(`Your cart is full (${maxLines} different items). Check out or remove something first.`);
        return false;
      }
      lines.push(l);
      msg = `Added ${titleOf(l)} (${detailOf(l)}).`;
    }
    write();
    render();
    open(msg);
    return true;
  };

  const clear = () => {
    lines = [];
    write();
    render();
  };

  list.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    const i = Number(b.dataset.i);
    const l = lines[i];
    if (!l) return;
    if (b.hasAttribute("data-remove")) {
      lines.splice(i, 1);
      added.textContent = `Removed ${titleOf(l)} (${detailOf(l)}).`;
    } else {
      l.qty = Math.min(maxQty, Math.max(1, l.qty + Number(b.dataset.step)));
      added.textContent = `${titleOf(l)}: ${l.qty}.`;
    }
    write();
    render();
    // Keep focus in the panel after the list is rebuilt.
    const again = list.querySelector(`button[data-i="${Math.min(i, lines.length - 1)}"][data-step="${b.dataset.step}"]`);
    (again && !again.disabled ? again : panel).focus();
  });

  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-cart-close]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (root.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [...panel.querySelectorAll("a[href], button:not([disabled])")].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panel)) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    }
  });
  // Header cart buttons open the panel (they link to /checkout/ if this script never ran).
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cart-open]");
    if (!b) return;
    e.preventDefault();
    open();
  });
  document.addEventListener("everiq:cart-add", (e) => add(e.detail));
  // Another tab changed the cart.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    lines = read();
    render();
  });

  window.EveriqCart = {
    takeNotice: () => {
      const n = notice;
      notice = "";
      return n;
    },
    get: () => lines.map((l) => ({ ...l, mix: l.mix ? { ...l.mix } : undefined })),
    add,
    clear,
    open,
    close,
    subtotal,
    freeOf,
    offerText,
    offerOn,
    offer,
    titleOf,
    detailOf,
    priceOf,
  };
  render();
  document.dispatchEvent(new CustomEvent("everiq:cart-ready"));
})();
