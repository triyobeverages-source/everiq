/* Order block on each band: pick a pack size, then "Add to cart" (see /scripts/cart.js). */
document.querySelectorAll(`[data-order]`).forEach((order) => {
  const slug = order.closest(`[data-product]`)?.dataset.product;
  const select = order.querySelector(`[data-qty]`);
  const total = order.querySelector(`[data-total]`);
  const btn = order.querySelector(`[data-order-btn]`);
  const price = Number(order.dataset.price);
  const update = () => {
    if (select.disabled) {
      // Out of stock (src/lib/shop.ts OUT_OF_STOCK).
      btn.disabled = true;
      total.textContent = `Out of stock for now`;
      return;
    }
    const cans = Number(select.value);
    btn.disabled = !cans;
    const free = cans && window.EveriqCart?.offerOn() ? window.EveriqCart.offer.freeBySize[cans] || 0 : 0;
    total.textContent = cans
      ? `Total: Rs. ${cans * price} (${cans} cans × Rs. ${price})${free ? ` + ${free} FREE cans` : ``}`
      : `Pick how many cans`;
  };
  select.addEventListener(`change`, update);
  document.addEventListener(`everiq:cart-ready`, update, { once: true });
  btn.addEventListener(`click`, () => {
    const cans = Number(select.value);
    if (!cans || !slug || select.disabled) return;
    const line = { type: `pack`, slug, cans, qty: 1 };
    if (window.EveriqCart) window.EveriqCart.add(line);
    else document.dispatchEvent(new CustomEvent(`everiq:cart-add`, { detail: line }));
  });
  update();
});
document.querySelectorAll(`[data-magnifier]`).forEach(e=>{let t=e.querySelector(`.lens`),n=t.querySelector(`.lens__layer`),r=Number(e.dataset.zoom)||2.5,i=!1,a=()=>{i||(i=!0,n.querySelector(`.lens__label`).src=n.dataset.srcLabel,n.querySelector(`.lens__can`).src=n.dataset.srcCan)},o=(i,a)=>{let o=e.getBoundingClientRect(),s=i-o.left,c=a-o.top,l=t.offsetWidth/2;t.style.left=`${s}px`,t.style.top=`${c}px`,n.style.width=`${o.width*r}px`,n.style.height=`${o.height*r}px`,n.style.transform=`translate(${l-s*r}px, ${l-c*r}px)`},s=e=>{a(),t.hidden=!1,o(e.clientX,e.clientY)};e.addEventListener(`pointerenter`,e=>{e.pointerType!==`touch`&&s(e)}),e.addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&!t.hidden&&o(e.clientX,e.clientY)}),e.addEventListener(`pointerleave`,e=>{e.pointerType!==`touch`&&(t.hidden=!0)}),e.addEventListener(`click`,e=>{(e.pointerType===`touch`||matchMedia(`(hover: none)`).matches)&&s(e)}),document.addEventListener(`pointerdown`,n=>{n.pointerType===`touch`&&!e.contains(n.target)&&(t.hidden=!0)})});
