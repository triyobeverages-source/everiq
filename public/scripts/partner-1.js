(function(){const email = "business@triyobeverages.com";
const wa = "https://wa.me/917517315517";
const waDisplay = "+91 75173 15517";

  const form = document.querySelector('[data-partner]');
  const done = document.querySelector('[data-done]');
  const s3 = form.querySelector('[data-s3]');
  const btn = form.querySelector('[data-send]');
  const status = form.querySelector('[data-status]');
  const summary = form.querySelector('[data-error-summary]');
  const startedAt = Date.now();

  // Section 03 follows the chosen partnership type.
  const showCategory = (id) => {
    s3.hidden = !id;
    form.querySelectorAll('[data-cat]').forEach((box) => {
      const on = box.dataset.cat === id;
      box.hidden = !on;
      box.querySelectorAll('input, textarea, select').forEach((el) => (el.disabled = !on));
    });
  };
  form.addEventListener('change', (e) => {
    if (e.target.name === 'category') {
      showCategory(e.target.value);
      setMsg('category', '');
      if (!form.querySelector('.msg:not([hidden])')) summary.hidden = true;
    }
  });
  showCategory(form.querySelector('[name=category]:checked')?.value);

  const MESSAGES = {
    category: 'Please choose how you would like to partner with Everiq.',
    fullName: 'Please enter your full name.',
    business: 'Please enter your business or organisation name.',
    email: 'Please enter your work email address.',
    emailBad: 'Please enter a valid email address, like name@company.com.',
    phone: 'Please enter your contact number.',
    phoneBad: 'Please enter a valid contact number.',
    city: 'Please enter your city.',
    state: 'Please select your state.',
  };
  const setMsg = (key, text) => {
    const el = form.querySelector(`[data-msg="${key}"]`);
    if (!el) return;
    el.textContent = text;
    el.hidden = !text;
    const input = form.querySelector(`[data-field="${key}"] input:not([type=radio]), [data-field="${key}"] select[required]`);
    if (input) {
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (text) input.setAttribute('aria-describedby', el.id || (el.id = `m-${key}`));
    }
  };

  const validate = () => {
    const v = (n) => (form.elements[n]?.value || '').trim();
    const errs = {};
    if (!form.querySelector('[name=category]:checked')) errs.category = MESSAGES.category;
    ['fullName', 'business', 'city', 'state'].forEach((k) => !v(k) && (errs[k] = MESSAGES[k]));
    if (!v('email')) errs.email = MESSAGES.email;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) errs.email = MESSAGES.emailBad;
    const digits = v('phone').replace(/\D/g, '');
    if (!v('phone')) errs.phone = MESSAGES.phone;
    else if (digits.length < 6 || digits.length > 15) errs.phone = MESSAGES.phoneBad;
    return errs;
  };

  const showErrors = (errs) => {
    ['category', 'fullName', 'business', 'email', 'phone', 'city', 'state'].forEach((k) => setMsg(k, errs[k] || ''));
    const keys = Object.keys(errs);
    summary.hidden = !keys.length;
    if (!keys.length) return;
    summary.textContent = keys.length === 1 ? 'Please check the highlighted field.' : `Please check the ${keys.length} highlighted fields.`;
    const first = form.querySelector(`[data-field="${keys[0]}"] input, [data-field="${keys[0]}"] select`);
    first?.focus();
  };

  // Live re-check once a field has been flagged.
  form.addEventListener('input', (e) => {
    const box = e.target.closest('[data-field]');
    if (box && box.querySelector('.msg:not([hidden])')) {
      const k = box.dataset.field;
      setMsg(k, validate()[k] || '');
      if (!form.querySelector('.msg:not([hidden])')) summary.hidden = true;
    }
  });

  const collect = () => {
    const fd = new FormData(form);
    const category = fd.get('category');
    const answers = {};
    for (const [name, value] of fd.entries()) {
      if (!name.startsWith(`${category}.`)) continue;
      const q = name.slice(category.length + 1);
      const isMulti = form.querySelector(`[name="${CSS.escape(name)}"]`).type === 'checkbox';
      if (isMulti) (answers[q] ||= []).push(value);
      else answers[q] = value;
    }
    const g = (n) => (fd.get(n) || '').toString();
    return {
      category,
      about: {
        fullName: g('fullName'),
        business: g('business'),
        email: g('email'),
        dial: g('dial'),
        phone: g('phone'),
        city: g('city'),
        state: g('state'),
        web: g('web'),
      },
      answers,
      notes: g('notes'),
      website: g('website'),
      startedAt,
    };
  };

  let sending = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return; // no duplicate submissions
    const errs = validate();
    showErrors(errs);
    if (Object.keys(errs).length) return;

    sending = true;
    btn.disabled = true;
    form.setAttribute('aria-busy', 'true');
    btn.dataset.label = btn.textContent;
    btn.textContent = 'Sending…';
    status.textContent = '';

    try {
      const res = await fetch('/api/enquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(collect()),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) {
        form.hidden = true;
        done.hidden = false;
        done.focus();
        done.scrollIntoView({ block: 'center' });
        return;
      }
      if (res.status === 422 && out.fields) {
        const map = {};
        for (const [k, why] of Object.entries(out.fields)) {
          map[k] = why === 'email' ? MESSAGES.emailBad : why === 'phone' ? MESSAGES.phoneBad : MESSAGES[k] || 'Please check this field.';
        }
        showErrors(map);
        throw new Error('invalid');
      }
      throw new Error(res.status === 429 ? 'rate' : 'send');
    } catch (err) {
      if (err.message !== 'invalid') {
        status.innerHTML = '';
        status.append(
          err.message === 'rate'
            ? 'You have sent a few enquiries already. Please wait a few minutes and try again, or '
            : "Sorry, your enquiry couldn't be sent just now. Please try again, or ",
        );
        const mail = Object.assign(document.createElement('a'), { href: `mailto:${email}`, textContent: `email ${email}` });
        const chat = Object.assign(document.createElement('a'), { href: wa, target: '_blank', rel: 'noopener', textContent: `message us on WhatsApp (${waDisplay})` });
        status.append(mail, ' or ', chat, '.');
      }
    } finally {
      sending = false;
      btn.disabled = false;
      form.removeAttribute('aria-busy');
      btn.textContent = btn.dataset.label;
    }
  });
})();
