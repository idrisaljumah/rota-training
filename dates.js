// Every date is shown and typed as dd/mm/yyyy, whatever language the browser is set to.
// Browsers draw <input type="date"> in their own order (often mm/dd/yyyy), so each one keeps its value
// (yyyy-mm-dd) and calendar, reduced to a calendar button, next to a typed dd/mm/yyyy field.
(function () {
  const dmy = (v) => String(v ?? '').slice(0, 10).replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1');
  // yyyy-mm-dd for a complete, real date; otherwise ''.
  function toIso(text) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
    if (!m) return '';
    const d = new Date(Date.UTC(+m[3], m[2] - 1, +m[1]));
    return +m[3] >= 1900 && d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[1] ? `${m[3]}-${m[2]}-${m[1]}` : '';
  }
  // 1/2/2027, 01022027, 01-02-2027 and 2027-02-01 all become 01/02/2027.
  function tidy(text) {
    const s = text.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return dmy(s);
    const digits = s.replace(/[^\d]+/g, '/rota-training/').replace(/(^|\/)(\d)(?=\/)/g, '$10$2').replace(/\D/g, '').slice(0, 8);
    return digits.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2}\/\d{2})(\d)/, '$1/$2') + (/\D$/.test(s) && /^(\d{2}|\d{4})$/.test(digits) ? '/rota-training/' : '');
  }

  const style = document.createElement('style');
  style.textContent = `
    .dmy{display:inline-flex;align-items:stretch;max-width:100%;vertical-align:middle;direction:ltr}
    :where(.dmy>input){border:1px solid #cfd8dc;border-radius:4px;padding:3px 6px;font:inherit;font-size:12px}
    .dmy>input{margin-block:0}
    .dmy>input.dmy-text[type=text]{flex:1 1 auto;width:auto;min-width:6.6em;direction:ltr;text-align:start;text-transform:none;margin-inline-end:0}
    .dmy>input[type=date]{position:relative;flex:0 0 2.3em;width:2.3em;min-width:2.3em;padding:0;margin:0;color:transparent;cursor:pointer;overflow:hidden;
      background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23607d8b' stroke-width='2'%3E%3Crect x='3' y='5' width='18' height='16' rx='2'/%3E%3Cpath d='M3 10h18M8 2v5M16 2v5'/%3E%3C/svg%3E") center/1.2em no-repeat}
    .dmy>input[type=date]::-webkit-datetime-edit{visibility:hidden}
    .dmy>input[type=date]::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;opacity:0;cursor:pointer}
    .field>.dmy,.p2-field>.dmy,.staff-table .dmy{display:flex;width:100%}
    @media print{.dmy>input[type=date]{display:none}}`;
  document.head.append(style);

  const native = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function enhance(input) {
    if (input.dmyText) return;
    const text = document.createElement('input');
    input.dmyText = text;
    text.type = 'text';
    text.className = `${input.className} dmy-text`.trim();
    text.inputMode = 'numeric';
    text.autocomplete = 'off';
    text.placeholder = 'dd/mm/yyyy';
    text.maxLength = 10;
    text.size = 10;
    const name = input.getAttribute('aria-label') || input.title;
    if (name) text.setAttribute('aria-label', name);
    const copy = () => { text.value = dmy(native.get.call(input)); text.disabled = input.disabled; text.readOnly = input.readOnly; };
    // Code that sets input.value must also change what is shown.
    Object.defineProperty(input, 'value', {
      configurable: true,
      get() { return native.get.call(this); },
      set(v) { native.set.call(this, v); copy(); },
    });
    const send = (iso) => {
      if (iso === native.get.call(input)) return;
      native.set.call(input, iso);
      for (const type of ['input', 'change']) input.dispatchEvent(new Event(type, { bubbles: true }));
    };
    text.addEventListener('input', (e) => {
      e.stopPropagation(); // the page listens to the date input, not to half-typed text
      if (!/^delete/.test(e.inputType || '')) text.value = tidy(text.value);
      const iso = toIso(text.value);
      if (iso || !text.value) send(iso);
    });
    text.addEventListener('change', (e) => e.stopPropagation());
    text.addEventListener('blur', copy); // an incomplete or impossible date goes back to the last real one
    input.addEventListener('input', () => { if (document.activeElement !== text) copy(); });
    input.addEventListener('change', () => { if (document.activeElement !== text) copy(); });
    new MutationObserver(copy).observe(input, { attributeFilter: ['disabled', 'readonly', 'value'] });
    const box = document.createElement('span');
    box.className = 'dmy';
    input.before(box);
    box.append(text, input);
    copy();
  }
  const scan = (root) => {
    if (root.matches?.('input[type=date]')) enhance(root);
    root.querySelectorAll?.('input[type=date]').forEach(enhance);
  };
  scan(document);
  new MutationObserver((list) => { for (const m of list) m.addedNodes.forEach(scan); }).observe(document.documentElement, { childList: true, subtree: true });

  window.dmy = dmy;
})();
