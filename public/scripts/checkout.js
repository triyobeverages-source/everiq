/**
 * Checkout page: shows the cart, checks the delivery details, then
 *   1. POST /api/checkout/order/   the server prices the cart and creates a Razorpay order
 *   2. opens Razorpay's payment window for that order
 *   3. POST /api/checkout/verify/  the server confirms the payment and emails the order
 *   4. empties the cart and goes to /order-confirmed/
 */
(() => {
  const root = document.querySelector("[data-checkout]");
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const grid = $("[data-checkout-grid]");
  const empty = $("[data-checkout-empty]");
  const list = $("[data-checkout-lines]");
  const formEl = $("[data-checkout-form]");
  const pay = $("[data-checkout-pay]");
  const msg = $("[data-checkout-message]");
  const rupees = (n) => `Rs. ${n.toLocaleString("en-IN")}`;
  const SUPPORT = "business@triyobeverages.com";
  let busy = false;

  /* Load Razorpay's checkout script now, so the window opens quickly later. */
  let rzpReady = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("razorpay-script"));
    document.head.append(s);
  });
  rzpReady.catch(() => {});

  const showMessage = (text) => {
    msg.textContent = text;
    msg.hidden = !text;
  };

  /* ---------- summary ---------- */

  const render = () => {
    const cart = window.EveriqCart;
    if (!cart) return;
    const lines = cart.get();
    const isEmpty = lines.length === 0;
    empty.hidden = !isEmpty;
    grid.hidden = isEmpty;
    list.replaceChildren(
      ...lines.map((l) => {
        const li = document.createElement("li");
        li.className = "cart-line";
        const info = document.createElement("div");
        info.className = "cart-line__info";
        const t = document.createElement("p");
        t.className = "cart-line__title";
        t.textContent = `${l.qty} × ${cart.titleOf(l)}`;
        const d = document.createElement("p");
        d.className = "cart-line__detail";
        d.textContent = cart.detailOf(l);
        info.append(t, d);
        const free = cart.freeOf ? cart.freeOf(l) : 0;
        if (free) {
          const f = document.createElement("p");
          f.className = "cart-line__free";
          f.textContent = `+ ${free} FREE ${free === 1 ? "can" : "cans"}`;
          info.append(f);
        }
        const side = document.createElement("div");
        side.className = "cart-line__side";
        const p = document.createElement("p");
        p.className = "cart-line__price";
        p.textContent = rupees(cart.priceOf(l));
        side.append(p);
        li.append(info, side);
        return li;
      }),
    );
    const total = cart.subtotal();
    $("[data-checkout-subtotal]").textContent = rupees(total);
    $("[data-checkout-total]").textContent = rupees(total);
    const note = $("[data-checkout-offer]");
    note.textContent = cart.offerText ? cart.offerText() : "";
    note.hidden = !note.textContent;
    if (!busy) pay.textContent = `Pay ${rupees(total)}`;
  };

  /* ---------- details ---------- */

  const MESSAGES = {
    required: "Please fill this in.",
    email: "Please enter a valid email address.",
    phone: "Please enter a 10-digit Indian mobile number.",
    pincode: "Please enter a 6-digit PIN code.",
    state: "Please choose your state.",
  };

  const read = () => {
    const f = new FormData(formEl);
    const v = (k) => String(f.get(k) ?? "").trim();
    return {
      name: v("name"),
      email: v("email"),
      phone: v("phone").replace(/[\s()-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, ""),
      address1: v("address1"),
      address2: v("address2"),
      city: v("city"),
      state: v("state"),
      pincode: v("pincode"),
    };
  };

  const check = (c) => {
    const e = {};
    for (const k of ["name", "email", "phone", "address1", "city", "state", "pincode"]) if (!c[k]) e[k] = "required";
    if (c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) e.email = "email";
    if (c.phone && !/^[6-9]\d{9}$/.test(c.phone)) e.phone = "phone";
    if (c.pincode && !/^[1-9]\d{5}$/.test(c.pincode)) e.pincode = "pincode";
    return e;
  };

  const showErrors = (errors) => {
    let first = null;
    for (const field of formEl.querySelectorAll(".field")) {
      const input = field.querySelector("input, select");
      const out = field.querySelector(".field__error");
      const code = errors[input.name];
      out.textContent = code ? MESSAGES[code] || MESSAGES.required : "";
      if (code) {
        field.dataset.invalid = "";
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", out.id);
        first = first || input;
      } else {
        delete field.dataset.invalid;
        input.removeAttribute("aria-invalid");
      }
    }
    if (first) first.focus();
    return !first;
  };

  formEl.addEventListener("input", (e) => {
    const field = e.target.closest(".field");
    if (field && "invalid" in field.dataset) {
      delete field.dataset.invalid;
      e.target.removeAttribute("aria-invalid");
      field.querySelector(".field__error").textContent = "";
    }
  });
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    start();
  });

  /* ---------- paying ---------- */

  const post = async (url, body) => {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    let data = {};
    try {
      data = await res.json();
    } catch {}
    return { status: res.status, data };
  };

  const setBusy = (on, label) => {
    busy = on;
    pay.disabled = on;
    if (label) pay.textContent = label;
    if (!on) render();
  };

  const start = async () => {
    if (busy || !window.EveriqCart) return;
    showMessage("");
    const customer = read();
    if (!showErrors(check(customer))) return;
    const cart = window.EveriqCart.get().map(({ type, slug, cans, size, mix, qty }) =>
      type === "pack" ? { type, slug, cans, qty } : { type, size, mix, qty },
    );
    if (!cart.length) return render();

    setBusy(true, "One moment…");
    let order;
    try {
      const r = await post("/api/checkout/order/", { cart, customer });
      if (r.status === 422 && r.data.fields) {
        setBusy(false);
        showErrors(r.data.fields);
        return;
      }
      if (r.status === 422) {
        setBusy(false);
        showMessage("Something in your cart is no longer available. Please check your cart and try again.");
        return;
      }
      if (r.data.error === "payments-off") {
        setBusy(false);
        showMessage(`Online payment isn't available right now. Please try again a little later, or write to us at ${SUPPORT} to place your order.`);
        return;
      }
      if (r.status === 429) {
        setBusy(false);
        showMessage("Too many payment attempts in a short time. Please wait a few minutes and try again.");
        return;
      }
      if (!r.data.ok) throw new Error(r.data.error || "order");
      order = r.data;
      await rzpReady;
    } catch {
      setBusy(false);
      showMessage(`We couldn't start the payment just now. Please try again in a moment, or write to us at ${SUPPORT}.`);
      return;
    }

    const rzp = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: "Everiq",
      description: `Order ${order.receipt}`,
      prefill: order.prefill,
      theme: { color: "#1c1a18" },
      handler: (resp) => confirm(resp, order),
      modal: {
        ondismiss: () => {
          if (busy && pay.dataset.confirming !== "1") setBusy(false);
        },
      },
    });
    rzp.on("payment.failed", (resp) => {
      const why = resp?.error?.description;
      showMessage(`The payment didn't go through${why ? `: ${why}` : "."} You can try again.`);
    });
    setBusy(true, "Waiting for payment…");
    rzp.open();
  };

  const confirm = async (resp, order) => {
    pay.dataset.confirming = "1";
    setBusy(true, "Confirming your payment…");
    let ok = false;
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      try {
        const r = await post("/api/checkout/verify/", resp);
        ok = !!r.data.ok;
        if (!ok && r.status < 500) break;
      } catch {}
      if (!ok) await new Promise((res) => setTimeout(res, 1500));
    }
    if (ok) {
      window.EveriqCart.clear();
      location.href = `/order-confirmed/?order=${encodeURIComponent(order.receipt)}`;
      return;
    }
    pay.dataset.confirming = "";
    setBusy(false);
    showMessage(
      `We couldn't confirm your payment automatically. If money was taken, don't pay again: write to us at ${SUPPORT} with your order number ${order.receipt} and payment ID ${resp.razorpay_payment_id}, and we'll sort it out.`,
    );
  };

  // An out-of-stock item was taken out of the cart: say so here too.
  const showNotice = () => {
    const n = window.EveriqCart?.takeNotice?.();
    if (n) showMessage(n);
  };
  pay.addEventListener("click", start);
  document.addEventListener("everiq:cart-change", render);
  if (window.EveriqCart) {
    render();
    showNotice();
  } else
    document.addEventListener("everiq:cart-ready", () => {
      render();
      showNotice();
    }, { once: true });
})();
