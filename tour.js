/* Guided tour engine (training mode only). Position is kept in localStorage so it survives page changes. */
(function () {
  const TOUR = window.TOUR;
  if (!TOUR) return;

  const get = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(`tour_${k}`)) ?? d;
    } catch {
      return d;
    }
  };
  const set = (k, v) => localStorage.setItem(`tour_${k}`, JSON.stringify(v));

  const STEPS = TOUR.chapters.flatMap((c) => c.steps.map((st, n) => ({ ...st, chapter: c, n, id: `${c.id}.${n}` })));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const lang = () => get('lang', localStorage.getItem('p2_lang') || 'ar');
  const T = (ar, en) => (lang() === 'ar' ? ar : en);
  let index = get('index', 0);
  let target = null;
  let run = 0; // cancels a step that is still loading when the user moves on

  /* ---------- look ---------- */
  const css = document.createElement('style');
  css.textContent = `
    .tr-banner{position:fixed;top:0;inset-inline:0;z-index:2147483600;background:#e69f00;color:#1f1400;font:700 12px/1.4 'IBM Plex Sans Arabic',system-ui,sans-serif;text-align:center;padding:2px 10px;pointer-events:none}
    .tr-banner.role{color:#fff;padding:6px 10px;box-shadow:0 3px 10px rgba(0,0,0,.3)}
    .tr-banner b{display:block;font-size:24px;line-height:1.3}
    .tr-banner.big b{font-size:36px}
    .tr-spot{position:fixed;z-index:2147483000;border:3px solid #ffb000;border-radius:10px;box-shadow:0 0 0 9999px rgba(10,15,30,.55);pointer-events:none;transition:all .2s}
    .tr-card{position:fixed;z-index:2147483200;left:50%;transform:translateX(-50%);bottom:10px;width:min(560px,calc(100vw - 16px));max-height:46vh;overflow:auto;background:#fff;color:#111827;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.35);padding:12px 14px;font:14px/1.55 'IBM Plex Sans Arabic',system-ui,sans-serif}
    .tr-card.top{top:var(--tr-top,22px);bottom:auto}
    .tr-card h4{margin:2px 0 6px;font-size:17px;color:#111827}
    .tr-card p{margin:0 0 8px}
    .tr-meta{font-size:12px;color:#4b5563}
    .tr-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
    .tr-btn{font:600 13px system-ui,sans-serif;border:1px solid #cbd5e1;background:#f8fafc;color:#111827;border-radius:8px;padding:7px 12px;cursor:pointer;text-decoration:none}
    .tr-btn.main{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
    .tr-btn[disabled]{opacity:.45;cursor:default}
    .tr-btn:focus-visible{outline:3px solid #ffb000}
    .tr-task{background:#fef3c7;border-radius:8px;padding:6px 10px;margin-bottom:8px;font-weight:600}
    .tr-task.done{background:#d1fae5}
    .tr-launch{position:fixed;z-index:2147483100;bottom:14px;inset-inline-start:14px;box-shadow:0 6px 18px rgba(0,0,0,.3)}
    .tr-menu h5{margin:10px 0 4px;font-size:13px}
    .tr-menu .tr-btn{margin:2px 0}
    .tr-card.big{font-size:19px;width:min(820px,calc(100vw - 16px))}
    .tr-card.big h4{font-size:25px}
    .tr-card.big .tr-btn{font-size:17px}
    @media print{.tr-banner,.tr-spot,.tr-card,.tr-launch{display:none!important}}
  `;
  document.head.append(css);

  const el = (cls) => {
    const d = document.createElement('div');
    d.className = cls;
    document.documentElement.append(d); // outside <body> so app re-renders and page zoom leave it alone
    return d;
  };
  const banner = el('tr-banner');
  const spot = el('tr-spot');
  const card = el('tr-card');
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-live', 'polite');
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'tr-btn main tr-launch';
  document.documentElement.append(launch);

  /* ---------- helpers ---------- */
  const visible = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const find = (sel) => {
    for (const part of String(sel || '').split(',')) {
      const hit = [...document.querySelectorAll(part.trim())].find(visible);
      if (hit) return hit;
    }
    return null;
  };
  async function waitFor(fn, ms = 7000) {
    const end = Date.now() + ms;
    for (;;) {
      const v = fn();
      if (v) return v;
      if (Date.now() > end) return null;
      await sleep(120);
    }
  }
  const post = (url, body) =>
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  const me = async () => {
    const r = await fetch('/api/auth/me').catch(() => null);
    return r && r.ok ? (await r.json()).user : null;
  };
  const LOOK = { nurse: ['👩‍⚕️', '#0f766e'], incharge: ['📋', '#6d28d9'], coordinator: ['🏥', '#1d4ed8'], directorate: ['🏛️', '#9f1239'] };
  // Big strip naming who is being explained; the page is pushed down so it hides nothing.
  function drawBanner(open) {
    const note = T('تدريب — بيانات تجريبية', 'TRAINING — sample data');
    const role = open && STEPS[index]?.chapter.role;
    banner.classList.toggle('role', !!role);
    banner.classList.toggle('big', get('big', false));
    banner.style.background = role ? LOOK[role][1] : '';
    banner.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    banner.textContent = role ? '' : note;
    if (role) {
      const name = document.createElement('b');
      name.textContent = `${LOOK[role][0]} ${T('الشرح الآن لـ', 'Now explaining')}: ${TOUR.roles[role][lang()]}`;
      banner.append(name, note);
    }
    const height = role ? banner.offsetHeight : 0;
    document.body.style.paddingTop = height ? `${height}px` : '';
    card.style.setProperty('--tr-top', `${height + 8}px`);
    card.style.borderTop = role ? `6px solid ${LOOK[role][1]}` : '';
  }

  const TIER = { nurse: 4, incharge: 3, coordinator: 2, directorate: 1 };
  const onRota = () => location.pathname.startsWith('/rota-training/rota-');

  async function signInAs(role) {
    const r = await post('/training/api/login', { role });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Training sign-in failed');
    return r.json();
  }

  /** Puts the browser on the right page and user. Returns false when a page load was started. */
  async function arrange(step) {
    const { page, chapter } = step;
    if (!page || page === 'here') return true;
    const user = await me();
    if (page === 'login') {
      if (user) await post('/api/auth/logout');
      if (user || location.pathname !== '/rota-training/' || location.search) {
        location.href = '/rota-training/';
        return false;
      }
      return true;
    }
    let ward = user?.ward_id;
    const rightUser = user && user.tier === TIER[chapter.role] && !user.must_change_password;
    // Coordinator and Directorate have no ward of their own: they see the sample ICU.
    if (!rightUser || (!ward && page !== 'dash')) ward = (await signInAs(chapter.role)).wardId;
    const want = page === 'dash' ? '/rota-training/?view=dashboard' : `/rota-training/rota-${ward}?mode=${page === 'full' ? 'full' : 'clear'}`;
    const here = location.pathname + location.search;
    const samePage = page === 'dash' ? here === want : location.pathname === `/rota-training/rota-${ward}`;
    if (!rightUser || !samePage) {
      location.href = want;
      return false;
    }
    if (page !== 'dash') {
      await waitFor(() => /Loaded|Sync/.test(document.getElementById('p2SyncStatus')?.textContent || ''));
      document.getElementById(page === 'full' ? 'p2BtnFull' : 'p2BtnClear')?.click();
    }
    return true;
  }

  function syncLanguage() {
    const want = lang();
    if (onRota()) {
      if (typeof LANG !== 'undefined' && LANG !== want) document.getElementById('p2BtnLang')?.click();
    } else if (document.documentElement.lang !== want) document.getElementById('btnLang')?.click();
  }

  function closeModals() {
    for (const id of ['p2CloseModal', 'btnCloseModal']) {
      const b = document.getElementById(id);
      if (visible(b)) b.click();
    }
    const alertBox = document.querySelector('#p2AlertBox [data-close]');
    if (visible(alertBox)) alertBox.click();
  }

  async function goNav(nav) {
    const btn = await waitFor(() => document.querySelector(`[data-nav="${nav}"]`));
    if (!btn || btn.getAttribute('aria-current') === 'page') return;
    btn.click(); // works even when the item sits under "More" on a phone
    await sleep(350);
  }

  /* ---------- presenter shortcuts ---------- */
  const fill = (id, v) => {
    const e = document.getElementById(id);
    if (!e) return false;
    e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  };
  async function firstSignInFill() {
    const r = await post('/training/api/first-signin');
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    fill('loginEmail', d.staffNo);
    fill('loginPass', d.staffNo);
  }
  const AUTO = {
    firstSignInFill,
    async firstSignInSubmit() {
      if (!document.getElementById('loginEmail')?.value) await firstSignInFill();
      document.querySelector('#loginForm button[type=submit]')?.click();
    },
    async firstSignInPassword() {
      if (!document.getElementById('fpcForm')) return;
      fill('fpcNew', 'Training@2027');
      fill('fpcConfirm', 'Training@2027');
      document.querySelector('#fpcForm button[type=submit]').click();
    },
    async periodNow() {
      await waitFor(() => document.getElementById('t4Period'));
      if (document.getElementById('t4Period')?.value === '2') return; // the sample data puts today in period 2
      const old = document.querySelector('.day-grid');
      fill('t4Period', '2');
      await waitFor(() => document.querySelector('.day-grid') && document.querySelector('.day-grid') !== old);
    },
    async chooseOnCall() {
      fill('p2ReqType', 'ONCALL_HOURS');
    },
  };

  /* ---------- drawing ---------- */
  function place() {
    if (!target || !visible(target) || !get('open', false)) {
      spot.style.display = 'none';
      return;
    }
    const r = target.getBoundingClientRect();
    const top = Math.max(2, r.top - 4);
    const left = Math.max(2, r.left - 4);
    Object.assign(spot.style, {
      display: 'block',
      top: `${top}px`,
      left: `${left}px`,
      width: `${Math.min(innerWidth - left - 2, r.width + 8)}px`,
      height: `${Math.max(0, Math.min(innerHeight - top - 2, r.bottom + 4 - top))}px`,
    });
    card.classList.toggle('top', r.top + r.height / 2 > innerHeight * 0.55);
  }
  setInterval(place, 250);
  addEventListener('resize', place);
  addEventListener('scroll', place, true);

  const done = () => get('done', {});
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function drawCard(step, note) {
    const ar = lang() === 'ar';
    const practice = get('practice', false);
    const task = step.task;
    const isDone = !!done()[step.id];
    card.dir = ar ? 'rtl' : 'ltr';
    card.innerHTML = `
      <div class="tr-meta tr-row" style="justify-content:space-between">
        <span>${esc(TOUR.roles[step.chapter.role][lang()])} · ${esc(step.chapter.title[lang()])} · ${step.n + 1}/${step.chapter.steps.length}</span>
        <span class="tr-row">
          <button type="button" class="tr-btn" data-a="cardlang">${ar ? 'English' : 'العربية'}</button>
          <button type="button" class="tr-btn" data-a="menu">☰ ${T('الفصول', 'Chapters')}</button>
          <button type="button" class="tr-btn" data-a="close" aria-label="${T('إغلاق', 'Close')}">✕</button>
        </span>
      </div>
      <h4>${esc(step.title[lang()])}</h4>
      <p>${esc(step.body[lang()])}</p>
      ${note ? `<p class="tr-meta">⚠️ ${esc(note)}</p>` : ''}
      ${task ? `<div class="tr-task ${isDone ? 'done' : ''}">${isDone ? '✓' : '✋'} ${esc(ar ? task[2] : task[3])}</div>` : ''}
      <div class="tr-row">
        <button type="button" class="tr-btn" data-a="prev" ${index === 0 ? 'disabled' : ''}>${T('السابق', 'Back')}</button>
        <button type="button" class="tr-btn main" data-a="next" ${practice && task && !isDone ? 'disabled' : ''}>${index === STEPS.length - 1 ? T('إنهاء', 'Finish') : T('التالي', 'Next')}</button>
        ${practice && task && !isDone ? `<button type="button" class="tr-btn" data-a="skip">${T('تخطي', 'Skip')}</button>` : ''}
        ${step.auto && !practice ? `<button type="button" class="tr-btn" data-a="auto">▶ ${T('نفّذها', 'Do it for me')}</button>` : ''}
      </div>`;
  }

  function drawMenu() {
    target = null;
    place();
    const ar = lang() === 'ar';
    const d = done();
    card.dir = ar ? 'rtl' : 'ltr';
    card.classList.remove('top');
    card.innerHTML = `
      <div class="tr-menu">
        <div class="tr-row">
          <button type="button" class="tr-btn" data-a="back">← ${T('العودة للخطوة', 'Back to the step')}</button>
          <button type="button" class="tr-btn main" data-a="restart">⏮ ${T('من البداية', 'Start from the beginning')}</button>
          <button type="button" class="tr-btn" data-a="lang">${ar ? 'English' : 'العربية'}</button>
          <button type="button" class="tr-btn" data-a="big">🔍 ${T('خط كبير', 'Large text')} ${get('big', false) ? '✓' : ''}</button>
          <button type="button" class="tr-btn" data-a="practice">✋ ${T('وضع التدريب', 'Practice mode')} ${get('practice', false) ? '✓' : ''}</button>
          <a class="tr-btn" href="/rota-training/handout.html" target="_blank">🖨️ ${T('ورقة المشارك', 'Handout')}</a>
          <button type="button" class="tr-btn" data-a="clear">${T('مسح التقدم', 'Reset progress')}</button>
        </div>
        <h5>${T('دخول بحساب تدريبي', 'Sign in as a sample account')}</h5>
        <div class="tr-row">${Object.entries(TOUR.roles)
          .map(([k, v]) => `<button type="button" class="tr-btn" data-a="role" data-v="${k}">${esc(v[lang()])}</button>`)
          .join('')}</div>
        ${Object.entries(TOUR.roles)
          .map(
            ([k, v]) => `<h5>${esc(v[lang()])}</h5><div class="tr-row">${TOUR.chapters
              .filter((c) => c.role === k)
              .map((c) => {
                const tasks = c.steps.map((st, n) => (st.task ? `${c.id}.${n}` : null)).filter(Boolean);
                const got = tasks.filter((id) => d[id]).length;
                return `<button type="button" class="tr-btn" data-a="chapter" data-v="${c.id}">${esc(c.title[lang()])}${tasks.length ? ` (${got}/${tasks.length} ✓)` : ''}</button>`;
              })
              .join('')}</div>`
          )
          .join('')}
      </div>`;
  }

  // A new screen is first shown as it is (nothing dimmed), so people see where they are.
  function drawIntro(step) {
    const ar = lang() === 'ar';
    drawCard(
      {
        ...step,
        title: step.chapter.title,
        body: {
          ar: 'هذه هي الصفحة كما ستظهر لك. ألقي نظرة عليها، ثم اضغطي «التالي» لنشرح أجزاءها واحداً واحداً.',
          en: 'This is the page as you will see it. Have a look, then press Next and we explain it one part at a time.',
        },
        task: null,
        auto: null,
      }
    );
    card.classList.remove('top');
  }

  async function show() {
    const mine = ++run;
    const open = get('open', false);
    launch.textContent = `🎓 ${T('الجولة التعريفية', 'Guided tour')}`;
    launch.style.display = open ? 'none' : 'block';
    card.style.display = open ? 'block' : 'none';
    card.classList.toggle('big', get('big', false));
    document.body.style.zoom = get('big', false) ? '1.2' : '';
    if (onRota()) await waitFor(() => /Loaded|Sync/.test(document.getElementById('p2SyncStatus')?.textContent || ''));
    if (mine !== run) return;
    syncLanguage();
    target = null;
    place();
    index = Math.min(Math.max(0, index), STEPS.length - 1);
    set('index', index);
    drawBanner(open);
    if (!open) return;

    const step = STEPS[index];
    const intro = get('intro', true);
    intro ? drawIntro(step) : drawCard(step);
    try {
      if (!(await arrange(step)) || mine !== run) return;
      syncLanguage();
      if (step.nav) await goNav(step.nav);
      if (mine !== run) return;
      if (intro) {
        closeModals();
        scrollTo(0, 0);
        return;
      }
      if (step.fresh) closeModals();
      if (step.prep) await AUTO[step.prep]();
      let hit = find(step.sel);
      if (!hit) {
        closeModals();
        for (const sel of step.open || []) (await waitFor(() => find(sel), 5000))?.click();
        hit = await waitFor(() => find(step.sel), step.page === 'here' ? 2500 : 7000);
      } else if (!hit.closest('.p2-modal-box, .modal-box, #p2AlertBox')) {
        // target already visible behind a leftover dialog
        closeModals();
      }
      if (mine !== run) return;
      target = hit;
      if (hit) {
        hit.scrollIntoView({ block: 'center', inline: 'nearest' });
        await sleep(150);
      }
      drawCard(step, hit ? '' : step.page === 'here' ? T('نفّذ الخطوة السابقة أولاً.', 'Do the previous step first.') : T('هذا العنصر غير ظاهر هنا الآن.', 'This item is not on screen right now.'));
      place();
      audit(step, hit);
    } catch (err) {
      drawCard(step, err.message);
      audit(step, null);
    }
  }

  // 'here' steps stay on whatever screen the step before them used.
  const screen = (i) => {
    while (i > 0 && STEPS[i].page === 'here') i--;
    return `${STEPS[i]?.page}|${STEPS[i]?.nav || ''}`;
  };

  function go(i) {
    const step = STEPS[i];
    const forward = i > index || step?.n === 0;
    set('intro', !get('audit', null)?.running && forward && !!step && (step.n === 0 || !!step.intro || screen(i) !== screen(i - 1)));
    index = i;
    set('index', index);
    show();
  }

  card.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    const step = STEPS[index];
    if (a === 'next' && get('intro', true)) {
      set('intro', false);
      show();
    } else if (a === 'next') index === STEPS.length - 1 ? (set('open', false), show()) : go(index + 1);
    else if (a === 'prev') go(index - 1);
    else if (a === 'skip') go(index + 1);
    else if (a === 'menu') {
      run++;
      drawMenu();
    } else if (a === 'restart') {
      set('done', {});
      go(0);
    } else if (a === 'back') show();
    else if (a === 'close') {
      set('open', false);
      run++;
      show();
    } else if (a === 'auto') {
      await AUTO[step.auto]().catch((err) => drawCard(step, err.message));
    } else if (a === 'cardlang') {
      set('lang', lang() === 'ar' ? 'en' : 'ar');
      show();
    } else if (a === 'lang') {
      set('lang', lang() === 'ar' ? 'en' : 'ar');
      show().then(drawMenu);
    } else if (a === 'big' || a === 'practice') {
      set(a, !get(a, false));
      card.classList.toggle('big', get('big', false));
      document.body.style.zoom = get('big', false) ? '1.2' : '';
      drawMenu();
    } else if (a === 'clear') {
      set('done', {});
      drawMenu();
    } else if (a === 'role') {
      const r = await signInAs(b.dataset.v).catch((err) => alert(err.message));
      if (!r) return;
      set('open', false);
      location.href = r.tier === 4 || r.tier === 3 ? `/rota-training/rota-${r.wardId}?mode=clear` : '/rota-training/?view=dashboard';
    } else if (a === 'chapter') go(STEPS.findIndex((s) => s.chapter.id === b.dataset.v));
  });

  // The app's own language buttons change the tour too (isTrusted: not our own syncLanguage click).
  addEventListener('click', (e) => {
    if (!e.isTrusted || !e.target.closest?.('#btnLang, #p2BtnLang')) return;
    set('lang', onRota() ? LANG : document.documentElement.lang);
    show();
  });

  launch.addEventListener('click', () => {
    set('open', true);
    show();
  });

  // Practice tasks: watch the real controls.
  for (const type of ['click', 'change', 'input', 'submit', 'dblclick']) {
    document.addEventListener(
      type,
      (e) => {
        const step = STEPS[index];
        if (!get('open', false) || !step.task || step.task[0] !== type || !e.target.closest?.(step.task[1])) return;
        if (done()[step.id]) return;
        set('done', { ...done(), [step.id]: true });
        setTimeout(() => card.querySelector('.tr-task') && drawCard(step), 300);
      },
      true
    );
  }

  // Arrow keys and presentation clickers. In Arabic the "forward" arrow points left.
  addEventListener('keydown', (e) => {
    if (!get('open', false) || /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
    const fwd = lang() === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const rev = lang() === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if ((e.key === fwd || e.key === 'PageDown') && get('intro', true)) (set('intro', false), show());
    else if (e.key === fwd || e.key === 'PageDown') go(index + 1);
    else if (e.key === rev || e.key === 'PageUp') go(index - 1);
    else return;
    e.preventDefault();
  });

  /* ---------- self-check: open any page with ?tourAudit=1 to walk every step ---------- */
  if (new URLSearchParams(location.search).has('tourAudit')) {
    set('audit', { missing: [], checked: 0, running: true });
    set('intro', false);
    set('open', true);
    set('practice', false);
    index = 0;
    set('index', 0);
  }
  async function audit(step, hit) {
    document.documentElement.dataset.tourReady = `${step.id}|${lang()}|${hit ? 'ok' : 'missing'}`; // read by capture.mjs
    const a = get('audit', null);
    if (!a?.running) return;
    a.checked++;
    if (!hit) a.missing.push(step.id);
    if (step.auto) await AUTO[step.auto]().catch(() => a.missing.push(`${step.id}:auto`));
    await sleep(step.auto ? 1500 : 150);
    if (index === STEPS.length - 1) a.running = false;
    set('audit', a);
    if (a.running) go(index + 1);
  }

  // The app renders after this script loads: wait for its frame before the first step.
  waitFor(() => (onRota() ? document.getElementById('phase2TopBar') : document.querySelector('#appRoot > *'))).then(show);
})();
