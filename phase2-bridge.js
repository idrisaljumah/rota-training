(function () {
  const ctx = window.__PHASE2_CTX__;
  if (!ctx || !ctx.wardId) return;

  // The Phase 1 engine declares `let state` / `let LANG` at top level: shared script-scope
  // bindings, NOT window properties. Read and write them by bare name, never via window.*.
  /* global state:writable, LANG:writable */
  let serverVersion = null; // wards.updated_at of the copy this tab was built on

  // `leaves` is the record; alStart/alReturn only repeat its next leave. Phase 1 turned that repeat back into
  // an AL, so a deleted leave returned at once and a Study Leave gained an AL over the same dates.
  const origNormalizeLeaves = window.normalizeStaffLeaves;
  window.normalizeStaffLeaves = function (st) {
    if (!st || !Array.isArray(st.leaves)) return origNormalizeLeaves(st);
    st.alStart = st.alReturn = '';
    const leaves = origNormalizeLeaves(st);
    st.alHistory = []; // now part of `leaves`
    return leaves;
  };

  // Apply persisted Light/Dark theme before paint
  const savedTheme = localStorage.getItem('dhofar_theme') || 'light';
  document.documentElement.dataset.theme = savedTheme;

  const modeStorageKey = `p2_view_mode_${ctx.user.id}`;
  let viewMode = !ctx.canFullMode
    ? 'clear'
    : ctx.requestedMode || ctx.defaultViewMode || localStorage.getItem(modeStorageKey) || 'clear';

  // Top Bar Elements
  const bar = document.createElement('div');
  bar.id = 'phase2TopBar';
  bar.className = 'no-print';

  const left = document.createElement('div');
  left.className = 'p2-bar-group';

  const backBtn = document.createElement('a');
  backBtn.id = 'p2BtnBack';
  backBtn.href = '/rota-training/?view=dashboard';
  backBtn.className = 'p2-bar-btn';

  const wardLabel = document.createElement('span');
  wardLabel.style.fontWeight = '800';

  left.append(backBtn, wardLabel);

  const right = document.createElement('div');
  right.className = 'p2-bar-group';

  const btnClear = document.createElement('button');
  btnClear.id = 'p2BtnClear';
  btnClear.type = 'button';
  btnClear.className = 'p2-bar-btn';

  const btnFull = document.createElement('button');
  btnFull.id = 'p2BtnFull';
  btnFull.type = 'button';
  btnFull.className = 'p2-bar-btn';
  if (!ctx.canFullMode) btnFull.style.display = 'none';

  const btnReqLeave = document.createElement('button');
  btnReqLeave.id = 'p2BtnRequest';
  btnReqLeave.type = 'button';
  btnReqLeave.className = 'p2-bar-btn accent';

  const btnCover = document.createElement('button');
  btnCover.id = 'p2BtnCover';
  btnCover.type = 'button';
  btnCover.className = 'p2-bar-btn';
  btnCover.onclick = () => window.P2Cover.openForm();
  if (!ctx.canCover) btnCover.style.display = 'none';

  const btnCodes = document.createElement('button');
  btnCodes.id = 'p2BtnCodes';
  btnCodes.type = 'button';
  btnCodes.className = 'p2-bar-btn';

  // Clear View has no settings menu, so Help sits in the bar there; Full Mode has it in the ⚙ menu.
  const btnHelp = document.createElement('button');
  btnHelp.id = 'p2BtnHelp';
  btnHelp.type = 'button';
  btnHelp.className = 'p2-bar-btn';
  const menuHelp = document.createElement('button');
  menuHelp.id = 'p2MenuHelp';
  menuHelp.type = 'button';
  menuHelp.className = 'menu-item';
  btnHelp.onclick = menuHelp.onclick = () => {
    const ar = isAr();
    window.closeSettings?.();
    openModal(ar ? '❓ المساعدة والتدريب' : '❓ Help & Training').innerHTML = `
      <a class="btn btn-outline p2-help-link" target="_blank" rel="noopener" href="/rota-training/handout.html">🎓 ${ar ? 'شرح مصوّر حسب دورك' : 'Picture guide for your role'}</a>
      <a class="btn btn-outline p2-help-link" target="_blank" rel="noopener" href="/rota-training/">🖐️ ${ar ? 'تدريب عملي (بيانات تجريبية)' : 'Hands-on demo (sample data)'}</a>`;
  };
  document.getElementById('settingsMenu')?.prepend(menuHelp);

  const btnPrint = document.createElement('button');
  btnPrint.id = 'p2BtnPrint';
  btnPrint.type = 'button';
  btnPrint.className = 'p2-bar-btn';
  btnPrint.onclick = () => window.print();

  const btnLang = document.createElement('button');
  btnLang.id = 'p2BtnLang';
  btnLang.type = 'button';
  btnLang.className = 'p2-bar-btn';
  btnLang.onclick = () => {
    if (typeof window.toggleLang === 'function') window.toggleLang();
    updateBarTexts();
  };

  const btnTheme = document.createElement('button');
  btnTheme.type = 'button';
  btnTheme.className = 'p2-bar-btn';
  btnTheme.onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('dhofar_theme', next);
    updateBarTexts();
  };

  const syncStatus = document.createElement('span');
  syncStatus.id = 'p2SyncStatus';
  syncStatus.className = 'p2-sync-pill';

  const saveNowBtn = document.createElement('button');
  saveNowBtn.id = 'p2BtnSave';
  saveNowBtn.type = 'button';
  saveNowBtn.className = 'p2-bar-btn accent';
  if (!ctx.canEdit) saveNowBtn.style.display = 'none';

  right.append(
    btnClear,
    btnFull,
    btnReqLeave,
    btnCover,
    btnCodes,
    btnPrint,
    btnLang,
    btnTheme,
    btnHelp,
    syncStatus,
    saveNowBtn
  );
  bar.append(left, right);

  // Modal Container
  const modalBack = document.createElement('div');
  modalBack.className = 'p2-modal-backdrop hidden no-print';
  modalBack.innerHTML = '<div class="p2-modal-box" id="p2ModalBox"></div>';
  let onModalClose = null;
  function closeModal() {
    modalBack.classList.add('hidden');
    onModalClose = null;
  }
  modalBack.addEventListener('click', (e) => {
    if (e.target !== modalBack) return;
    if (onModalClose) onModalClose();
    else closeModal();
  });
  // Opens the shared dialog and returns its body element.
  function openModal(title, onClose = null) {
    onModalClose = onClose;
    document.getElementById('p2ModalBox').innerHTML = `
      <div class="p2-modal-head"><h3>${esc(title)}</h3><button type="button" class="btn btn-sm btn-outline" id="p2CloseModal">✕</button></div>
      <div id="p2ModalBody"></div>`;
    modalBack.classList.remove('hidden');
    document.getElementById('p2CloseModal').onclick = () => (onModalClose ? onModalClose() : closeModal());
    return document.getElementById('p2ModalBody');
  }

  function isAr() {
    return ((typeof LANG !== 'undefined' && LANG) || document.documentElement.lang) === 'ar';
  }

  let btnPaste = null; // "Add a list" in the staff panel, Full Mode only

  function updateBarTexts() {
    const ar = isAr();
    const dark = document.documentElement.dataset.theme === 'dark';
    backBtn.textContent = ar ? '← لوحة التحكم' : '← Dashboard';
    wardLabel.textContent = `${ar ? ctx.instNameAr : ctx.instNameEn} — ${ctx.wardName} (${ctx.wardCode})`;
    btnClear.textContent = ar ? '👁️ عرض مبسط' : '👁️ Clear View';
    btnFull.textContent = ar ? '🛠️ الوضع الكامل' : '🛠️ Full Mode';
    btnReqLeave.textContent = ar ? '🏖️ طلب إجازة / استدعاء' : '🏖️ Leave / On-Call Request';
    btnCover.textContent = ar ? '🔁 تغطية (COV)' : '🔁 Covering (COV)';
    if (btnPaste) btnPaste.textContent = ar ? '📋 إضافة قائمة' : '📋 Add a list';
    btnCodes.textContent = ar ? '📘 الرموز' : '📘 Codes';
    btnHelp.textContent = menuHelp.textContent = ar ? '❓ المساعدة' : '❓ Help';
    btnPrint.textContent = ar ? '🖨️ طباعة' : '🖨️ Print';
    btnLang.textContent = ar ? 'English' : 'العربية';
    btnTheme.textContent = dark ? (ar ? '☀️ فاتح' : '☀️ Light') : ar ? '🌙 داكن' : '🌙 Dark';
    saveNowBtn.textContent = ar ? 'حفظ الآن' : 'Sync Now';

    btnClear.classList.toggle('active', viewMode === 'clear');
    btnFull.classList.toggle('active', viewMode === 'full');
    saveNowBtn.style.display = ctx.canEdit && viewMode === 'full' ? 'inline-flex' : 'none';
    syncStatus.style.display = ctx.canEdit && viewMode === 'full' ? 'inline-block' : 'none';
  }

  function applyViewMode(mode) {
    viewMode = ctx.canFullMode ? mode : 'clear';
    if (ctx.canFullMode) localStorage.setItem(modeStorageKey, viewMode);
    document.body.classList.toggle('p2-clear-view', viewMode === 'clear');
    const editableNow = viewMode === 'full' && ctx.canEdit;
    document.querySelectorAll('#rotaBody input, #rotaBody select').forEach((el) => {
      el.disabled = !editableNow;
    });
    updateBarTexts();
  }

  btnClear.onclick = () => applyViewMode('clear');
  btnFull.onclick = () => applyViewMode('full');

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Duty & Leave Codes Modal
  btnCodes.onclick = () => {
    const ar = isAr();
    const codes = window.CODES || {};
    const groups = {};
    for (const [code, meta] of Object.entries(codes)) {
      const cat = meta.c || 'Other';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push({ code, ...meta });
    }
    const html = `
      <div class="p2-modal-head">
        <h3>${ar ? '📘 رموز الدوام والإجازات المعتمدة' : '📘 Official MoH Duty & Leave Codes'}</h3>
        <button type="button" class="btn btn-sm btn-outline" id="p2CloseModal">✕</button>
      </div>
      ${Object.entries(groups)
        .map(
          ([cat, items]) => `
          <h4 style="margin:12px 0 4px;font-size:13.5px">${esc(cat)}</h4>
          <div class="p2-codes-grid">
            ${items
              .map(
                (item) => `<div class="p2-code-card">
                  <b>${esc(item.code)}</b> ${(item.h || item.onCall) ? `(${item.h}h${item.hr !== undefined && item.hr !== item.h ? ` / R:${item.hr}h` : ''}${item.onCall ? ' + 1.5× Call' : ''})` : ''}
                  <div>${esc(ar ? item.ar : item.en)}</div>
                </div>`
              )
              .join('')}
          </div>`
        )
        .join('')}
    `;
    document.getElementById('p2ModalBox').innerHTML = html;
    modalBack.classList.remove('hidden');
    document.getElementById('p2CloseModal').onclick = () => modalBack.classList.add('hidden');
  };

  // Leave / EDD Request Modal directly inside Rota View
  async function openLeaveRequestModal() {
    const ar = isAr();
    let existing = [];
    try {
      const r = await fetch('/api/staff-requests');
      if (r.ok) {
        const j = await r.json();
        existing = (j.requests || []).filter((x) => x.submitted_by_user_id === ctx.user.id);
      }
    } catch {
      // ignore
    }

    document.getElementById('p2ModalBox').innerHTML = `
      <div class="p2-modal-head">
        <h3>${ar ? '🏖️ تقديم طلب إجازة / ساعات استدعاء (1.5×)' : '🏖️ Submit Leave (AL/EDD) or On-Call Extra Hours'}</h3>
        <button type="button" class="btn btn-sm btn-outline" id="p2CloseModal">✕</button>
      </div>
      <div id="p2ReqAlert"></div>
      <form id="p2LeaveReqForm">
        <label class="p2-field">${ar ? 'نوع الطلب' : 'Request Type'}
          <select id="p2ReqType">
            <option value="AL_SUGGESTION">${ar ? 'مقترح إجازة اعتيادية (AL)' : 'Suggested Annual Leave (AL)'}</option>
            <option value="EDD_NOTICE">${ar ? 'التاريخ المتوقع للولادة (EDD)' : 'Expected Date of Delivery (EDD)'}</option>
            <option value="ONCALL_HOURS">${ar ? 'ساعات استدعاء / إسعاف إضافية (1.5×)' : 'Extra On-Call / Ambulance Hours (1.5×)'}</option>
          </select>
        </label>
        <div id="p2AlFields">
          <label class="p2-field">${ar ? 'تاريخ بداية الإجازة' : 'Start Date'}<input type="date" id="p2AlStart" /></label>
          <label class="p2-field">${ar ? 'تاريخ العودة للدوام' : 'Return Date'}<input type="date" id="p2AlReturn" /></label>
        </div>
        <div id="p2EddFields" class="hidden">
          <label class="p2-field">${ar ? 'التاريخ المتوقع للولادة' : 'Expected Delivery Date (EDD)'}<input type="date" id="p2EddDate" /></label>
        </div>
        <div id="p2OcFields" class="hidden">
          <label class="p2-field">${ar ? 'تاريخ المناوبة' : 'Duty Date'}<input type="date" id="p2OcDate" value="${esc(new Date().toLocaleDateString('en-CA'))}" /></label>
          <label class="p2-field">${ar ? 'رمز الاستدعاء' : 'On-Call Shift Code'}
            <select id="p2OcCode">
              <option value="MNC">MNC — Morning + Night On-Call</option>
              <option value="MAC">MAC — Morning + Ambulance Call</option>
              <option value="APC">APC — Afternoon + Night On-Call</option>
              <option value="AAC">AAC — Afternoon + Ambulance Call</option>
              <option value="ENC">ENC — Evening + Night On-Call</option>
              <option value="EAC">EAC — Evening + Ambulance Call</option>
              <option value="OC">OC — Off & Call Standby</option>
              <option value="AMC">AMC — Ambulance On-Call Standby</option>
              <option value="MC">MC — Morning Call</option>
            </select>
          </label>
          <label class="p2-field">${ar ? 'ساعات الحضور الفعلية (بالساعات العشرية)' : 'Actual Hours Worked'}<input type="number" id="p2OcHrs" step="0.25" min="0.25" max="24" value="1" /></label>
          <div id="p2OcPreview" style="font-size:12px;color:#0d47a1;margin-bottom:8px;font-weight:700">1.00h × 1.5 = 1.50h OT</div>
        </div>
        <label class="p2-field">${ar ? 'ملاحظات (اختياري)' : 'Note / Case Detail'}<input type="text" id="p2ReqNote" /></label>
        <button type="submit" class="btn btn-success">${ar ? 'إرسال الطلب لمسؤول الجناح' : 'Submit to Ward In-Charge'}</button>
      </form>
      <hr style="margin:14px 0" />
      <h4 style="margin:0 0 8px">${ar ? 'طلباتي السابقة' : 'My Submitted Requests'}</h4>
      <div style="font-size:12px">
        ${
          existing.length === 0
            ? `<p>${ar ? 'لا توجد طلبات حتى الآن' : 'No requests yet.'}</p>`
            : existing
                .map(
                  (r) => `<div style="border:1px solid #cbd5e1;border-radius:6px;padding:8px;margin-bottom:6px">
                    <b>${r.request_type === 'AL_SUGGESTION' ? 'AL' : r.request_type === 'ONCALL_HOURS' ? `📞 ${esc(r.oncall_code)}` : 'EDD'}</b> ·
                    <bdi dir="ltr">${
                      r.request_type === 'AL_SUGGESTION'
                        ? `${dmy(r.start_date)} → ${dmy(r.return_date)}`
                        : r.request_type === 'ONCALL_HOURS'
                        ? `${dmy(r.duty_date)} · ${Number(r.actual_hours)}h → ${Number(r.credited_hours)}h (1.5×)`
                        : dmy(r.edd_date)
                    }</bdi>
                    · <b>${esc(r.status)}</b>
                    ${r.review_comment ? `<div><small>${esc(r.review_comment)}</small></div>` : ''}
                  </div>`
                )
                .join('')
        }
      </div>
    `;
    modalBack.classList.remove('hidden');
    document.getElementById('p2CloseModal').onclick = () => modalBack.classList.add('hidden');

    const typeSel = document.getElementById('p2ReqType');
    const p2OcHrs = document.getElementById('p2OcHrs');
    const p2OcPrev = document.getElementById('p2OcPreview');
    p2OcHrs.oninput = () => {
      const v = parseFloat(p2OcHrs.value) || 0;
      p2OcPrev.textContent = `${v.toFixed(2)}h × 1.5 = ${(Math.round((v * 1.5 + Number.EPSILON) * 100) / 100).toFixed(2)}h OT`;
    };
    typeSel.onchange = () => {
      const isAl = typeSel.value === 'AL_SUGGESTION';
      const isOc = typeSel.value === 'ONCALL_HOURS';
      document.getElementById('p2AlFields').classList.toggle('hidden', !isAl);
      document.getElementById('p2EddFields').classList.toggle('hidden', isAl || isOc);
      document.getElementById('p2OcFields').classList.toggle('hidden', !isOc);
    };

    document.getElementById('p2LeaveReqForm').onsubmit = async (e) => {
      e.preventDefault();
      const isAl = typeSel.value === 'AL_SUGGESTION';
      const isOc = typeSel.value === 'ONCALL_HOURS';
      const resp = await fetch('/api/staff-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: typeSel.value,
          startDate: isAl ? document.getElementById('p2AlStart').value : null,
          returnDate: isAl ? document.getElementById('p2AlReturn').value : null,
          eddDate: !isAl && !isOc ? document.getElementById('p2EddDate').value : null,
          dutyDate: isOc ? document.getElementById('p2OcDate').value : null,
          oncallCode: isOc ? document.getElementById('p2OcCode').value : null,
          actualHours: isOc ? parseFloat(document.getElementById('p2OcHrs').value) : null,
          note: document.getElementById('p2ReqNote').value,
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        document.getElementById('p2ReqAlert').innerHTML = `<div style="color:#b71c1c;margin-bottom:8px">${esc(err.error || 'Error')}</div>`;
        return;
      }
      openLeaveRequestModal();
    };
  }
  btnReqLeave.onclick = openLeaveRequestModal;

  let saveTimer = null;
  let dirty = false;
  let editSeq = 0; // edits made while a save is on its way must still count as unsaved
  let loading = false;
  let saving = false;
  // When the server cannot be reached (or answers 5xx while another server takes over),
  // keep the edit and retry by itself: 3s, 6s, 12s ... up to every 30s.
  let retryTimer = null;
  let retryDelay = 3000;

  function queueRetry() {
    try {
      localStorage.setItem(`p2_offline_pending_${ctx.wardId}`, JSON.stringify(state));
    } catch {}
    syncStatus.textContent = 'DB Sync: Reconnecting… (your changes are kept)';
    syncStatus.style.background = '#e65100';
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = setTimeout(pushToServer, retryDelay);
    retryDelay = Math.min(retryDelay * 2, 30000);
  }

  async function pushToServer() {
    if (!ctx.canEdit || saving || typeof state === 'undefined') return;
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    saving = true;
    const sentSeq = editSeq;
    syncStatus.textContent = 'DB Sync: Saving...';
    try {
      const resp = await fetch(`/api/wards/${ctx.wardId}/state`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state, baseVersion: serverVersion }),
      });
      if (resp.status === 409) {
        // Someone else changed this ward (e.g. a leave was approved). Never overwrite their change.
        dirty = false;
        syncStatus.textContent = 'DB Sync: Newer version found';
        syncStatus.style.background = '#b71c1c';
        alert(
          isAr()
            ? 'تم تعديل جدول هذا القسم من مكان آخر (مثل اعتماد إجازة). سيتم تحميل أحدث نسخة الآن — يرجى إعادة إدخال آخر تعديل.'
            : 'This ward rota was changed elsewhere (e.g. a leave approval). The latest copy will load now — please re-enter your last change.'
        );
        location.reload();
        return;
      }
      if (resp.status === 422) {
        // The server refused this change (e.g. removing a nurse who is covering elsewhere).
        const err = await resp.json().catch(() => ({}));
        dirty = false;
        alert(err.error || 'Not saved');
        await reloadState();
      } else if (resp.status >= 500) {
        // another server is taking over: keep the edit and retry
        queueRetry();
      } else if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        syncStatus.textContent = `Save Error: ${err.error || resp.status}`;
        syncStatus.style.background = '#b71c1c';
      } else {
        const saved = await resp.json().catch(() => ({}));
        if (saved.state?.updatedAt) serverVersion = saved.state.updatedAt;
        takeCarriedPo(saved.state);
        dirty = editSeq !== sentSeq;
        retryDelay = 3000;
        try {
          localStorage.removeItem(`p2_offline_pending_${ctx.wardId}`);
        } catch {}
        syncStatus.textContent = `DB Synced (${new Date().toLocaleTimeString('en-GB')})`;
        syncStatus.style.background = 'rgba(46,125,50,.85)';
      }
    } catch {
      queueRetry();
    } finally {
      saving = false;
    }
    if (dirty && !retryTimer) {
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(pushToServer, 900);
    } else if (!dirty) provisionAccounts();
  }

  // Sends unsaved edits now; true when the server has everything.
  async function flush() {
    if (!ctx.canEdit) return true;
    if (saveTimer) clearTimeout(saveTimer);
    for (let i = 0; saving && i < 100; i++) await new Promise((r) => setTimeout(r, 100));
    if (dirty) await pushToServer();
    return !dirty;
  }

  // The server opens a transferred nurse's first period with the PO balance of the Staff No.
  function takeCarriedPo(saved) {
    let changed = false;
    for (const [n, p] of Object.entries(saved?.periods || {})) {
      for (const [id, rec] of Object.entries(p.duty || {})) {
        const mine = state.periods[n]?.duty?.[id];
        if (rec.oldPoOverride !== undefined && mine && mine.oldPoOverride === undefined && !(id in knownPo)) {
          mine.oldPoOverride = rec.oldPoOverride;
          changed = true;
        }
      }
    }
    if (changed) renderPeriodSoon();
  }
  let knownPo = {}; // nurses already on the rota when it was loaded: their opening PO is theirs to edit

  const editing = () => !!document.activeElement?.closest?.('#rotaBody, .staff-panel') && document.activeElement.matches('input, select');
  const renderPeriodSoon = () => { if (!editing() && typeof renderCurrentView === 'function') renderCurrentView(); };

  // Loads the server copy into the page, staying on the same period.
  async function reloadState() {
    const resp = await fetch(`/api/wards/${ctx.wardId}/state`);
    if (!resp.ok) return;
    const data = (await resp.json()).state;
    const { currentPeriod, viewingTab } = state;
    showCatalogInstitution(data);
    loading = true;
    try {
      serverVersion = data.updatedAt || null;
      knownPo = Object.fromEntries((data.masterStaff || []).map((m) => [m.id, true]));
      state = data;
      const lang = LANG;
      window.init(true);
      LANG = lang;
      state.currentPeriod = currentPeriod;
      state.viewingTab = viewingTab;
      UNDO_STACK = []; REDO_STACK = []; lastBulk = null;
      updateUndoButtons();
      renderTabs();
      renderCurrentView();
      applyViewMode(viewMode);
    } finally {
      loading = false;
    }
  }

  // Picks up coverings, host shifts and approvals made elsewhere, without a page refresh.
  async function pollServer() {
    if (document.hidden || dirty || saving || editing() || !modalBack.classList.contains('hidden')) return;
    const asked = serverVersion;
    const resp = await fetch(`/api/coverings/ward/${ctx.wardId}`).catch(() => null);
    if (!resp?.ok) return;
    const j = await resp.json();
    if (dirty || saving || editing() || asked !== serverVersion || !modalBack.classList.contains('hidden')) return;
    if (j.version !== serverVersion) return void reloadState();
    if (JSON.stringify([j.coverings, j.hosted]) === JSON.stringify([state.coverings, state.hosted])) return;
    state.coverings = j.coverings;
    state.hosted = j.hosted;
    renderCurrentView();
  }

  // Opens login accounts for nurses just entered. Waits until typing in the staff list has ended,
  // so a half-typed Staff No. never gets an account.
  let provisioned = null;
  const staffKey = () => JSON.stringify((state.masterStaff || []).map((m) => [m.id, m.stno, m.name]));
  async function provisionAccounts() {
    if (!ctx.canEdit || dirty || saving || document.activeElement?.closest?.('#staffTbody')) return;
    const key = staffKey();
    if (key === provisioned) return;
    provisioned = key;
    const resp = await fetch(`/api/wards/${ctx.wardId}/provision-accounts`, { method: 'POST' }).catch(() => null);
    if (!resp?.ok) {
      provisioned = null;
      return;
    }
    const j = await resp.json();
    if (j.created.length) {
      showToast(isAr()
        ? `فُتح ${j.created.length} حساب دخول: الرقم الوظيفي هو اسم المستخدم وكلمة المرور الأولى، لمدة 7 أيام`
        : `${j.created.length} login account(s) opened: Staff Number is the username and first password, for 7 days`);
    }
  }

  // Many nurses at once: one per line, Staff Number and name in any order, with an optional designation.
  function openPasteList() {
    const ar = isAr();
    const box = openModal(ar ? 'إضافة قائمة موظفين' : 'Add a list of staff');
    box.innerHTML = `
      <label class="p2-field">${ar ? 'موظف في كل سطر: الرقم الوظيفي ثم الاسم، ويمكن إضافة المسمى (مثل SN). يمكن اللصق من Excel.' : 'One person per line: Staff Number, then name, with an optional designation (e.g. SN). You can paste from Excel.'}
        <textarea id="p2ListText" rows="10" dir="auto" style="text-transform:none"></textarea></label>
      <div id="p2ListMsg" role="alert"></div>
      <button type="button" class="btn btn-success" id="p2ListAdd">${ar ? 'إضافة إلى الجدول' : 'Add to the rota'}</button>`;
    document.getElementById('p2ListAdd').onclick = () => {
      const have = new Set(state.masterStaff.map((m) => (m.stno || '').trim().toLowerCase()));
      const people = [], bad = [];
      for (const raw of document.getElementById('p2ListText').value.split('\n')) {
        const line = raw.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
        if (!line) continue;
        const stno = line.match(/(?<!\d)\d{4,8}(?!\d)/)?.[0];
        let rest = line.replace(stno || '', ' ').split(/[\t,;،|]+/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
        const des = rest.length > 1 ? rest.find((x) => /^[A-Z]{2,6}$/.test(x)) : undefined;
        rest = rest.filter((x) => x !== des);
        const name = rest.sort((a, b) => b.length - a.length)[0];
        if (!stno || !name || have.has(stno)) { bad.push(line); continue; }
        have.add(stno);
        people.push({ stno, name, des: des || 'SN' });
      }
      const n = state.currentPeriod;
      for (const x of people) {
        const id = state.nextStaffId++;
        state.masterStaff.push({ id, ...x, cat: 'nurse', alStart: '', alReturn: '', leaves: [] });
        for (const [k, p] of Object.entries(state.periods)) {
          p.activeMap = p.activeMap || {};
          p.activeMap[id] = Number(k) === n;
          if (!p.locked) { syncUnlockedPeriodStaff(Number(k)); ensureDutyRecords(Number(k)); }
        }
      }
      if (people.length) {
        saveToStorage(true);
        renderPeriod(n);
      }
      if (!bad.length) return void closeModal();
      document.getElementById('p2ListText').value = bad.join('\n');
      document.getElementById('p2ListMsg').innerHTML = `<p class="p2-warn">${people.length} ${ar ? 'أضيفوا. الأسطر الباقية لم تُضف: ينقصها رقم أو اسم، أو الرقم موجود في الجدول.' : 'added. The lines left were not added: Staff Number or name missing, or already on the rota.'}</p>`;
    };
  }

  window.addEventListener('online', () => {
    if (ctx.canEdit && localStorage.getItem(`p2_offline_pending_${ctx.wardId}`)) {
      localStorage.removeItem(`p2_offline_pending_${ctx.wardId}`);
      pushToServer();
    }
  });

  saveNowBtn.addEventListener('click', () => {
    if (saveTimer) clearTimeout(saveTimer);
    pushToServer();
  });

  // Phase 1 only knows its built-in institution list. Add this ward's catalog institution when it is
  // missing there (renamed in the catalog, or custom), so it shows by name in both languages instead of
  // the first hospital of the Wilayat or "Other". Display only: saves never send the institution back.
  function showCatalogInstitution(st) {
    try {
      const list = DHOFAR_INSTITUTIONS[st.wilayatKey];
      if (!list || !ctx.instNameEn) return;
      if (!list.some((i) => i.en === ctx.instNameEn)) list.push({ en: ctx.instNameEn, ar: ctx.instNameAr || ctx.instNameEn });
      st.instKey = ctx.instNameEn;
      st.instCustom = '';
    } catch {
      /* Phase 1 list not available: keep its own fallback */
    }
  }

  async function hydrateFromDatabase() {
    document.body.prepend(bar);
    document.body.append(modalBack);
    if (!ctx.canReset) {
      document.getElementById('btnReset')?.remove();
      window.resetAllData = () => {};
    }
    window.P2Cover.install(ctx, { open: openModal, close: closeModal, esc, flush, reload: reloadState, mode: () => viewMode });
    if (ctx.user.tier === 3) window.P2Alerts.start({ before: flush, after: reloadState });
    try {
      const resp = await fetch(`/api/wards/${ctx.wardId}/state`);
      if (!resp.ok) throw new Error('Failed to load ward state');
      const data = await resp.json();
      if (data && data.state) {
        showCatalogInstitution(data.state);
        serverVersion = data.state.updatedAt || null;
        knownPo = Object.fromEntries((data.state.masterStaff || []).map((m) => [m.id, true]));
        localStorage.setItem('SmartDutyRota_v22_Data', JSON.stringify(data.state));
        if (typeof window.init === 'function') {
          state = data.state;
          LANG = data.state.lang || 'ar';
          window.init(true);
        }
        syncStatus.textContent = ctx.canEdit ? 'DB Loaded · Live Sync On' : 'DB Loaded · Read-Only';
      }
    } catch {
      syncStatus.textContent = 'Error loading DB state';
      syncStatus.style.background = '#b71c1c';
    }

    ['wilayatSelect', 'instSelect', 'deptName'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.disabled = true;
    });

    applyViewMode(viewMode);

    if (typeof window.renderPeriod === 'function') {
      const origRender = window.renderPeriod;
      window.renderPeriod = function () {
        origRender.apply(this, arguments);
        if (viewMode === 'clear' || !ctx.canEdit) {
          document.querySelectorAll('#rotaBody input, #rotaBody select').forEach((el) => {
            el.disabled = true;
          });
        }
      };
    }

    setInterval(pollServer, 20000);

    if (!ctx.canEdit) return;

    const addBtn = document.getElementById('btnAddStaff');
    if (addBtn) {
      btnPaste = document.createElement('button');
      btnPaste.id = 'p2BtnPaste';
      btnPaste.type = 'button';
      btnPaste.className = 'btn btn-sm btn-outline';
      btnPaste.onclick = openPasteList;
      addBtn.after(btnPaste);
      updateBarTexts();
    }
    document.getElementById('staffTbody')?.addEventListener('focusout', () => setTimeout(provisionAccounts, 1500));

    if (typeof window.saveToStorage === 'function') {
      const origSave = window.saveToStorage;
      window.saveToStorage = function () {
        origSave.apply(this, arguments);
        if (loading) return;
        dirty = true;
        editSeq++;
        syncStatus.textContent = 'DB Sync: Pending...';
        syncStatus.style.background = 'rgba(230,81,0,.85)';
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(pushToServer, 900);
      };
    }

    window.addEventListener('beforeunload', (e) => {
      if (!dirty || typeof state === 'undefined') return;
      // Best effort (keepalive bodies cap at 64 KB); the browser prompt below covers larger rotas.
      fetch(`/api/wards/${ctx.wardId}/state`, {
        method: 'PUT',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state, baseVersion: serverVersion }),
      }).catch(() => {});
      e.preventDefault();
      e.returnValue = '';
    });

    provisionAccounts(); // a list typed just before the page was closed

    // Double-click any On-Call duty cell in Full Mode to set/adjust actual call-in hours (1.5x)
    const rotaBody = document.getElementById('rotaBody');
    if (rotaBody) {
      rotaBody.addEventListener('dblclick', (e) => {
        if (viewMode !== 'full' || !ctx.canEdit) return;
        const td = e.target.closest('td.duty-cell');
        if (!td) return;
        const inp = td.querySelector('input');
        if (!inp || inp.readOnly || inp.disabled || td.classList.contains('td-cov')) return;
        const codes = window.CODES || {};
        const parser = window.parseDutyCell;
        if (typeof parser !== 'function') return;
        const parsed = parser(inp.value);
        const baseCode = parsed.valid && parsed.baseCode && codes[parsed.baseCode]?.onCall ? parsed.baseCode : 'MNC';
        const meta = codes[baseCode] || { h: 7, hr: 5, en: baseCode, ar: baseCode };
        const ar = isAr();

        document.getElementById('p2ModalBox').innerHTML = `
          <div class="p2-modal-head">
            <h3>${ar ? '📞 تسجيل ساعات الاستدعاء الفعلية (1.5×)' : '📞 Record Actual On-Call Hours (1.5×)'}</h3>
            <button type="button" class="btn btn-sm btn-outline" id="p2CloseModal">✕</button>
          </div>
          <form id="p2CellOcForm">
            <label class="p2-field">${ar ? 'رمز الاستدعاء' : 'On-Call Code'}
              <select id="p2CellOcCode">
                ${Object.entries(codes)
                  .filter(([, v]) => v.onCall)
                  .map(([k, v]) => `<option value="${esc(k)}" ${k === baseCode ? 'selected' : ''}>${esc(k)} — ${esc(ar ? v.ar : v.en)}</option>`)
                  .join('')}
              </select>
            </label>
            <label class="p2-field">${ar ? 'ساعات الحضور الفعلية (0 لمسح الاستدعاء)' : 'Actual Hours Spent (0 = base shift only)'}
              <input type="number" id="p2CellOcHrs" step="0.25" min="0" max="24" value="${parsed.valid ? parsed.callActualHrs : 1}" />
            </label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
              ${[0, 0.5, 1, 1.5, 2, 3]
                .map((h) => `<button type="button" class="btn btn-sm btn-outline" data-qhrs="${h}">${h}h</button>`)
                .join('')}
            </div>
            <div id="p2CellOcPrev" style="font-size:12.5px;color:#0d47a1;font-weight:700;margin-bottom:10px"></div>
            <button type="submit" class="btn btn-success">${ar ? 'تطبيق على الخلية' : 'Apply to Cell'}</button>
          </form>
        `;
        modalBack.classList.remove('hidden');
        document.getElementById('p2CloseModal').onclick = () => modalBack.classList.add('hidden');
        const cSel = document.getElementById('p2CellOcCode');
        const hInp = document.getElementById('p2CellOcHrs');
        const prev = document.getElementById('p2CellOcPrev');
        const updPrev = () => {
          const codeMeta = codes[cSel.value] || meta;
          const x = Math.max(0, Math.min(24, parseFloat(hInp.value) || 0));
          const cr = Math.round((x * 1.5 + Number.EPSILON) * 100) / 100;
          prev.textContent = `${cSel.value}${x > 0 ? ':' + x : ''} → Base ${codeMeta.h}h${codeMeta.hr !== undefined && codeMeta.hr !== codeMeta.h ? `/R:${codeMeta.hr}h` : ''} + ${cr}h (1.5×)`;
        };
        cSel.onchange = updPrev;
        hInp.oninput = updPrev;
        document.querySelectorAll('[data-qhrs]').forEach((b) => {
          b.onclick = () => {
            hInp.value = b.dataset.qhrs;
            updPrev();
          };
        });
        updPrev();
        document.getElementById('p2CellOcForm').onsubmit = (ev) => {
          ev.preventDefault();
          const x = Math.round((Math.max(0, Math.min(24, parseFloat(hInp.value) || 0)) + Number.EPSILON) * 100) / 100;
          inp.value = x > 0 ? `${cSel.value}:${x}` : cSel.value;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          modalBack.classList.add('hidden');
        };
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(hydrateFromDatabase, 50));
  } else {
    setTimeout(hydrateFromDatabase, 50);
  }
})();
