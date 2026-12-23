/* Order-confirmed page: show the order number passed in ?order= (only if it looks like one). */
(() => {
  const ref = new URLSearchParams(location.search).get("order") || "";
  const el = document.querySelector("[data-order-ref]");
  if (el && /^EVQ-\d{6}-[A-Z0-9]{4}$/.test(ref)) {
    el.textContent = `Order number: ${ref}`;
    el.hidden = false;
  }
})();
