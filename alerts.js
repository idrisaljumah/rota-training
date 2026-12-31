// Always-visible indicator of what waits for the Ward In-Charge, shared by the dashboard and the rota page.
window.P2Alerts = (function () {
  const POLL_MS = 15000;
  let opts = {};
  let timer = null;
  let data = { requests: [], notices: [] };
  let openId = null; // the request whose actions are showing
  let lastJson = '';
  let btn, back;

  const ar = () => document.documentElement.lang === 'ar';
  const tx = (en, arText) => (ar() ? arText : en);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const day = (s) => dmy(s);

  function build() {
    const style = document.createElement('style');
    style.textContent = `
      #p2AlertBtn{position:fixed;inset-inline-end:16px;bottom:20px;z-index:10040;background:#b71c1c;color:#fff;border:2px solid #fff;border-radius:999px;padding:11px 18px;font:700 14px system-ui,'Segoe UI',Tahoma,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}
      #p2AlertBtn:focus-visible{outline:3px solid #ffb300;outline-offset:2px}
      #p2AlertBack{position:fixed;inset:0;z-index:10060;background:rgba(10,25,47,.56);display:flex;align-items:center;justify-content:center;padding:14px}
      #p2AlertBack[hidden],#p2AlertBtn[hidden]{display:none}
      #p2AlertBox{background:#fff;color:#132238;border-radius:12px;width:100%;max-width:620px;max-height:86vh;overflow:auto;padding:16px;font:14px/1.5 system-ui,'Segoe UI',Tahoma,sans-serif}
      #p2AlertBox h3{margin:0;font-size:17px}
      .p2a-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}
      .p2a-item{border:1px solid #cbd5e1;border-radius:8px;margin-bottom:8px;overflow:hidden}
      .p2a-open{display:block;width:100%;text-align:start;background:none;border:0;color:inherit;font:inherit;padding:10px 12px;cursor:pointer}
      .p2a-open:hover{background:rgba(21,101,192,.08)}
      .p2a-meta{font-size:12.5px;opacity:.8}
      .p2a-act{padding:0 12px 12px}
      .p2a-act input[type=text]{width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;margin:4px 0 8px;font:inherit;background:transparent;color:inherit;text-transform:none;text-align:start}
      .p2a-act label{display:block;margin:4px 0 8px}
      .p2a-btn{border:0;border-radius:6px;padding:9px 14px;font:700 13.5px inherit;cursor:pointer;color:#fff;background:#1565c0;margin-inline-end:6px}
      .p2a-btn.ok{background:#2e7d32}.p2a-btn.no{background:#b71c1c}.p2a-btn:disabled{opacity:.45;cursor:default}
      .p2a-msg{color:#b71c1c;font-weight:700}
      html[data-theme="dark"] #p2AlertBox{background:#131c2e;color:#e2e8f0}
      html[data-theme="dark"] .p2a-msg{color:#fca5a5}
      @media (max-width:760px){#p2AlertBtn{bottom:84px}}
      @media print{#p2AlertBtn,#p2AlertBack{display:none!important}}`;
    document.head.append(style);
    btn = document.createElement('button');
    btn.id = 'p2AlertBtn';
    btn.type = 'button';
    btn.hidden = true;
    btn.onclick = () => { back.hidden = false; render(); back.querySelector('.p2a-btn,.p2a-open')?.focus(); };
    back = document.createElement('div');
    back.id = 'p2AlertBack';
    back.hidden = true;
    back.innerHTML = '<div id="p2AlertBox" role="dialog" aria-modal="true" aria-labelledby="p2AlertTitle"></div>';
    back.addEventListener('click', (e) => { if (e.target === back) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !back.hidden) close(); });
    document.body.append(btn, back);
    new MutationObserver(() => { if (timer) refresh(); }).observe(document.documentElement, { attributeFilter: ['lang'] });
  }
  function close() { back.hidden = true; openId = null; btn.focus(); }

  const typeName = (r) => ({
    AL_SUGGESTION: tx('Annual leave (AL)', 'إجازة سنوية (AL)'),
    EDD_NOTICE: tx('Maternity: expected delivery date', 'أمومة: تاريخ الولادة المتوقع'),
    ONCALL_HOURS: tx('On-call hours (1.5×)', 'ساعات استدعاء (1.5×)'),
    PASSWORD: tx('Forgotten password', 'نسيان كلمة المرور'),
  }[r.type] || r.type);
  const details = (r) => {
    if (r.type === 'AL_SUGGESTION') return `${tx('From', 'من')} ${day(r.start)} ${tx('· back at work', '· العودة للعمل')} ${day(r.returnDate)}`;
    if (r.type === 'EDD_NOTICE') return day(r.edd);
    if (r.type === 'ONCALL_HOURS') return `${day(r.dutyDate)} · ${r.code} · ${r.hours}h`;
    return tx('Cannot sign in', 'لا يستطيع الدخول');
  };
  const list = (a) => a.map((e) => `${day(e.date)} ${e.code}${e.po ? ` (PO ${e.po > 0 ? '+' : ''}${e.po})` : ''}`).join(' · ');

  function noticeText(n) {
    const p = n.payload;
    const side = (x) => `${ar() ? x.ar : x.en} (${dmy(x.start)} → ${dmy(x.end)})`;
    const what = n.kind === 'covering_create' ? tx('New covering', 'تغطية جديدة') : n.kind === 'covering_cancel' ? tx('Covering cancelled', 'أُلغيت التغطية') : tx('Covering changed', 'تغيّرت التغطية');
    return `<b>${what}: ${esc(p.name)} (${esc(p.staffNo)})</b>
      <div>${tx('Home', 'المؤسسة الأصلية')}: ${esc(ar() ? p.homeAr : p.homeEn)}</div>
      ${p.old ? `<div>${tx('Before', 'قبل')}: ${esc(side(p.old))}</div>` : ''}
      ${p.new ? `<div>${tx('Now', 'الآن')}: ${esc(side(p.new))}</div>` : ''}
      ${p.removed?.length ? `<div>${tx('Removed future shifts', 'مناوبات قادمة أُزيلت')}: <bdi dir="ltr">${esc(list(p.removed))}</bdi></div>` : ''}
      ${p.kept?.length ? `<div>${tx('Recorded shifts kept', 'مناوبات مسجلة أُبقيت')}: <bdi dir="ltr">${esc(list(p.kept))}</bdi></div>` : ''}
      <div class="p2a-meta">${tx('By', 'بواسطة')} ${esc(p.by)} · ${new Date(n.at).toLocaleString(ar() ? 'ar-OM' : 'en-GB')}</div>`;
  }

  function actions(r) {
    if (r.type === 'PASSWORD') {
      return `<label><input type="checkbox" data-sure /> ${tx('I checked with this nurse, in person or by phone, that the request is genuine.', 'تأكدت من الموظف نفسه، حضورياً أو هاتفياً، أن الطلب منه.')}</label>
        <button type="button" class="p2a-btn ok" data-do="reset" disabled>${tx('Reset to Staff Number', 'إعادة التعيين إلى الرقم الوظيفي')}</button>
        <button type="button" class="p2a-btn no" data-do="dismiss">${tx('Reject', 'رفض')}</button>`;
    }
    return `<label>${tx('Comment (required to return it)', 'ملاحظة (مطلوبة عند الإرجاع)')}<input type="text" data-comment /></label>
      <button type="button" class="p2a-btn ok" data-do="approved">${tx('Approve', 'موافقة')}</button>
      <button type="button" class="p2a-btn no" data-do="denied_resubmit">${tx('Return to nurse', 'إرجاع للموظف')}</button>`;
  }

  function render(message = '') {
    const n = data.requests.length, k = data.notices.length;
    btn.hidden = !n && !k;
    btn.textContent = `🔔 ${[n && tx(`${n} pending request${n === 1 ? '' : 's'}`, `طلبات معلقة: ${n}`), k && tx(`${k} notice${k === 1 ? '' : 's'}`, `إشعارات: ${k}`)].filter(Boolean).join(' · ')}`;
    if (back.hidden) return;
    back.firstChild.innerHTML = `
      <div class="p2a-head"><h3 id="p2AlertTitle">${tx('Waiting for you', 'بانتظارك')} (${n + k})</h3><button type="button" class="p2a-btn" data-close aria-label="${tx('Close', 'إغلاق')}">✕</button></div>
      <div role="status">${message ? `<p>${esc(message)}</p>` : ''}</div>
      ${!n && !k ? `<p>${tx('Nothing is pending.', 'لا يوجد شيء معلق.')}</p>` : ''}
      ${data.requests.map((r) => `<div class="p2a-item" data-id="${esc(r.id)}">
        <button type="button" class="p2a-open" aria-expanded="${openId === r.id}">
          <b>${esc(r.name)}</b> · <bdi dir="ltr">${esc(r.staffNo || '-')}</bdi><br>${esc(typeName(r))} — ${esc(details(r))}
          ${r.note ? `<br>“${esc(r.note)}”` : ''}
          <div class="p2a-meta">${tx('Submitted', 'تاريخ الطلب')} ${new Date(r.at).toLocaleString(ar() ? 'ar-OM' : 'en-GB')}</div>
        </button>
        ${openId === r.id ? `<div class="p2a-act">${actions(r)}<div class="p2a-msg" role="alert"></div></div>` : ''}</div>`).join('')}
      ${data.notices.map((x) => `<div class="p2a-item" data-notice="${esc(x.id)}"><div style="padding:10px 12px">${noticeText(x)}
        <button type="button" class="p2a-btn" data-seen style="margin-top:8px">${tx('Seen', 'تم الاطلاع')}</button></div></div>`).join('')}`;
    bind();
  }

  async function post(url, body) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
    return j;
  }

  function bind() {
    const box = back.firstChild;
    box.querySelector('[data-close]').onclick = close;
    box.querySelectorAll('.p2a-item[data-id]').forEach((el) => {
      const r = data.requests.find((x) => x.id === el.dataset.id);
      el.querySelector('.p2a-open').onclick = () => { openId = openId === r.id ? null : r.id; render(); };
      const sure = el.querySelector('[data-sure]');
      if (sure) sure.onchange = () => { el.querySelector('[data-do="reset"]').disabled = !sure.checked; };
      el.querySelectorAll('[data-do]').forEach((b) => {
        b.onclick = async () => {
          const msg = el.querySelector('.p2a-msg');
          const act = b.dataset.do;
          const comment = el.querySelector('[data-comment]')?.value.trim() || '';
          if (act === 'denied_resubmit' && !comment) { msg.textContent = tx('Write what the nurse should change.', 'اكتب ما يجب على الموظف تعديله.'); return; }
          b.disabled = true;
          try {
            if (opts.before && !(await opts.before())) throw new Error(tx('Your rota changes are not saved yet. Try again in a moment.', 'لم تُحفظ تعديلات الجدول بعد. حاول بعد لحظات.'));
            let done = tx('Done.', 'تم.');
            if (r.type === 'PASSWORD') {
              const out = await post(`/api/password-resets/${r.id}/resolve`, { action: act });
              if (act === 'reset') done = tx(
                `${r.name} can now sign in with Staff Number ${out.resetInfo.loginId} as username and password until ${new Date(out.resetInfo.expiresAt).toLocaleString('en-GB')}, then must choose a new password.`,
                `يمكن لـ ${r.name} الدخول الآن بالرقم الوظيفي ${out.resetInfo.loginId} اسماً وكلمة مرور حتى ${new Date(out.resetInfo.expiresAt).toLocaleString('ar-OM')}، ثم يجب اختيار كلمة مرور جديدة.`);
            } else await post(`/api/staff-requests/${r.id}/review`, { decision: act, comment });
            openId = null;
            await refresh(done);
            opts.after?.();
          } catch (err) {
            b.disabled = false;
            msg.textContent = err.message;
          }
        };
      });
    });
    box.querySelectorAll('[data-notice] [data-seen]').forEach((b) => {
      b.onclick = async () => { await post(`/api/alerts/notices/${b.closest('[data-notice]').dataset.notice}/read`).catch(() => {}); refresh(); };
    });
  }

  async function refresh(message = '') {
    try {
      const r = await fetch('/api/alerts');
      if (r.status === 401 || r.status === 403) return stop();
      if (!r.ok) return;
      data = await r.json();
    } catch { return; } // offline: keep the last known list
    const json = JSON.stringify(data) + document.documentElement.lang;
    // Do not redraw over a comment being typed unless something changed.
    if (json === lastJson && !message) return;
    const changed = lastJson && json !== lastJson;
    const typed = back.querySelector('[data-comment]')?.value;
    lastJson = json;
    render(message);
    const box = back.querySelector('[data-comment]');
    if (typed && box) box.value = typed;
    if (changed) opts.changed?.();
  }

  function start(o = {}) {
    opts = o;
    if (!btn) build();
    if (timer) return;
    timer = setInterval(() => { if (!document.hidden) refresh(); }, POLL_MS);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && timer) refresh(); });
    refresh();
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    lastJson = '';
    data = { requests: [], notices: [] };
    if (btn) { btn.hidden = true; back.hidden = true; }
  }
  return { start, stop, refresh };
})();
