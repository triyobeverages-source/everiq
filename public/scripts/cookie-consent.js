(function(){
  // Google Analytics 4 measurement ID (client, 25 Dec 2026). GA loads only after the
  // visitor accepts analytics cookies; until then nothing is sent to Google.
  const id = "G-W8DSG2Q2GY";

  (function () {
    var KEY = 'everiq-cookie-consent';
    var VERSION = 1;
    var root = document.querySelector('[data-cc]');
    if (!root) return;

    var read = function () {
      try {
        var v = JSON.parse(localStorage.getItem(KEY) || 'null');
        return v && v.v === VERSION ? v : null;
      } catch (e) {
        return null;
      }
    };
    var write = function (analytics) {
      var v = { v: VERSION, analytics: !!analytics, at: new Date().toISOString() };
      try {
        localStorage.setItem(KEY, JSON.stringify(v));
      } catch (e) {}
      return v;
    };

    // Google Analytics, only with consent and only once an ID is set.
    var gaLoaded = false;
    var applyConsent = function (choice) {
      if (!id) return;
      window.dataLayer = window.dataLayer || [];
      window.gtag =
        window.gtag ||
        function () {
          window.dataLayer.push(arguments);
        };
      var state = choice && choice.analytics ? 'granted' : 'denied';
      if (!gaLoaded) {
        window.gtag('consent', 'default', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
      window.gtag('consent', 'update', { analytics_storage: state });
      if (state === 'granted' && !gaLoaded) {
        gaLoaded = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
        document.head.appendChild(s);
        window.gtag('js', new Date());
        window.gtag('config', id);
      }
    };

    var prefs = root.querySelector('[data-cc-prefs]');
    var mainRow = root.querySelector('[data-cc-main]');
    var saveRow = root.querySelector('[data-cc-save-row]');
    var choose = root.querySelector('[data-cc-choose]');
    var box = root.querySelector('[data-cc-analytics]');
    var opener = null;

    var showPrefs = function (on) {
      prefs.hidden = !on;
      saveRow.hidden = !on;
      mainRow.hidden = on;
      choose.setAttribute('aria-expanded', String(on));
    };
    var open = function (withPrefs) {
      var current = read();
      box.checked = !!(current && current.analytics);
      showPrefs(!!withPrefs);
      root.hidden = false;
      document.documentElement.classList.add('cookie-open');
      if (withPrefs) box.focus();
    };
    var close = function () {
      root.hidden = true;
      document.documentElement.classList.remove('cookie-open');
      if (opener) {
        opener.focus();
        opener = null;
      }
    };
    var decide = function (analytics) {
      applyConsent(write(analytics));
      close();
    };

    root.querySelectorAll('[data-cc-accept]').forEach(function (b) {
      b.addEventListener('click', function () {
        decide(true);
      });
    });
    root.querySelector('[data-cc-reject]').addEventListener('click', function () {
      decide(false);
    });
    root.querySelector('[data-cc-save]').addEventListener('click', function () {
      decide(box.checked);
    });
    choose.addEventListener('click', function () {
      showPrefs(true);
      box.focus();
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && read()) close();
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-prefs]');
      if (!t) return;
      e.preventDefault();
      opener = t;
      open(true);
    });

    var saved = read();
    if (saved) applyConsent(saved);
    else open(false);
  })();
})();
