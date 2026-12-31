// Stands in for the server in the GitHub Pages copy of the demo. Everything is sample data, and
// changes stay in this browser tab. Loaded first on every page, after demo-data.js.
(function () {
  const D = window.__DEMO__;
  const BASE = D.base;
  const store = {
    get: (k, d) => { try { return JSON.parse(sessionStorage.getItem(`demo_${k}`)) ?? d; } catch { return d; } },
    set: (k, v) => { try { sessionStorage.setItem(`demo_${k}`, JSON.stringify(v)); } catch { /* full: keep going without it */ } },
  };

  // The sample rota is dated around the day it was built, so "today" stays on that day.
  const RealDate = Date;
  const shift = RealDate.parse(D.builtAt) - RealDate.now();
  window.Date = class extends RealDate {
    constructor(...a) { a.length ? super(...a) : super(RealDate.now() + shift); }
    static now() { return RealDate.now() + shift; }
  };

  // ?role=nurse opens the demo for that rank only; ?role=all shows every rank.
  const asked = new URLSearchParams(location.search).get('role');
  if (asked) {
    const only = D.roles[asked] ? asked : '';
    localStorage.setItem('demo_only', only);
    localStorage.setItem('tour_index', '0');
    localStorage.setItem('tour_intro', 'true');
    localStorage.setItem('tour_open', 'true');
    store.set('role', null);
    history.replaceState(null, '', `${BASE}/`);
  }
  window.__demoOnly = () => localStorage.getItem('demo_only') || '';

  const reply = (body, status = 200) =>
    new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: { 'Content-Type': typeof body === 'string' ? 'text/plain' : 'application/json' } });
  const fail = (error, status = 400) => reply({ error }, status);
  const ar = () => document.documentElement.lang === 'ar';
  const clone = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));

  function recorded(role, url) {
    const map = D.roles[role].urls;
    if (url in map) return clone(D.bodies[map[url]]);
    // A filter that was not recorded: same page, same period if possible.
    const [path, qs] = url.split('?');
    const period = new URLSearchParams(qs).get('period');
    const near = Object.keys(map).filter((k) => k.split('?')[0] === path);
    const hit = near.find((k) => period && new URLSearchParams(k.split('?')[1]).get('period') === period) || near[0];
    return hit && clone(D.bodies[map[hit]]);
  }

  function wardState(role, id) {
    const base = recorded(role, `/api/wards/${id}/state`)?.state;
    return base && { ...base, ...store.get(`ward_${id}`, {}) };
  }
  const saveWard = (id, s) => store.set(`ward_${id}`, { ...s, updatedAt: new Date().toISOString() });
  const days = (a, b) => { const out = []; for (let t = Date.parse(a); t <= Date.parse(b); t += 864e5) out.push(new Date(t).toISOString().slice(0, 10)); return out; };
  const slot = (s, d) => { const n = Math.round((Date.parse(d) - Date.parse(s.globalStartDate)) / 864e5); return [Math.floor(n / 28) + 1, n % 28]; };

  function covering(role, method, id, b) {
    const s = wardState(role, b.wardId);
    const old = (s.coverings || []).find((c) => c.id === id);
    const cell = (d) => { const [p, i] = slot(s, d); const r = s.periods[p]?.duty?.[b.staffId]; return r && { r, i }; };
    let next = null;
    if (method !== 'DELETE') {
      if (!b.start || !b.end || b.end < b.start) return fail(ar() ? 'تاريخ النهاية قبل تاريخ البداية' : 'The end date is before the start date');
      if ((s.coverings || []).some((c) => c.id !== id && c.staffId === b.staffId && c.start <= b.end && c.end >= b.start)) return fail(ar() ? 'لديها تغطية أخرى في هذه الفترة' : 'This nurse already covers elsewhere in this period', 409);
      const h = recorded(role, '/api/coverings/hosts').hosts.find((x) => x.id === b.hostInstitutionId) || {};
      next = { ...(old || s.coverings?.[0] || {}), id: id || `demo-${Date.now()}`, staffId: b.staffId, start: b.start, end: b.end, hostInstitutionId: h.id, hostWardId: b.hostWardId, hostEn: h.nameEn || h.en, hostAr: h.nameAr || h.ar, duties: {} };
    }
    const inNext = (d) => next && d >= next.start && d <= next.end;
    const sameHost = old && next && old.hostInstitutionId === next.hostInstitutionId;
    if (sameHost) next.duties = Object.fromEntries(Object.entries(old.duties || {}).filter(([d]) => inNext(d)));
    const warning = {
      replaced: next ? days(next.start, next.end).filter((d) => !old || d < old.start || d > old.end).map((d) => { const c = cell(d); return { date: d, code: c?.r.duties[c.i] || '' }; }).filter((x) => x.code && !['O', 'COV'].includes(x.code)) : [],
      removed: Object.entries(old?.duties || {}).filter(([d]) => !next?.duties[d]).map(([date, code]) => ({ date, code })),
      kept: [],
    };
    if (!b.confirm && (warning.replaced.length || warning.removed.length)) return reply({ code: 'CONFIRM', confirm: 'yes', warning, error: 'Confirm' }, 409);
    if (old) for (const d of days(old.start, old.end)) { const c = cell(d); if (c) c.r.duties[c.i] = ''; }
    if (next) for (const d of days(next.start, next.end)) { const c = cell(d); if (c) c.r.duties[c.i] = 'COV'; }
    s.coverings = [...(s.coverings || []).filter((c) => c.id !== id), ...(next ? [next] : [])];
    saveWard(b.wardId, s);
    return reply({ ok: true, id: next?.id });
  }

  // Requests sent or answered during practice, seen by both the nurse and the In-Charge.
  const sent = () => store.get('sent', []);
  const answers = () => store.get('answers', {});
  const answer = (id, status, comment) => store.set('answers', { ...answers(), [id]: { status, comment } });
  const row = (r) => { const a = answers()[r.id]; return a ? { ...r, status: a.status, reviewer_comment: a.comment, review_comment: a.comment } : r; };

  function handle(method, url, b) {
    const role = store.get('role', null);
    const path = url.split('?')[0];
    const m = (re) => re.exec(path);
    let x;
    if (path === '/training/api/login') {
      if (!D.roles[b.role] || (window.__demoOnly() && b.role !== window.__demoOnly())) return fail('Unknown role');
      store.set('role', b.role); store.set('first', false);
      return reply({ ok: true, tier: D.roles[b.role].tier, wardId: D.wardId });
    }
    if (path === '/training/api/first-signin') return reply({ ok: true, staffNo: D.nurseNo });
    if (path === '/api/auth/login') {
      if (String(b.identifier || '').trim() !== D.nurseNo) return fail(ar() ? `للتدريب استخدمي الرقم ${D.nurseNo}` : `For practice, use Staff Number ${D.nurseNo}`, 401);
      store.set('role', 'nurse'); store.set('first', b.password === D.nurseNo);
      return handle('GET', '/api/auth/me');
    }
    if (path === '/api/auth/logout') { store.set('role', null); return reply({ ok: true }); }
    if (path === '/api/auth/change-password') { store.set('first', false); return handle('GET', '/api/auth/me'); }
    if (path === '/api/auth/forgot-password') return reply({ ok: true, id: 'demo', message: ar() ? 'أُرسل الطلب إلى مسؤول الجناح (تدريب).' : 'Request sent to your In-Charge (practice).' });
    if (path.startsWith('/api/auth/webauthn') && method !== 'GET') return fail(ar() ? 'البصمة غير متاحة في التدريب' : 'Biometrics are not available in the practice demo');
    if (path.startsWith('/api/catalog/') && method === 'GET') return reply(recorded(role || 'nurse', url) || { wards: [] });
    if (!role) return fail('Not signed in', 401);

    if (path === '/api/auth/me') { const me = recorded(role, path); if (store.get('first', false)) me.user.must_change_password = true; return reply(me); }
    if ((x = m(/^\/api\/wards\/([^/]+)\/state$/))) {
      if (method === 'PUT') { saveWard(x[1], b.state); return reply({ ok: true, state: wardState(role, x[1]) }); }
      const s = wardState(role, x[1]);
      return s ? reply({ state: s }) : fail('Forbidden', 403);
    }
    if ((x = m(/^\/api\/coverings\/ward\/([^/]+)$/))) { const s = wardState(role, x[1]); return reply({ version: s.updatedAt, coverings: s.coverings, hosted: s.hosted }); }
    if ((x = m(/^\/api\/coverings\/([^/]+)\/duty$/))) {
      const s = wardState(role, D.wardId); const h = (s.hosted || []).find((c) => c.id === x[1]);
      if (h) { if (b.code) h.duties[b.date] = b.code; else delete h.duties[b.date]; saveWard(D.wardId, s); }
      return reply({ ok: true });
    }
    if (method !== 'GET' && (x = m(/^\/api\/coverings(?:\/([^/]+))?$/))) return covering(role, method, x[1], b);
    if (m(/provision-accounts$/)) return reply({ ok: true, created: [], linked: [], skipped: [] });

    if (path === '/api/staff-requests') {
      if (method === 'POST') {
        if (b.requestType === 'AL_SUGGESTION' && !(b.startDate && b.returnDate > b.startDate)) return fail(ar() ? 'اختاري تاريخ البداية ثم تاريخ عودة بعده' : 'Choose a start date and a later return date');
        const me = recorded(role, '/api/auth/me').user, h = Number(b.actualHours) || 0, at = new Date().toISOString();
        const r = { ...(recorded('nurse', path).requests[0] || {}), id: `demo-${Date.now()}`, submitted_by_user_id: me.id, staff_name: me.full_name, staff_no: me.staff_no, request_type: b.requestType, start_date: b.startDate, return_date: b.returnDate, edd_date: b.eddDate, duty_date: b.dutyDate, oncall_code: b.oncallCode, actual_hours: h, credited_hours: h * 1.5, note: b.note, status: 'pending', created_at: at, updated_at: at };
        store.set('sent', [r, ...sent()]);
        return reply({ ok: true, request: r }, 201);
      }
      const j = recorded(role, path);
      return reply({ ...j, requests: [...sent(), ...(j.requests || [])].map(row) });
    }
    if ((x = m(/^\/api\/staff-requests\/([^/]+)\/review$/))) { answer(x[1], b.decision, b.comment); return reply({ ok: true }); }
    if ((x = m(/^\/api\/password-resets\/([^/]+)\/resolve$/)) || (x = m(/^\/api\/password-resets\/direct\/([^/]+)$/)) || (x = m(/\/staff\/([^/]+)\/activate$/))) {
      answer(x[1], b.action === 'dismiss' ? 'dismissed' : 'resolved');
      const info = { usesStaffNo: true, fullName: '[SAMPLE] Nurse', loginId: '90007', staffNo: '90007', expiresAt: new Date(Date.now() + 864e5).toISOString() };
      return reply({ ok: true, ...info, resetInfo: info });
    }
    if ((x = m(/^\/api\/alerts\/notices\/([^/]+)\/read$/))) { answer(x[1], 'read'); return reply({ ok: true }); }
    if (method === 'GET') {
      const j = recorded(role, url);
      if (j === undefined) return fail('Not in the practice demo', 404);
      if (path === '/api/alerts') {
        const mine = sent().map((r) => ({ id: r.id, type: r.request_type, name: r.staff_name, staffNo: r.staff_no, start: r.start_date, returnDate: r.return_date, edd: r.edd_date, dutyDate: r.duty_date, code: r.oncall_code, hours: r.actual_hours, note: r.note, at: r.updated_at }));
        j.requests = role === 'incharge' ? [...mine, ...j.requests].filter((r) => !answers()[r.id]) : [];
        j.notices = j.notices.filter((n) => !answers()[n.id]);
      }
      if (path === '/api/password-resets') for (const k in j) if (Array.isArray(j[k])) j[k] = j[k].filter((r) => !answers()[r.id]);
      return reply(j);
    }
    note();
    return reply({ ok: true });
  }

  let box;
  function note() {
    if (!box) {
      box = document.createElement('div');
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;inset-inline:12px;top:70px;margin:auto;max-width:420px;z-index:2147483640;background:#1f2937;color:#fff;border-radius:10px;padding:10px 14px;font:600 14px system-ui;text-align:center';
      document.documentElement.append(box);
    }
    box.textContent = ar() ? 'تدريب فقط: هذا الإجراء لا يُحفظ هنا.' : 'Practice only: this action is not saved here.';
    box.hidden = false;
    clearTimeout(note.t);
    note.t = setTimeout(() => { box.hidden = true; }, 3500);
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, opts = {}) => {
    const u = new URL(typeof input === 'string' ? input : input.url, location.href);
    if (u.origin !== location.origin || !/^\/(training\/)?api\//.test(u.pathname)) return realFetch(input, opts);
    let body = {};
    try { body = JSON.parse(opts.body || '{}'); } catch { /* not JSON */ }
    const qs = u.search === '?' ? '' : u.search;
    return handle((opts.method || 'GET').toUpperCase(), u.pathname + qs, body);
  };
  // Downloads need the real server.
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('a[href^="/api/"]')) { e.preventDefault(); note(); }
  }, true);

  // Rota pages: the page context depends on the sample account in use.
  if (window.__DEMO_WARD__) {
    const role = store.get('role', null);
    const ctx = role && D.roles[role].ctx[window.__DEMO_WARD__];
    if (!ctx) location.replace(`${BASE}/`);
    else {
      const mode = new URLSearchParams(location.search).get('mode');
      const asked2 = ['clear', 'full'].includes(mode) ? mode : null;
      window.__PHASE2_CTX__ = { ...ctx, requestedMode: asked2, defaultViewMode: !ctx.canFullMode ? 'clear' : asked2 || (ctx.user.tier === 3 ? 'clear' : 'full') };
    }
  }
})();
