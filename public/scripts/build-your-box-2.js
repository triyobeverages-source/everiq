/**
 * Build Your Box: pick a box size, fill it with flavours, then "Add box to cart"
 * (see /scripts/cart.js). The box being built is remembered in localStorage
 * ("everiq-box") so it survives a reload.
 */
const KEY = `everiq-box`;
const builder = document.querySelector(`[data-builder]`);
if (builder) {
  const price = Number(builder.dataset.price);
  const flavours = [...builder.querySelectorAll(`.flavour`)];
  const sizes = [...builder.querySelectorAll(`input[name="size"]`)];
  const $ = (sel) => builder.querySelector(sel);
  const filledEl = $(`[data-filled]`);
  const sizeEl = $(`[data-size]`);
  const status = $(`[data-status]`);
  const meter = $(`[data-meter]`);
  const totalEl = $(`[data-total]`);
  const build = $(`[data-build]`);
  const note = $(`[data-note]`);
  const live = $(`[data-live]`);

  const counts = Object.fromEntries(flavours.map((f) => [f.dataset.slug, 0]));
  // Out-of-stock flavours (data-out-of-stock, from src/lib/shop.ts) can't go in a box.
  const soldOut = new Set(flavours.filter((f) => f.hasAttribute(`data-out-of-stock`)).map((f) => f.dataset.slug));
  let size = Number(sizes.find((r) => r.checked)?.value ?? 12);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? `null`);
    if (saved && sizes.some((r) => Number(r.value) === saved.size)) {
      size = saved.size;
      for (const slug of Object.keys(counts)) counts[slug] = soldOut.has(slug) ? 0 : Math.max(0, Math.floor(saved.counts?.[slug] ?? 0));
    }
  } catch {}
  sizes.forEach((r) => (r.checked = Number(r.value) === size));

  const rupees = (n) => `Rs. ${n.toLocaleString(`en-IN`)}`;
  const filled = () => Object.values(counts).reduce((a, b) => a + b, 0);

  const render = (announce) => {
    const n = filled();
    const left = size - n;
    filledEl.textContent = String(n);
    sizeEl.textContent = String(size);
    status.dataset.state = left > 0 ? `short` : left === 0 ? `full` : `over`;
    status.textContent = left > 0 ? `${left} more to go` : left === 0 ? `Box full ✓` : `Remove ${-left} to fit`;
    meter.setAttribute(`aria-valuemax`, String(size));
    meter.setAttribute(`aria-valuenow`, String(Math.min(n, size)));
    const scale = Math.max(size, n);
    meter.querySelectorAll(`[data-seg]`).forEach((seg) => {
      seg.style.width = `${(counts[seg.dataset.seg] / scale) * 100}%`;
    });
    for (const f of flavours) {
      const c = counts[f.dataset.slug];
      f.querySelector(`output`).textContent = String(c);
      f.classList.toggle(`has-cans`, c > 0);
      f.querySelector(`[data-step="-1"]`).disabled = c === 0;
      f.querySelector(`[data-step="1"]`).disabled = n >= size || soldOut.has(f.dataset.slug);
    }
    totalEl.textContent = n > 0 ? rupees(n * price) : `Rs. —`;
    const full = left === 0;
    build.setAttribute(`aria-disabled`, String(!full));
    const free = window.EveriqCart?.offerOn() ? window.EveriqCart.offer.freeBySize[size] || 0 : 0;
    note.textContent = full
      ? `Your box is full. Add it to your cart.${free ? ` Christmas offer: ${free} free cans come with it.` : ``}`
      : left > 0
        ? `Add ${left} more ${left === 1 ? `can` : `cans`} to build your box.`
        : `Your box is over by ${-left}. Remove ${-left === 1 ? `a can` : `some cans`} or pick a bigger box.`;
    if (announce) live.textContent = `${announce} ${status.textContent}.`;
    try {
      localStorage.setItem(KEY, JSON.stringify({ size, counts }));
    } catch {}
  };

  builder.addEventListener(`click`, (e) => {
    const btn = e.target.closest(`[data-step]`);
    if (!btn || btn.disabled) return;
    const f = btn.closest(`.flavour`);
    const slug = f.dataset.slug;
    const step = Number(btn.dataset.step);
    if (step > 0 && (filled() >= size || soldOut.has(slug))) return;
    counts[slug] = Math.max(0, counts[slug] + step);
    render(`${f.dataset.name}: ${counts[slug]}.`);
  });
  builder.addEventListener(`change`, (e) => {
    if (e.target.name !== `size`) return;
    size = Number(e.target.value);
    render(`Box of ${size} cans.`);
  });
  build.addEventListener(`click`, (e) => {
    e.preventDefault();
    if (build.getAttribute(`aria-disabled`) === `true`) {
      live.textContent = note.textContent ?? ``;
      return;
    }
    const mix = Object.fromEntries(Object.entries(counts).filter(([, c]) => c > 0));
    const line = { type: `box`, size, mix, qty: 1 };
    if (window.EveriqCart) window.EveriqCart.add(line);
    else document.dispatchEvent(new CustomEvent(`everiq:cart-add`, { detail: line }));
    // Start a fresh box, ready for another one.
    for (const slug of Object.keys(counts)) counts[slug] = 0;
    render();
    note.textContent = `Box added to your cart. Build another, or check out from the cart.`;
  });
  builder.addEventListener(`submit`, (e) => e.preventDefault());
  document.addEventListener(`everiq:cart-ready`, () => render(), { once: true });
  render();
}
