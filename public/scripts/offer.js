/**
 * Christmas offer strip and popup (markup in src/components/OfferPopup.tsx).
 * Shown only until the offer's end time. The popup opens once per visit (sessionStorage),
 * not on checkout or the thank-you page, and can be reopened from the strip.
 */
(() => {
  const strip = document.querySelector("[data-offer-strip]");
  const pop = document.querySelector("[data-offer-pop]");
  if (!strip || !pop) return;
  const ends = Date.parse(pop.dataset.ends || "");
  if (!(Date.now() <= ends)) return; // offer over (or no date): show nothing

  strip.hidden = false;
  const card = pop.querySelector(".offer-pop__card");
  const KEY = "everiq-offer-seen";
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    pop.hidden = false;
    document.documentElement.classList.add("offer-open");
    requestAnimationFrame(() => pop.classList.add("is-open"));
    card.focus();
  };
  const close = () => {
    if (pop.hidden) return;
    pop.classList.remove("is-open");
    pop.hidden = true;
    document.documentElement.classList.remove("offer-open");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  pop.addEventListener("click", (e) => {
    if (e.target.closest("[data-offer-close]")) close();
    else if (e.target.closest("a")) {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    }
  });
  document.addEventListener("keydown", (e) => {
    if (pop.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [...card.querySelectorAll("a[href], button")];
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === card)) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    }
  });
  strip.querySelector("[data-offer-open]").addEventListener("click", open);

  let seen = false;
  try {
    seen = sessionStorage.getItem(KEY) === "1";
  } catch {}
  const quietPage = /^\/(checkout|order-confirmed)\//.test(location.pathname);
  if (!seen && !quietPage) setTimeout(open, 600);
})();
