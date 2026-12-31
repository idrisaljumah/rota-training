// Covering (COV) on the rota page: host of each COV day, the covering form, and nurses covering here.
window.P2Cover = (function () {
  /* global state:writable, LANG, lastShiftCounts, ROSTER_DAYS, SHIFT_GROUPS */
  let ctx, ui;
  let hosts = null;
  const ar = () => LANG === 'ar';
  const tx = (en, a) => (ar() ? a : en);
  const byLang = (en, a) => (ar() ? a || en : en);
  const code = (raw) => baseShiftCode(String(raw || '').trim());
  const dateOf = (n, i) => addDaysYmd(ymd(periodStartDate(n)), i);
  const covOn = (id, date) => (state.coverings || []).find((c) => c.staffId === id && c.start <= date && date <= c.end);

  /** A host shift replaces that day's COV, so the hours count once (same rule as the server). */
  function effective(duties, n, id) {
    if (!duties || !(state.coverings || []).some((c) => c.staffId === id)) return duties;
    return duties.map((raw, i) => {
      if (code(raw) !== 'COV') return raw;
      const d = dateOf(n, i);
      return covOn(id, d)?.duties[d] || raw;
    });
  }

  /** Covered days always read COV; they change only through the covering form. */
  function force() {
    for (const c of state.coverings || []) {
      for (const [n, p] of Object.entries(state.periods || {})) {
        const duties = p.duty?.[c.staffId]?.duties;
        if (!duties) continue;
        for (let i = 0; i < ROSTER_DAYS; i++) {
          const d = dateOf(Number(n), i);
          if (c.start <= d && d <= c.end) duties[i] = 'COV';
        }
      }
    }
  }

  function decorate(n) {
    document.querySelectorAll('#rotaBody td.duty-cell').forEach((td) => {
      const inp = td.querySelector('input');
      const [id, i] = td.dataset.key.split('|').map(Number);
      const isCov = code(inp.value) === 'COV';
      const d = dateOf(n, i);
      const c = isCov && covOn(id, d);
      td.classList.toggle('td-cov', isCov);
      td.classList.toggle('cov-unset', isCov && !c);
      delete td.dataset.host;
      if (!isCov) return;
      if (c) {
        inp.readOnly = true;
        if (c.duties[d]) td.dataset.host = c.duties[d];
      }
      const tip = c
        ? `${tx('Covering', 'تغطية')}: ${byLang(c.hostEn, c.hostAr)} (${dmy(c.start)} → ${dmy(c.end)})${c.duties[d] ? ` · ${tx('shift there', 'المناوبة هناك')}: ${c.duties[d]}` : ''}`
        : tx('COV: institution not chosen yet. Click to choose it.', 'COV: لم تُحدَّد المؤسسة بعد. اضغط لاختيارها.');
      inp.title = tip;
      td.title = tip;
    });
    hostedRows(n);
  }

  const hostedIn = (n) => (state.hosted || []).filter((h) => h.start <= dateOf(n, ROSTER_DAYS - 1) && h.end >= dateOf(n, 0));

  async function saveDuty(h, date, value, done) {
    const r = await fetch(`/api/coverings/${h.id}/duty`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date, code: value }),
    }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (!r || !r.ok) {
      done(h.duties[date] || '');
      showToast(j.error || tx('Not saved: no connection', 'لم يُحفظ: لا يوجد اتصال'));
      return;
    }
    if (value) h.duties[date] = value;
    else delete h.duties[date];
    showToast(tx(`Saved: ${h.name} ${dmy(date)} ${value || '-'}`, `حُفظ: ${h.name} ${dmy(date)} ${value || '-'}`));
    calculateShiftStats(state.currentPeriod);
    evaluateAndPaintGuardrails(state.currentPeriod);
  }

  function dutyInput(h, date) {
    const inp = document.createElement('input');
    inp.value = h.duties[date] || '';
    inp.maxLength = 8;
    inp.setAttribute('aria-label', `${h.name} ${dmy(date)}`);
    inp.disabled = !ctx.canEdit || ui.mode() !== 'full' || !!state.periods[state.currentPeriod]?.finalized;
    inp.onchange = () => {
      const v = inp.value.trim().toUpperCase();
      inp.value = v;
      if (v && (!isValidDutyToken(v) || code(v) === 'COV')) {
        showToast(TEXT[LANG].unknownCode);
        inp.value = h.duties[date] || '';
        return;
      }
      const paint = () => inp.closest('td')?.classList.toggle('td-night', SHIFT_GROUPS.N.includes(code(inp.value)));
      paint();
      saveDuty(h, date, v, (old) => { inp.value = old; paint(); });
    };
    return inp;
  }

  function hostedRows(n) {
    document.querySelectorAll('#rotaBody tr.p2-hosted').forEach((r) => r.remove());
    const rows = hostedIn(n);
    if (!rows.length) return;
    const body = document.getElementById('rotaBody');
    const head = document.createElement('tr');
    head.className = 'grp-head p2-hosted';
    const th = document.createElement('td');
    th.colSpan = 4 + ROSTER_DAYS + 9;
    th.textContent = `${tx('Covering nurses from other institutions', 'ممرضون مغطّون من مؤسسات أخرى')} (${rows.length})`;
    head.append(th);
    body.append(head);
    rows.forEach((h, k) => {
      const tr = document.createElement('tr');
      tr.className = 'p2-hosted';
      const cell = (text, cls) => { const td = document.createElement('td'); td.textContent = text; if (cls) td.className = cls; tr.append(td); return td; };
      cell(k + 1); cell(h.des); cell(h.stno);
      const name = cell(h.name, 'col-name');
      const small = document.createElement('small');
      small.textContent = `${byLang(h.homeEn, h.homeAr)} · ${dmy(h.start)} → ${dmy(h.end)}`;
      name.append(document.createElement('br'), small);
      for (let i = 0; i < ROSTER_DAYS; i++) {
        const d = dateOf(n, i);
        const dow = parseYmd(d).getDay();
        const td = cell('', `p2-host-cell ${dow === 5 ? 'td-fri' : ''} ${dow === 6 ? 'td-sat' : ''}`);
        if (d < h.start || d > h.end) { td.classList.add('p2-host-out'); continue; }
        if (SHIFT_GROUPS.N.includes(code(h.duties[d]))) td.classList.add('td-night');
        td.append(dutyInput(h, d));
      }
      const note = cell(tx('Hours and PO count in the home rota', 'تُحتسب الساعات وPO في جدول المؤسسة الأصلية'));
      note.colSpan = 9;
      body.append(tr);
    });
  }

  function mobileDay(n) {
    const box = document.getElementById('mobileRotaContainer');
    const d = dateOf(n, mobileDayIdx);
    box.querySelectorAll('.mday-card').forEach((card) => {
      const id = Number((card.getAttribute('onclick') || '').match(/mobileDaySelStaffId=(\d+)/)?.[1]);
      if (code(state.periods[n].duty[id]?.duties[mobileDayIdx]) !== 'COV') return;
      const c = covOn(id, d);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-sm btn-outline';
      b.textContent = c ? `${byLang(c.hostEn, c.hostAr)}${c.duties[d] ? ` · ${c.duties[d]}` : ''}` : tx('Choose institution', 'اختر المؤسسة');
      b.onclick = (e) => { e.stopPropagation(); openForm(id, mobileDayIdx); };
      card.querySelector('.mc-info').append(b);
    });
    const here = hostedIn(n).filter((h) => h.start <= d && d <= h.end);
    if (!here.length) return;
    const sec = document.createElement('div');
    sec.innerHTML = `<h4 style="margin:12px 0 6px">${tx('Covering nurses from other institutions', 'ممرضون مغطّون من مؤسسات أخرى')}</h4>`;
    here.forEach((h) => {
      const row = document.createElement('label');
      row.className = 'mday-card p2-hosted-card';
      const info = document.createElement('span');
      info.className = 'mc-info';
      info.textContent = `${h.name} · ${byLang(h.homeEn, h.homeAr)}`;
      const inp = dutyInput(h, d);
      inp.className = 'mc-code';
      row.append(info, inp);
      sec.append(row);
    });
    (box.querySelector('.mday-list') || box).after(sec);
  }

  /** Consecutive COV days without a host around one cell, to prefill the form. */
  function run(id, n, i) {
    const duties = state.periods[n]?.duty[id]?.duties || [];
    const free = (k) => k >= 0 && k < ROSTER_DAYS && code(duties[k]) === 'COV' && !covOn(id, dateOf(n, k));
    let a = i, b = i;
    while (free(a - 1)) a--;
    while (free(b + 1)) b++;
    return { start: dateOf(n, a), end: dateOf(n, b) };
  }

  async function openForm(id = null, i = null, { range = null, undo = null } = {}) {
    const n = state.currentPeriod;
    const date = i === null ? null : dateOf(n, i);
    const cur = id !== null && date ? covOn(id, date) : null;
    const staff = state.masterStaff.filter((m) => (m.stno || '').trim());
    const who = state.masterStaff.find((m) => m.id === id);
    const close = () => { ui.close(); undo?.(); };
    if (!ctx.canCover) {
      if (!cur) return;
      const box = ui.open(tx('Covering (COV)', 'التغطية (COV)'));
      box.innerHTML = `<p><b>${ui.esc(who?.name)}</b> ${tx('is covering', 'يغطي في')} <b>${ui.esc(byLang(cur.hostEn, cur.hostAr))}</b></p>
        <p><bdi dir="ltr">${dmy(cur.start)} → ${dmy(cur.end)}</bdi></p>${cur.duties[date] ? `<p>${tx('Shift that day', 'مناوبة هذا اليوم')}: <b>${ui.esc(cur.duties[date])}</b></p>` : ''}`;
      return;
    }
    if (!(await ui.flush())) { showToast(tx('Your changes are not saved yet. Try again in a moment.', 'لم تُحفظ تعديلاتك بعد. حاول بعد لحظات.')); return; }
    if (!hosts) {
      const r = await fetch('/api/coverings/hosts').catch(() => null);
      if (!r?.ok) { showToast(tx('No connection', 'لا يوجد اتصال')); return; }
      hosts = (await r.json()).hosts.filter((h) => h.id !== ctx.institutionId);
    }
    const pre = cur || range || (i === null ? { start: '', end: '' } : run(id, n, i));
    const wil = [...new Set(hosts.map((h) => h.wilEn))];
    const box = ui.open(cur ? tx('Change covering (COV)', 'تعديل التغطية (COV)') : tx('Assign covering (COV)', 'تعيين تغطية (COV)'), close);
    box.innerHTML = `
      <form id="p2CovForm">
        <label class="p2-field">${tx('Nurse', 'الممرض/ة')}
          <select id="p2CovStaff" ${id !== null ? 'disabled' : ''} required>${id === null ? '<option value=""></option>' : ''}${(id !== null && who ? [who] : staff).map((m) => `<option value="${m.id}">${ui.esc(m.name)} (${ui.esc(m.stno || '-')})</option>`).join('')}</select></label>
        <label class="p2-field">${tx('Health institution being covered', 'المؤسسة الصحية المراد تغطيتها')}
          <select id="p2CovHost" required><option value=""></option>${wil.map((w) => {
            const l = hosts.filter((h) => h.wilEn === w);
            return `<optgroup label="${ui.esc(byLang(w, l[0].wilAr))}">${l.map((h) => `<option value="${h.id}" ${cur?.hostInstitutionId === h.id ? 'selected' : ''}>${ui.esc(byLang(h.en, h.ar))}</option>`).join('')}</optgroup>`;
          }).join('')}</select></label>
        <label class="p2-field" id="p2CovWardWrap">${tx('Unit', 'القسم')}<select id="p2CovWard"></select></label>
        <label class="p2-field">${tx('Start date', 'تاريخ البداية')}<input type="date" id="p2CovStart" value="${pre.start}" required /></label>
        <label class="p2-field">${tx('End date (last day covered)', 'تاريخ النهاية (آخر يوم تغطية)')}<input type="date" id="p2CovEnd" value="${pre.end}" required /></label>
        <div id="p2CovMsg" role="alert"></div>
        <button type="submit" class="btn btn-success">${tx('Save', 'حفظ')}</button>
        ${cur ? `<button type="button" class="btn btn-danger" id="p2CovCancel">${tx('Cancel this covering', 'إلغاء هذه التغطية')}</button>` : ''}
        ${id !== null && !cur && !undo && ctx.canEdit && ui.mode() === 'full' ? `<button type="button" class="btn btn-outline" id="p2CovClear">${tx('Clear this day', 'مسح هذا اليوم')}</button>` : ''}
      </form>
      <div id="p2CovPo"></div>
      ${id === null ? `<h4>${tx('Coverings of this unit', 'تغطيات هذا القسم')}</h4><div id="p2CovList"></div>` : ''}`;
    const $ = (x) => document.getElementById(x);
    const wards = () => {
      const l = hosts.find((h) => h.id === $('p2CovHost').value)?.wards || [];
      $('p2CovWardWrap').hidden = l.length < 2;
      $('p2CovWard').innerHTML = `<option value="">${tx('Any unit', 'أي قسم')}</option>` + l.map((w) => `<option value="${w.id}" ${cur?.hostWardId === w.id ? 'selected' : ''}>${ui.esc(w.name)} (${ui.esc(w.code)})</option>`).join('');
    };
    wards();
    $('p2CovHost').onchange = wards;

    const send = async (method, confirm) => {
      const r = await fetch(cur ? `/api/coverings/${cur.id}` : '/api/coverings', {
        method, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wardId: ctx.wardId, staffId: Number($('p2CovStaff').value), hostInstitutionId: $('p2CovHost').value,
          hostWardId: $('p2CovWard').value || null, start: $('p2CovStart').value, end: $('p2CovEnd').value, confirm,
        }),
      }).catch(() => null);
      const j = r ? await r.json().catch(() => ({})) : { error: tx('No connection', 'لا يوجد اتصال') };
      if (r?.ok) { ui.close(); await ui.reload(); showToast(tx('Covering saved', 'تم حفظ التغطية')); return; }
      if (j.code !== 'CONFIRM') { $('p2CovMsg').innerHTML = `<p class="p2-warn">${ui.esc(j.error || 'Error')}</p>`; return; }
      const w = j.warning;
      const items = (l) => `<ul>${l.map((e) => `<li><bdi dir="ltr">${dmy(e.date)} · <b>${ui.esc(e.code)}</b>${e.po ? ` · PO ${e.po > 0 ? '+' : ''}${e.po}` : ''}</bdi></li>`).join('')}</ul>`;
      $('p2CovMsg').innerHTML = `<div class="p2-warn">
        ${w.replaced.length ? `<b>${tx('These home rota entries will be replaced by COV:', 'ستُستبدل هذه المناوبات في الجدول الأصلي بـ COV:')}</b>${items(w.replaced)}` : ''}
        ${w.removed.length ? `<b>${tx('These future shifts at the host institution will be removed and their PO reversed:', 'ستُزال هذه المناوبات القادمة في المؤسسة المغطاة ويُعكس رصيد PO المرتبط بها:')}</b>${items(w.removed)}` : ''}
        ${w.kept.length ? `<b>${tx('These recorded shifts stay with the previous institution. If one is a mistake, its In-Charge must correct it first:', 'تبقى هذه المناوبات المسجلة لدى المؤسسة السابقة. إن كان فيها خطأ فعلى مسؤولها تصحيحه أولاً:')}</b>${items(w.kept)}` : ''}
        <button type="button" class="btn btn-danger" id="p2CovYes">${tx('Confirm and save', 'تأكيد وحفظ')}</button></div>`;
      $('p2CovYes').onclick = () => send(method, j.confirm);
      $('p2CovYes').focus();
    };
    // Any edit after a warning needs a new check of what is affected.
    $('p2CovForm').addEventListener('input', () => { $('p2CovMsg').innerHTML = ''; });
    $('p2CovForm').onsubmit = (e) => { e.preventDefault(); send(cur ? 'PUT' : 'POST'); };
    if (cur) $('p2CovCancel').onclick = () => { if (window.confirm(tx('Cancel this covering?', 'إلغاء هذه التغطية؟'))) send('DELETE'); };
    if ($('p2CovClear')) $('p2CovClear').onclick = () => { ui.close(); applyCells([{ id, day: i, code: '' }], null, 'Clear'); };
    if (id === null) {
      const l = state.coverings || [];
      $('p2CovList').innerHTML = l.length ? '' : `<p>${tx('None', 'لا يوجد')}</p>`;
      l.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-sm btn-outline p2-cov-item';
        b.textContent = `${state.masterStaff.find((m) => m.id === c.staffId)?.name || ''} — ${byLang(c.hostEn, c.hostAr)} · ${dmy(c.start)} → ${dmy(c.end)}`;
        b.onclick = () => {
          const off = daysBetween(state.globalStartDate, c.start);
          state.currentPeriod = Math.floor(off / ROSTER_DAYS) + 1;
          state.viewingTab = 'period';
          renderTabs(); renderCurrentView();
          openForm(c.staffId, off % ROSTER_DAYS);
        };
        $('p2CovList').append(b);
      });
    } else {
      const r = await fetch(`/api/coverings/ledger/${ctx.wardId}/${id}`).catch(() => null);
      const l = r?.ok ? (await r.json()).entries : [];
      if (l.length && $('p2CovPo')) $('p2CovPo').innerHTML = `<h4>${tx('PO earned or taken while covering', 'رصيد PO المكتسب أو المستخدم أثناء التغطية')}</h4><ul>${l.map((e) => `<li><bdi dir="ltr">${dmy(e.date)} · ${ui.esc(e.code)} · PO ${e.po > 0 ? '+' : ''}${e.po}</bdi> · ${ui.esc(e.host)}${e.reason === 'reversed' ? ` (${tx('reversed', 'معكوس')})` : ''}</li>`).join('')}</ul>`;
    }
  }

  function install(context, helpers) {
    ctx = context;
    ui = helpers;
    // A nurse covering elsewhere is not part of this unit's morning staff.
    SHIFT_GROUPS.M.splice(0, SHIFT_GROUPS.M.length, ...SHIFT_GROUPS.M.filter((c) => c !== 'COV'));

    const work = window.periodWork;
    window.periodWork = (p, rec, n, st) => {
      const id = st?.id ?? Number(Object.keys(p?.duty || {}).find((k) => p.duty[k] === rec));
      return work(p, rec && n ? { ...rec, duties: effective(rec.duties, n, id) } : rec, n, st);
    };
    const render = window.renderPeriod;
    window.renderPeriod = function (n) { force(); render.apply(this, arguments); decorate(n); };
    const save = window.saveToStorage;
    window.saveToStorage = function () { force(); return save.apply(this, arguments); };
    const stats = window.calculateShiftStats;
    window.calculateShiftStats = function (n) {
      stats.apply(this, arguments);
      for (const h of hostedIn(n)) {
        for (const [d, raw] of Object.entries(h.duties)) {
          const i = daysBetween(dateOf(n, 0), d);
          if (i < 0 || i >= ROSTER_DAYS) continue;
          for (const g of Object.keys(lastShiftCounts)) if (SHIFT_GROUPS[g].includes(code(raw))) lastShiftCounts[g][i]++;
        }
      }
      for (const g of Object.keys(lastShiftCounts)) {
        const cells = document.querySelectorAll(`#shiftCounts${g} td[data-day]`);
        cells.forEach((td, i) => { td.textContent = lastShiftCounts[g][i] || '-'; });
      }
      // Weekend lines run through the totals too.
      document.querySelectorAll('#rotaTable tfoot tr').forEach((tr) => {
        const first = tr.children.length - 1 - ROSTER_DAYS;
        if (first < 1 && !tr.querySelector('td[data-day]')) return;
        for (let i = 0; i < ROSTER_DAYS; i++) {
          const dow = parseYmd(dateOf(n, i)).getDay();
          const td = tr.querySelector(`td[data-day="${i}"]`) || tr.children[first + i];
          td?.classList.toggle('p2-fri', dow === 5);
          td?.classList.toggle('p2-sat', dow === 6);
        }
      });
    };
    const guard = window.evaluateGuardrails;
    window.evaluateGuardrails = function (n) {
      const swapped = [];
      for (const k of [n - 1, n]) {
        for (const c of state.coverings || []) {
          const rec = state.periods[k]?.duty?.[c.staffId];
          if (!rec || swapped.some(([r]) => r === rec)) continue;
          swapped.push([rec, rec.duties]);
          rec.duties = effective(rec.duties, k, c.staffId);
        }
      }
      try { return guard.apply(this, arguments); } finally { swapped.forEach(([rec, d]) => { rec.duties = d; }); }
    };
    const mday = window.renderMobileDayView;
    window.renderMobileDayView = function (n) { mday.apply(this, arguments); mobileDay(n); };
    const cells = window.applyCells;
    window.applyCells = function (changes) {
      cells.apply(this, arguments);
      const cov = changes.filter((c) => c.code === 'COV' && !covOn(c.id, dateOf(state.currentPeriod, c.day)));
      if (!cov.length || !ctx.canCover) return;
      if (new Set(cov.map((c) => c.id)).size > 1) { showToast(tx('Click each COV to choose the institution', 'اضغط على كل COV لاختيار المؤسسة')); return; }
      const days = cov.map((c) => c.day).sort((a, b) => a - b);
      const n = state.currentPeriod;
      openForm(cov[0].id, days[0], { range: { start: dateOf(n, days[0]), end: dateOf(n, days[days.length - 1]) }, undo: () => undoAction() });
    };

    const body = document.getElementById('rotaBody');
    body.addEventListener('click', (e) => {
      const td = e.target.closest('td.duty-cell.td-cov');
      if (!td) return;
      const [id, i] = td.dataset.key.split('|').map(Number);
      openForm(id, i);
    });
    // Capture: the code buttons fire an input event that does not bubble.
    body.addEventListener('input', (e) => {
      const td = e.target.closest('td.duty-cell');
      if (!td) return;
      setTimeout(() => {
        const [id, i] = td.dataset.key.split('|').map(Number);
        const isCov = code(e.target.value) === 'COV';
        td.classList.toggle('td-cov', isCov);
        if (isCov && ctx.canCover && !covOn(id, dateOf(state.currentPeriod, i))) {
          openForm(id, i, { undo: () => applyCells([{ id, day: i, code: '' }], null, 'Clear') });
        }
      }, 0);
    }, true);
  }
  return { install, openForm };
})();
