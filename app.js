const state = {
  lang: localStorage.getItem('p2_lang') || 'ar',
  theme: localStorage.getItem('dhofar_theme') || 'light',
  user: null,
  wilayats: [],
  institutions: [],
  codes: null,
  period: 1,
  t1Wilayat: '',
  mapStyle: 'auto',
  mapMode: 'status',
  mapStatusFilter: 'all',
  activeMap: null,
  alertFilter: 'all',
  resetBanner: '',
  t1Tab: 'analytics',
  t2Tab: 'analytics',
  t3Tab: 'overview',
};

const I18N = {
  ar: {
    brandTitle: 'جدول المناوبات الذكي — المديرية العامة للخدمات الصحية بمحافظة ظفار',
    brandSub: 'وزارة الصحة — سلطنة عمان (المرحلة الثانية)',
    langBtn: 'English',
    codesBtn: '📘 الرموز',
    themeDark: '🌙 داكن',
    themeLight: '☀️ فاتح',
    profile: 'الحساب والبصمة',
    roleReqBtn: 'طلب ترقية دور',
    logout: 'خروج',
    loginTab: 'تسجيل الدخول',
    regTab: 'تسجيل ممرض/موظف جديد',
    identifier: 'الرقم الوظيفي أو البريد الإلكتروني',
    password: 'كلمة المرور',
    totp: 'رمز المصادقة الثنائية (إن وجد)',
    fullName: 'الاسم الكامل',
    staffNo: 'الرقم الوظيفي',
    emailOpt: 'البريد الإلكتروني (اختياري)',
    passOpt: 'كلمة المرور (6 أحرف على الأقل، ولا تكون الرقم الوظيفي)',
    wilayat: 'الولاية',
    inst: 'المؤسسة الصحية',
    ward: 'الجناح / القسم',
    signIn: 'دخول',
    bioSignIn: '👆 الدخول ببصمة الهاتف / الوجه (الافتراضي)',
    forgotLink: 'نسيت كلمة المرور؟ اطلب إعادة التعيين من المسؤول المباشر',
    firstTimeHint: 'أول مرة؟ يُفتح حسابك عندما يضيفك مسؤول الجناح إلى الجدول. ادخل برقمك الوظيفي اسماً وكلمة مرور، ثم اختر كلمة مرور جديدة.',
    register: 'إنشاء حساب موظف (الفئة 4)',
    tierNames: {
      1: 'الفئة 1: رئيس قسم التمريض — المديرية',
      2: 'الفئة 2: منسق المؤسسة الصحية',
      3: 'الفئة 3: مسؤول الجناح / القسم',
      4: 'الفئة 4: ممرض / موظف',
    },
    period: 'الفترة',
    clearView: '👁️ عرض مبسط (Clear View)',
    fullMode: '🛠️ الوضع الكامل (Full Mode)',
    openRota: 'فتح جدول المناوبات الكامل',
    inspectRota: 'معاينة الجدول (قراءة)',
    importJson: 'استيراد نسخة Phase 1 JSON',
    exportJson: 'تصدير JSON',
    createWard: 'إضافة جناح / قسم',
    approve: 'موافقة',
    deny: 'رفض',
    denyResubmit: 'إرجاع للتعديل وإعادة التقديم',
    pending: 'قيد الانتظار',
    approved: 'معتمد',
    deniedResubmit: 'مرفوض — يتطلب تعديل',
    denied: 'مرفوض',
    resetToStaffNo: 'إعادة فتح الحساب',
    activateLogin: 'فتح الحساب',
  },
  en: {
    brandTitle: 'Dhofar Smart Duty Rota — Directorate General of Health Services',
    brandSub: 'Ministry of Health — Sultanate of Oman (Phase 2)',
    langBtn: 'العربية',
    codesBtn: '📘 Codes',
    themeDark: '🌙 Dark',
    themeLight: '☀️ Light',
    profile: 'Account & Biometrics',
    roleReqBtn: 'Request Role Upgrade',
    logout: 'Logout',
    loginTab: 'Sign In',
    regTab: 'Register Staff Nurse',
    identifier: 'Staff Number or Email',
    password: 'Password',
    totp: 'Authenticator Code (if enabled)',
    fullName: 'Full Name',
    staffNo: 'Staff Number',
    emailOpt: 'Email (optional)',
    passOpt: 'Password (at least 6 characters, not your Staff Number)',
    wilayat: 'Wilayat',
    inst: 'Health Institution',
    ward: 'Ward / Department',
    signIn: 'Sign In',
    bioSignIn: '👆 Sign In with Phone Biometrics (Default)',
    forgotLink: 'Forgot Password? Request Immediate Supervisor Reset',
    firstTimeHint: 'First time? Your account opens when your Ward In-Charge adds you to the rota. Sign in with your Staff Number as both username and password, then choose a new password.',
    register: 'Register Staff Account (Tier 4)',
    tierNames: {
      1: 'Tier 1: Head of Nursing — Directorate',
      2: 'Tier 2: Institution Coordinator',
      3: 'Tier 3: Ward Nurse In-Charge',
      4: 'Tier 4: Staff Nurse / Staff',
    },
    period: 'Period',
    clearView: '👁️ Clear View',
    fullMode: '🛠️ Full Mode',
    openRota: 'Open Live Ward Rota',
    inspectRota: 'Inspect Rota (Read-Only)',
    importJson: 'Import Phase 1 JSON',
    exportJson: 'Export JSON',
    createWard: 'Create Ward',
    approve: 'Approve',
    deny: 'Deny',
    denyResubmit: 'Return for Resubmission',
    pending: 'Pending',
    approved: 'Approved',
    deniedResubmit: 'Denied — Resubmit Needed',
    denied: 'Denied',
    resetToStaffNo: 'Reopen account',
    activateLogin: 'Open account',
  },
};

function t(key) {
  return I18N[state.lang][key] ?? key;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Lost-hours bars share the status colours of the Staffing Overview.
const LOST_SEGS = [['AL', 'var(--st-annual)'], ['SL', 'var(--st-sick)'], ['EL', 'var(--st-other)'], ['ML', 'var(--st-maternity)'], ['OTHER', 'var(--st-off)']];
const LOST_LABELS = { AL: ['Annual (AL)', 'سنوية (AL)'], SL: ['Sick (SL)', 'مرضية (SL)'], EL: ['Emergency (EL)', 'طارئة (EL)'], ML: ['Maternity (ML)', 'أمومة (ML)'], OTHER: ['Other leave', 'إجازات أخرى'] };

function tx(en, ar) {
  return esc(state.lang === 'ar' ? ar : en);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
  });
  const ct = res.headers.get('content-type') || '';
  const data = ct.includes('application/json') ? await res.json().catch(() => ({})) : await res.text();
  if (!res.ok) {
    const msg = (data && data.error) || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.data = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

function applyAppearance() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.theme;
  document.getElementById('brandTitle').textContent = t('brandTitle');
  document.getElementById('brandSub').textContent = t('brandSub');
  document.getElementById('btnCodesTop').textContent = t('codesBtn');
  document.getElementById('btnTheme').textContent = state.theme === 'dark' ? t('themeLight') : t('themeDark');
  document.getElementById('btnLang').textContent = t('langBtn');
  document.getElementById('btnProfile').textContent = t('profile');
  document.getElementById('btnRoleReq').textContent = t('roleReqBtn');
  document.getElementById('btnLogout').textContent = t('logout');
}

function showModal(html) {
  const root = document.getElementById('modalRoot');
  document.getElementById('modalBox').innerHTML = html;
  root.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalRoot').classList.add('hidden');
}

document.getElementById('modalRoot').addEventListener('click', (e) => {
  if (e.target.id === 'modalRoot') closeModal();
});

function statusPill(status) {
  if (status === 'approved' || status === 'completed') return `<span class="pill pill-approved">${esc(t('approved'))}</span>`;
  if (status === 'denied_resubmit') return `<span class="pill pill-denied">${esc(t('deniedResubmit'))}</span>`;
  if (status === 'denied' || status === 'dismissed') return `<span class="pill pill-denied">${esc(t('denied'))}</span>`;
  return `<span class="pill pill-pending">${esc(t('pending'))}</span>`;
}

const passwordStatusPill = (s) => (s === 'dismissed' ? `<span class="pill pill-denied">${tx('Rejected', 'مرفوض')}</span>` : statusPill(s));

function periodSelectHtml(id = 'periodSel') {
  let opts = '';
  for (let i = 1; i <= 13; i++) {
    opts += `<option value="${i}" ${state.period === i ? 'selected' : ''}>${t('period')} ${i}</option>`;
  }
  return `<select id="${id}" style="width:auto;margin:0">${opts}</select>`;
}

async function loadCatalog() {
  const [wRes, iRes, cRes] = await Promise.all([
    api('/api/catalog/wilayats'),
    api('/api/catalog/institutions'),
    api('/api/catalog/codes'),
  ]);
  state.wilayats = wRes.wilayats || [];
  state.institutions = iRes.institutions || [];
  state.codes = cRes.codes || {};
}

function openCodesModal() {
  const groups = {};
  for (const [code, meta] of Object.entries(state.codes || {})) {
    const cat = meta.c || 'Other';
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push({ code, ...meta });
  }
  showModal(`
    <div class="card-header">
      <h3 class="card-title">${esc(t('codesBtn'))} — ${state.lang === 'ar' ? 'رموز الدوام والإجازات' : 'Official MoH Duty & Leave Codes'}</h3>
      <button class="btn btn-sm btn-outline" id="btnCloseCodes" type="button">✕</button>
    </div>
    <div class="alert alert-info" style="font-size:12.5px">
      ${
        state.lang === 'ar'
          ? '<b>ساعات الاستدعاء (1.5×):</b> للرموز التي تدعم الاستدعاء (<code>MNC, MAC, APC, AAC, ENC, EAC, OC, AMC, MC</code>)، يمكنك كتابة <code>CODE:hrs</code> مباشرة مثل <code>MNC:2</code> = 7س صباحي (5س رمضان) + 2×1.5 = 3س إضافي (الإجمالي 10س).'
          : '<b>On-Call Hours (1.5×):</b> For on-call capable codes (<code>MNC, MAC, APC, AAC, ENC, EAC, OC, AMC, MC</code>), type <code>CODE:hrs</code> e.g. <code>MNC:2</code> = 7h base (5h Ramadan) + 2×1.5 = 3h OT (10h total).'
      }
    </div>
    ${Object.entries(groups)
      .map(
        ([cat, items]) => `
        <h4 style="margin:12px 0 4px">${esc(cat)}</h4>
        <div class="codes-grid">
          ${items
            .map(
              (item) => `<div class="code-card">
                <b>${esc(item.code)}</b> ${(item.h || item.onCall) ? `(${item.h}h${item.hr !== undefined && item.hr !== item.h ? ` / R:${item.hr}h` : ''}${item.onCall ? ' + 1.5× Call' : ''})` : ''}
                <div>${esc(state.lang === 'ar' ? item.ar : item.en)}</div>
              </div>`
            )
            .join('')}
        </div>`
      )
      .join('')}
  `);
  document.getElementById('btnCloseCodes').onclick = closeModal;
}

async function registerPasskeyOnThisDevice(alertTargetEl) {
  if (!window.SimpleWebAuthnBrowser || !window.PublicKeyCredential) {
    alertTargetEl.innerHTML = `<div class="alert alert-err">Your browser does not support WebAuthn Biometrics.</div>`;
    return false;
  }
  try {
    const optRes = await api('/api/auth/webauthn/register/options', { method: 'POST', body: JSON.stringify({}) });
    const attResp = await window.SimpleWebAuthnBrowser.startRegistration({ optionsJSON: optRes.options });
    const devName = navigator.userAgent.includes('Android')
      ? 'Android Biometric'
      : navigator.userAgent.includes('iPhone') || navigator.userAgent.includes('iPad')
      ? 'iPhone / iPad Face ID'
      : 'Device Passkey';
    await api('/api/auth/webauthn/register/verify', {
      method: 'POST',
      body: JSON.stringify({ response: attResp, deviceName: devName }),
    });
    localStorage.setItem('p2_bio_default', '1');
    alertTargetEl.innerHTML = `<div class="alert alert-ok">Phone Biometrics enabled! Next time tap "Sign In with Phone Biometrics".</div>`;
    return true;
  } catch (err) {
    alertTargetEl.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    return false;
  }
}

async function signInWithBiometrics(identifier, alertEl) {
  alertEl.innerHTML = '';
  if (!window.SimpleWebAuthnBrowser || !window.PublicKeyCredential) {
    alertEl.innerHTML = `<div class="alert alert-err">Biometrics are not supported in this browser.</div>`;
    return;
  }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(location.hostname)) {
    const localhostUrl = `${location.protocol}//localhost${location.port ? ':' + location.port : ''}${location.pathname}`;
    alertEl.innerHTML = `<div class="alert alert-info">Browser biometrics require a domain or <b>localhost</b> rather than raw IP <code>${esc(location.hostname)}</code>. <a href="${esc(localhostUrl)}">Switch to ${esc(localhostUrl)}</a></div>`;
    return;
  }
  try {
    const optRes = await api('/api/auth/webauthn/login/options', {
      method: 'POST',
      body: JSON.stringify({ identifier: identifier || '' }),
    });
    const asseResp = await window.SimpleWebAuthnBrowser.startAuthentication({ optionsJSON: optRes.options });
    const ver = await api('/api/auth/webauthn/login/verify', {
      method: 'POST',
      body: JSON.stringify({ challengeId: optRes.challengeId, response: asseResp }),
    });
    state.user = ver.user;
    if (maybeRedirectToClearRota(state.user, { force: true })) return;
    renderApp();
  } catch (err) {
    alertEl.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
  }
}

function openForgotModal(prefillId = '') {
  showModal(`
    <h3 class="card-title" style="margin-bottom:8px">${esc(t('forgotLink'))}</h3>
    <p style="font-size:13px">${
      state.lang === 'ar'
        ? 'أدخل رقمك الوظيفي أو بريدك الإلكتروني ليصل طلبك إلى مسؤولك المباشر (مسؤول الجناح / منسق المؤسسة / رئيس قسم التمريض)، فيعيد فتح حسابك لتدخل برقمك الوظيفي كلمةَ مرور.'
        : 'Enter your Staff Number or Email to notify your immediate supervisor (Ward In-Charge / Institution Coordinator / Directorate). They will reopen your account so you can sign in with your Staff Number as the password.'
    }</p>
    <div id="fgMsg"></div>
    <form id="fgForm">
      <label class="field">${esc(t('identifier'))}<input type="text" id="fgId" value="${esc(prefillId)}" required /></label>
      <label class="field">Note (optional)<input type="text" id="fgNote" placeholder="e.g. Changed phone / forgot password" /></label>
      <div class="row-inline">
        <button class="btn btn-warn" type="submit">Send Reset Request</button>
        <button class="btn btn-outline" id="fgClose" type="button">Cancel</button>
      </div>
    </form>
  `);
  document.getElementById('fgClose').onclick = closeModal;
  const sentId = localStorage.getItem('p2_reset_request');
  if (sentId) {
    api(`/api/auth/forgot-password/${encodeURIComponent(sentId)}`)
      .then((r) => {
        const el = document.getElementById('fgMsg');
        if (el && !el.innerHTML) el.innerHTML = `<div class="alert alert-info">${tx('Your last request', 'طلبك الأخير')} (${new Date(r.created_at).toLocaleString(state.lang === 'ar' ? 'ar-OM' : 'en-GB')}): ${passwordStatusPill(r.status)}</div>`;
      })
      .catch(() => localStorage.removeItem('p2_reset_request'));
  }
  document.getElementById('fgForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      const r = await api('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({
          identifier: document.getElementById('fgId').value,
          note: document.getElementById('fgNote').value,
        }),
      });
      if (r.requestId) localStorage.setItem('p2_reset_request', r.requestId);
      document.getElementById('fgMsg').innerHTML = `<div class="alert alert-ok">${
        r.alreadyPending
          ? tx('Your earlier request is still pending with your supervisor.', 'طلبك السابق ما زال معلقاً لدى مسؤولك المباشر.')
          : tx(
              `Request sent to your <b>${esc(r.targetHierarchy)}</b>. They will check with you first. Once approved, sign in with your Staff Number as both username and password, then choose a new password. Open this window again to see the status.`,
              'أُرسل طلبك إلى مسؤولك المباشر، وسيتأكد منك أولاً. بعد الموافقة ادخل برقمك الوظيفي اسماً وكلمة مرور ثم اختر كلمة مرور جديدة. افتح هذه النافذة مرة أخرى لمعرفة حالة الطلب.'
            )
      }</div>`;
    } catch (err) {
      document.getElementById('fgMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };
}

function renderAuthView() {
  const root = document.getElementById('appRoot');
  root.innerHTML = `
    <div class="auth-wrap">
      <div class="card">
        <div class="tabs">
          <button class="tab-btn active" id="tabLogin">${esc(t('loginTab'))}</button>
          <button class="tab-btn" id="tabReg">${esc(t('regTab'))}</button>
        </div>
        <div id="authAlert"></div>
        <button class="btn btn-biometric" type="button" id="btnBioLogin" style="margin-top:0">${esc(t('bioSignIn'))}</button>
        <div class="auth-divider"><span>${state.lang === 'ar' ? 'أو باستخدام الرقم الوظيفي وكلمة المرور' : 'or use Staff Number & Password'}</span></div>
        <form id="loginForm" autocomplete="on">
          <div class="alert alert-info" style="font-size:12px">${esc(t('firstTimeHint'))}</div>
          <label class="field">${esc(t('identifier'))}
            <input type="text" name="username" id="loginEmail" autocomplete="username webauthn" required />
          </label>
          <label class="field">${esc(t('password'))}
            <input type="password" name="password" id="loginPass" autocomplete="current-password" required />
          </label>
          <label class="field hidden" id="totpWrap">${esc(t('totp'))}<input type="text" id="loginTotp" inputmode="numeric" /></label>
          <button class="btn btn-outline" type="submit" style="width:100%">${esc(t('signIn'))}</button>
          <div style="text-align:center;margin-top:12px">
            <a href="#" id="lnkForgot" style="font-size:12.5px;color:var(--primary)">${esc(t('forgotLink'))}</a>
          </div>
        </form>
        <form id="regForm" class="hidden" autocomplete="on">
          <label class="field">${esc(t('staffNo'))}<input type="text" id="regStaffNo" name="username" autocomplete="username" placeholder="e.g. 12345" required /></label>
          <label class="field">${esc(t('fullName'))}<input type="text" id="regName" required /></label>
          <label class="field">${esc(t('wilayat'))}<select id="regWilayat"></select></label>
          <label class="field">${esc(t('inst'))}<select id="regInst" required></select></label>
          <label class="field">${esc(t('ward'))}<select id="regWard"><option value="">-- Optional / Assign later --</option></select></label>
          <label class="field">${esc(t('emailOpt'))}<input type="email" id="regEmail" /></label>
          <label class="field">${esc(t('passOpt'))}<input type="password" id="regPass" autocomplete="new-password" required minlength="6" /></label>
          <button class="btn btn-ok" type="submit" style="width:100%">${esc(t('register'))}</button>
        </form>
      </div>
    </div>`;

  const wSel = document.getElementById('regWilayat');
  const iSel = document.getElementById('regInst');
  const wdSel = document.getElementById('regWard');

  wSel.innerHTML = state.wilayats
    .map((w) => `<option value="${esc(w.key)}">${esc(state.lang === 'ar' ? w.name_ar : w.name_en)}</option>`)
    .join('');

  async function fillInstitutions() {
    const wk = wSel.value;
    const list = state.institutions.filter((i) => i.wilayat_key === wk);
    iSel.innerHTML = list
      .map((i) => `<option value="${esc(i.id)}">${esc(state.lang === 'ar' ? i.name_ar : i.name_en)}</option>`)
      .join('');
    await fillWards();
  }

  async function fillWards() {
    const iid = iSel.value;
    if (!iid) {
      wdSel.innerHTML = '<option value="">--</option>';
      return;
    }
    const r = await api(`/api/catalog/wards?institutionId=${encodeURIComponent(iid)}`);
    wdSel.innerHTML =
      '<option value="">-- Optional / Assign later --</option>' +
      (r.wards || []).map((w) => `<option value="${esc(w.id)}">${esc(w.code)} — ${esc(w.name)}</option>`).join('');
  }

  wSel.addEventListener('change', fillInstitutions);
  iSel.addEventListener('change', fillWards);
  fillInstitutions();

  document.getElementById('tabLogin').onclick = () => {
    document.getElementById('tabLogin').classList.add('active');
    document.getElementById('tabReg').classList.remove('active');
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('regForm').classList.add('hidden');
  };
  document.getElementById('tabReg').onclick = () => {
    document.getElementById('tabReg').classList.add('active');
    document.getElementById('tabLogin').classList.remove('active');
    document.getElementById('regForm').classList.remove('hidden');
    document.getElementById('loginForm').classList.add('hidden');
  };

  document.getElementById('lnkForgot').onclick = (e) => {
    e.preventDefault();
    openForgotModal(document.getElementById('loginEmail').value);
  };

  document.getElementById('btnBioLogin').onclick = () =>
    signInWithBiometrics(document.getElementById('loginEmail').value, document.getElementById('authAlert'));

  document.getElementById('loginForm').onsubmit = async (e) => {
    e.preventDefault();
    const al = document.getElementById('authAlert');
    al.innerHTML = '';
    try {
      const data = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          identifier: document.getElementById('loginEmail').value,
          password: document.getElementById('loginPass').value,
          totpCode: document.getElementById('loginTotp').value,
        }),
      });
      state.user = data.user;
      const nextUrl = new URLSearchParams(location.search).get('next');
      if (nextUrl && !state.user.must_change_password) {
        location.href = nextUrl;
        return;
      }
      if (maybeRedirectToClearRota(state.user, { force: true })) return;
      renderApp();
    } catch (err) {
      if (err.data?.mfaRequired) document.getElementById('totpWrap').classList.remove('hidden');
      al.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };

  document.getElementById('regForm').onsubmit = async (e) => {
    e.preventDefault();
    const al = document.getElementById('authAlert');
    al.innerHTML = '';
    try {
      const data = await api('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          staffNo: document.getElementById('regStaffNo').value,
          fullName: document.getElementById('regName').value,
          email: document.getElementById('regEmail').value,
          password: document.getElementById('regPass').value,
          institutionId: iSel.value,
          wardId: wdSel.value || null,
        }),
      });
      state.user = data.user;
      if (maybeRedirectToClearRota(state.user, { force: true })) return;
      renderApp();
    } catch (err) {
      al.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };
}

function renderForcePasswordChangeView() {
  const u = state.user;
  const root = document.getElementById('appRoot');
  const uname = u.staff_no || u.email || '';
  root.innerHTML = `
    <div class="auth-wrap">
      <div class="card">
        <h2 class="card-title">${state.lang === 'ar' ? 'تعيين كلمة مرور جديدة مطلوبة' : 'Set Your Personal Password'}</h2>
        <p style="font-size:13px">${
          state.lang === 'ar'
            ? 'هذا دخولك الأول. اختر كلمة مرور جديدة (6 أحرف على الأقل، ولا تكون رقمك الوظيفي)، وسيعرض عليك متصفحك حفظها على الجهاز مع إمكانية تفعيل بصمة الهاتف.'
            : 'This is your first sign-in. Choose a new password (at least 6 characters, not your Staff Number). Your browser can save it on your device, and you can enable Phone Biometrics next.'
        }</p>
        <div id="fpcAlert"></div>
        <form id="fpcForm" autocomplete="on">
          <label class="field">${esc(t('identifier'))}<input type="text" name="username" value="${esc(uname)}" autocomplete="username" readonly /></label>
          <label class="field">New Password (min 6 chars)<input type="password" id="fpcNew" name="newPassword" autocomplete="new-password" minlength="6" required /></label>
          <label class="field">Confirm New Password<input type="password" id="fpcConfirm" autocomplete="new-password" minlength="6" required /></label>
          <button class="btn btn-ok" type="submit" style="width:100%">Save Password & Continue</button>
        </form>
        <div id="fpcBioStep" class="hidden" style="margin-top:14px">
          <div class="alert alert-ok">Password saved! Want 1-tap Face ID / Fingerprint login next time?</div>
          <button class="btn btn-biometric" id="btnFpcBio" type="button">👆 Enable Phone Biometrics Now</button>
          <button class="btn btn-outline" id="btnFpcSkip" type="button" style="width:100%;margin-top:8px">Continue to Dashboard →</button>
        </div>
      </div>
    </div>`;

  document.getElementById('fpcForm').onsubmit = async (e) => {
    e.preventDefault();
    const al = document.getElementById('fpcAlert');
    const p1 = document.getElementById('fpcNew').value;
    const p2 = document.getElementById('fpcConfirm').value;
    if (p1 !== p2) {
      al.innerHTML = '<div class="alert alert-err">Passwords do not match</div>';
      return;
    }
    try {
      const r = await api('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ newPassword: p1 }),
      });
      state.user = r.user;
      document.getElementById('fpcForm').classList.add('hidden');
      document.getElementById('fpcBioStep').classList.remove('hidden');
    } catch (err) {
      al.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };

  document.getElementById('btnFpcBio').onclick = async () => {
    const ok = await registerPasskeyOnThisDevice(document.getElementById('fpcAlert'));
    if (ok) {
      setTimeout(() => {
        if (!maybeRedirectToClearRota(state.user, { force: true })) renderApp();
      }, 900);
    }
  };
  document.getElementById('btnFpcSkip').onclick = () => {
    if (!maybeRedirectToClearRota(state.user, { force: true })) renderApp();
  };
}

async function openProfileModal() {
  const u = state.user;
  const ar = state.lang === 'ar';
  let creds = [];
  try {
    const cr = await api('/api/auth/webauthn/credentials');
    creds = cr.credentials || [];
  } catch {
    // ignore
  }
  const showMfaSection = u.tier <= 2 || u.mfa_enabled;

  showModal(`
    <div class="card-header" style="margin-bottom:8px">
      <div>
        <h3 style="margin:0">${esc(u.full_name)}</h3>
        <small style="color:var(--muted)">${esc(u.staff_no || u.email || '')} · ${esc(t('tierNames')[u.tier])}</small>
      </div>
      <button class="btn btn-sm btn-outline" id="btnCloseModal" type="button">✕</button>
    </div>
    <div id="profMsg"></div>

    <div class="bio-hero-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <b style="font-size:14px">👆 ${ar ? 'بصمة الهاتف / الوجه (الدخول الافتراضي)' : 'Phone Biometrics (Default Sign-In)'}</b>
        ${
          creds.length > 0
            ? `<span class="bio-status-pill active">✓ ${ar ? 'مفعّلة كخيار افتراضي' : 'Active — Default'} (${creds.length})</span>`
            : `<span class="bio-status-pill">${ar ? 'غير مفعّلة بعد' : 'Not registered yet'}</span>`
        }
      </div>
      <p style="font-size:12px;color:var(--muted);margin:6px 0 10px">
        ${
          creds.length > 0
            ? ar
              ? 'يمكنك الدخول مباشرة ببصمة الهاتف أو الوجه بلمسة واحدة بدون كلمة مرور.'
              : '1-tap sign-in with Face ID or Fingerprint is active by default — no password needed.'
            : ar
            ? 'فعّل بصمة الهاتف أو الوجه للدخول المباشر بلمسة واحدة كخيار افتراضي دون كتابة كلمة المرور.'
            : 'Use Face ID or Fingerprint for 1-tap sign-in by default — no password needed.'
        }
      </p>
      ${
        creds.length > 0
          ? `<div style="margin-bottom:10px">
               ${creds
                 .map(
                   (c) => `<div class="row-inline" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border)">
                     <span><b>${esc(c.device_name || 'Device')}</b> <small style="color:var(--muted)">(${new Date(c.created_at).toLocaleDateString('en-GB')})</small></span>
                     <button class="btn btn-sm btn-danger" data-del-pk="${esc(c.id)}" type="button">${ar ? 'حذف' : 'Remove'}</button>
                   </div>`
                 )
                 .join('')}
             </div>`
          : ''
      }
      <button class="btn ${creds.length > 0 ? 'btn-outline' : 'btn-biometric'}" id="btnAddPasskey" type="button" style="width:100%;margin-top:0">
        ${
          creds.length > 0
            ? ar
              ? '+ إضافة جهاز آخر'
              : '+ Add Another Device'
            : ar
            ? '👆 تفعيل بصمة الهاتف الآن (افتراضي)'
            : '👆 Enable Phone Biometrics'
        }
      </button>
    </div>

    <details class="acc-collapse">
      <summary>🔑 ${ar ? 'تغيير كلمة المرور الاحتياطية' : 'Change Password'}</summary>
      <div class="acc-collapse-body">
        <form id="pwForm" autocomplete="on">
          <input type="text" name="username" value="${esc(u.staff_no || u.email || '')}" autocomplete="username" class="hidden" />
          <label class="field">${ar ? 'كلمة المرور الحالية' : 'Current Password'}<input type="password" id="curPw" autocomplete="current-password" required /></label>
          <label class="field">${ar ? 'كلمة المرور الجديدة' : 'New Password'}<input type="password" id="newPw" autocomplete="new-password" minlength="6" required /></label>
          <button class="btn btn-sm" type="submit">${ar ? 'تحديث كلمة المرور' : 'Update Password'}</button>
        </form>
      </div>
    </details>

    ${
      showMfaSection
        ? `<details class="acc-collapse" ${u.mfa_enabled ? '' : ''}>
             <summary>🛡️ ${ar ? 'المصادقة الثنائية (TOTP)' : 'Authenticator App (TOTP)'}: ${u.mfa_enabled ? (ar ? 'مفعّلة' : 'Enabled') : ar ? 'اختياري' : 'Optional'}</summary>
             <div class="acc-collapse-body" id="mfaBox">
               ${
                 u.mfa_enabled
                   ? `<label class="field">${ar ? 'أدخل كلمة المرور لإلغاء التفعيل' : 'Confirm Password to Disable'}<input type="password" id="mfaDisPw" /></label>
                      <button class="btn btn-sm btn-danger" id="btnMfaDis" type="button">${ar ? 'تعطيل المصادقة' : 'Disable MFA'}</button>`
                   : `<button class="btn btn-sm btn-ok" id="btnMfaSetup" type="button">${ar ? 'إعداد تطبيق المصادقة' : 'Setup Authenticator MFA'}</button>`
               }
             </div>
           </details>`
        : ''
    }

    <details class="acc-collapse" id="helpBox">
      <summary>❓ ${ar ? 'المساعدة والتدريب' : 'Help & Training'}</summary>
      <div class="acc-collapse-body">
        <a class="btn btn-outline" id="btnTraining" href="/rota-training/handout.html" style="width:100%;margin-bottom:8px">🎓 ${ar ? 'شرح مصوّر حسب دورك' : 'Picture guide for your role'}</a>
        <a class="btn btn-outline" id="btnPractice" target="_blank" rel="noopener" href="/rota-training/" style="width:100%">🖐️ ${ar ? 'تدريب عملي (بيانات تجريبية)' : 'Hands-on demo (sample data)'}</a>
      </div>
    </details>
  `);

  document.getElementById('btnCloseModal').onclick = closeModal;
  document.getElementById('btnAddPasskey').onclick = async () => {
    const ok = await registerPasskeyOnThisDevice(document.getElementById('profMsg'));
    if (ok) setTimeout(() => openProfileModal(), 800);
  };
  document.querySelectorAll('[data-del-pk]').forEach((b) => {
    b.onclick = async () => {
      await api(`/api/auth/webauthn/credentials/${encodeURIComponent(b.dataset.delPk)}`, { method: 'DELETE' });
      openProfileModal();
    };
  });

  document.getElementById('pwForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword: document.getElementById('curPw').value,
          newPassword: document.getElementById('newPw').value,
        }),
      });
      document.getElementById('profMsg').innerHTML = `<div class="alert alert-ok">${ar ? 'تم تحديث كلمة المرور' : 'Password updated'}</div>`;
    } catch (err) {
      document.getElementById('profMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };

  if (showMfaSection) {
    if (u.mfa_enabled) {
      document.getElementById('btnMfaDis').onclick = async () => {
        try {
          await api('/api/auth/mfa/disable', {
            method: 'POST',
            body: JSON.stringify({ password: document.getElementById('mfaDisPw').value }),
          });
          u.mfa_enabled = false;
          openProfileModal();
        } catch (err) {
          document.getElementById('profMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
        }
      };
    } else {
      document.getElementById('btnMfaSetup').onclick = async () => {
        const setup = await api('/api/auth/mfa/setup', { method: 'POST' });
        document.getElementById('mfaBox').innerHTML = `
          <p style="font-size:12px">Add this secret key in Google Authenticator / Authy:<br><code>${esc(setup.secret)}</code></p>
          <label class="field">Enter 6-digit code<input type="text" id="mfaCode" /></label>
          <button class="btn btn-sm btn-ok" id="btnMfaVerify" type="button">Verify & Enable</button>`;
        document.getElementById('btnMfaVerify').onclick = async () => {
          try {
            await api('/api/auth/mfa/enable', {
              method: 'POST',
              body: JSON.stringify({ code: document.getElementById('mfaCode').value }),
            });
            u.mfa_enabled = true;
            openProfileModal();
          } catch (err) {
            document.getElementById('profMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
          }
        };
      };
    }
  }
}

async function openRoleRequestModal() {
  const u = state.user;
  const insts = state.institutions || [];
  const defaultInst = insts.find((i) => i.id === u.institution_id) || insts[0] || { id: '', name_ar: '', name_en: '' };
  const instLabelOf = (i) => (state.lang === 'ar' ? i.name_ar || i.name_en : i.name_en || i.name_ar);

  showModal(`
    <h3 style="margin-top:0">${esc(t('roleReqBtn'))}</h3>
    <div id="rrMsg"></div>
    <form id="rrForm">
      <div class="field">
        <label for="rrRole">Target Role</label>
        <select id="rrRole">
          ${u.tier >= 3 ? '<option value="ward_in_charge">Tier 3 — Ward Nurse In-Charge (Approved by Tier 2 Coordinator)</option>' : ''}
          ${u.tier >= 2 ? '<option value="institution_coordinator">Tier 2 — Institution Coordinator (Approved by Tier 1 Directorate)</option>' : ''}
        </select>
      </div>
      <div class="field">
        <label for="rrInstTrigger">${esc(t('inst'))}</label>
        <div class="custom-select-wrap" id="rrInstWrap">
          <input type="hidden" id="rrInst" value="${esc(defaultInst.id)}" />
          <button type="button" id="rrInstTrigger" class="custom-select-trigger">
            <span id="rrInstLabel">${esc(instLabelOf(defaultInst) || '--')}</span>
            <span class="custom-select-caret">▾</span>
          </button>
          <div id="rrInstMenu" class="custom-select-menu hidden">
            <input type="text" id="rrInstSearch" class="custom-select-search" placeholder="${state.lang === 'ar' ? 'ابحث باسم المؤسسة أو الولاية...' : 'Search institution or wilayat...'}" autocomplete="off" />
            <div id="rrInstList" class="custom-select-list"></div>
          </div>
        </div>
      </div>
      <div class="field" id="rrWardWrap">
        <label for="rrWard">${esc(t('ward'))}</label>
        <select id="rrWard"></select>
      </div>
      <div class="field">
        <label for="rrNote">Reason / Note</label>
        <textarea id="rrNote" rows="2"></textarea>
      </div>
      <div class="row-inline">
        <button class="btn btn-ok" type="submit">Submit Request</button>
        <button class="btn btn-outline" id="rrClose" type="button">Cancel</button>
      </div>
    </form>
  `);

  const roleSel = document.getElementById('rrRole');
  const instInput = document.getElementById('rrInst');
  const instLabel = document.getElementById('rrInstLabel');
  const instTrigger = document.getElementById('rrInstTrigger');
  const instMenu = document.getElementById('rrInstMenu');
  const instSearch = document.getElementById('rrInstSearch');
  const instList = document.getElementById('rrInstList');
  const instWrap = document.getElementById('rrInstWrap');
  const wardSel = document.getElementById('rrWard');
  const wardWrap = document.getElementById('rrWardWrap');

  function renderInstList(filterText = '') {
    const q = String(filterText || '').trim().toLowerCase();
    const filtered = insts.filter((i) => {
      if (!q) return true;
      return (
        String(i.name_en || '').toLowerCase().includes(q) ||
        String(i.name_ar || '').toLowerCase().includes(q) ||
        String(i.wilayat_key || '').toLowerCase().includes(q)
      );
    });
    if (filtered.length === 0) {
      instList.innerHTML = `<div class="custom-select-empty">${state.lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching institutions'}</div>`;
      return;
    }
    instList.innerHTML = filtered
      .map(
        (i) => `<button type="button" class="custom-select-item ${i.id === instInput.value ? 'selected' : ''}" data-inst-id="${esc(i.id)}">
          <span>${esc(instLabelOf(i))}</span>
          <small>${esc(state.lang === 'ar' ? i.name_en : i.name_ar)}</small>
        </button>`
      )
      .join('');
    instList.querySelectorAll('[data-inst-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const picked = insts.find((x) => x.id === btn.dataset.instId);
        if (!picked) return;
        instInput.value = picked.id;
        instLabel.textContent = instLabelOf(picked);
        instMenu.classList.add('hidden');
        refreshWards();
      };
    });
  }

  instTrigger.onclick = (e) => {
    e.stopPropagation();
    const opening = instMenu.classList.contains('hidden');
    instMenu.classList.toggle('hidden', !opening);
    if (opening) {
      instSearch.value = '';
      renderInstList('');
      setTimeout(() => instSearch.focus(), 20);
    }
  };
  instSearch.onclick = (e) => e.stopPropagation();
  instSearch.oninput = () => renderInstList(instSearch.value);
  instMenu.onclick = (e) => e.stopPropagation();

  const modalBox = document.getElementById('modalBox');
  const closePickerOnOutside = (e) => {
    if (!document.body.contains(instWrap)) {
      document.removeEventListener('click', closePickerOnOutside);
      return;
    }
    if (!instWrap.contains(e.target)) {
      instMenu.classList.add('hidden');
    }
  };
  document.addEventListener('click', closePickerOnOutside);
  if (modalBox) {
    modalBox.onclick = (e) => {
      if (!instWrap.contains(e.target)) instMenu.classList.add('hidden');
    };
  }
  renderInstList('');

  async function refreshWards() {
    wardWrap.classList.toggle('hidden', roleSel.value !== 'ward_in_charge');
    if (roleSel.value !== 'ward_in_charge') return;
    if (!instInput.value) {
      wardSel.innerHTML = `<option value="">--</option>`;
      return;
    }
    const r = await api(`/api/catalog/wards?institutionId=${encodeURIComponent(instInput.value)}`);
    const wards = r.wards || [];
    wardSel.innerHTML =
      wards.length === 0
        ? `<option value="">${state.lang === 'ar' ? '-- لا توجد أجنحة مسجلة في هذه المؤسسة --' : '-- No wards created in this institution yet --'}</option>`
        : wards
            .map((w) => `<option value="${esc(w.id)}" ${w.id === u.ward_id ? 'selected' : ''}>${esc(w.code)} — ${esc(w.name)}</option>`)
            .join('');
  }
  roleSel.onchange = refreshWards;
  refreshWards();

  document.getElementById('rrClose').onclick = () => {
    document.removeEventListener('click', closePickerOnOutside);
    closeModal();
  };
  document.getElementById('rrForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api('/api/role-requests', {
        method: 'POST',
        body: JSON.stringify({
          requestedRole: roleSel.value,
          targetInstitutionId: instInput.value,
          targetWardId: roleSel.value === 'ward_in_charge' ? wardSel.value || null : null,
          note: document.getElementById('rrNote').value,
        }),
      });
      document.removeEventListener('click', closePickerOnOutside);
      closeModal();
      renderApp();
    } catch (err) {
      document.getElementById('rrMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };
}

function openCreateWardModal(defaultInstitutionId, onCreated) {
  const instOpts = state.institutions
    .map(
      (i) =>
        `<option value="${esc(i.id)}" ${i.id === defaultInstitutionId ? 'selected' : ''}>${esc(
          state.lang === 'ar' ? i.name_ar : i.name_en
        )}</option>`
    )
    .join('');
  showModal(`
    <h3 style="margin-top:0">${esc(t('createWard'))}</h3>
    <div id="cwMsg"></div>
    <form id="cwForm">
      ${state.user.tier === 1 ? `<label class="field">${esc(t('inst'))}<select id="cwInst">${instOpts}</select></label>` : ''}
      <label class="field">Ward / Dept Code<input type="text" id="cwCode" placeholder="e.g. LR, ICU, ER, OPD" required /></label>
      <label class="field">Ward Full Name<input type="text" id="cwName" placeholder="e.g. Labour Room / غرفة الولادة" required /></label>
      <div class="grid grid-2">
        <label class="field">Std Daily Hrs<input type="number" id="cwStd" value="7" step="0.5" /></label>
        <label class="field">Ramadan Hrs<input type="number" id="cwRam" value="5" step="0.5" /></label>
      </div>
      <div class="row-inline">
        <button class="btn btn-ok" type="submit">Create Ward</button>
        <button class="btn btn-outline" id="cwClose" type="button">Cancel</button>
      </div>
    </form>
  `);
  document.getElementById('cwClose').onclick = closeModal;
  document.getElementById('cwForm').onsubmit = async (e) => {
    e.preventDefault();
    try {
      const instId = state.user.tier === 1 ? document.getElementById('cwInst').value : defaultInstitutionId;
      await api('/api/catalog/wards', {
        method: 'POST',
        body: JSON.stringify({
          institutionId: instId,
          code: document.getElementById('cwCode').value,
          name: document.getElementById('cwName').value,
          stdDailyHours: document.getElementById('cwStd').value,
          ramadanDailyHours: document.getElementById('cwRam').value,
        }),
      });
      closeModal();
      onCreated();
    } catch (err) {
      document.getElementById('cwMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };
}

function openJsonImportModal(wardId, onDone) {
  showModal(`
    <h3 style="margin-top:0">${esc(t('importJson'))}</h3>
    <p style="font-size:13px">Import an existing Phase 1 <code>SmartDutyRota_v22_Data</code> (<code>schemaVersion: 2</code>) JSON backup into PostgreSQL for this ward.</p>
    <div id="impMsg"></div>
    <input type="file" id="impFile" accept=".json,application/json" />
    <div class="row-inline" style="margin-top:12px">
      <button class="btn btn-ok" id="impGo" type="button">Upload & Import</button>
      <button class="btn btn-outline" id="impClose" type="button">Cancel</button>
    </div>
  `);
  document.getElementById('impClose').onclick = closeModal;
  document.getElementById('impGo').onclick = async () => {
    const f = document.getElementById('impFile').files[0];
    if (!f) return;
    try {
      const txt = await f.text();
      const json = JSON.parse(txt);
      await api(`/api/wards/${wardId}/import`, { method: 'POST', body: JSON.stringify({ data: json }) });
      closeModal();
      onDone();
    } catch (err) {
      document.getElementById('impMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
    }
  };
}

function renderPasswordResetQueueHtml(resetRequests) {
  return `
    <div class="card">
      <h3 class="card-title">${tx('Password Reset Requests (Immediate Hierarchy)','طلبات إعادة تعيين كلمة المرور (المشرف المباشر)')}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>User</th><th>Staff No.</th><th>Tier / Scope</th><th>Note</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${
              (resetRequests || []).length === 0
                ? '<tr><td colspan="6" style="color:var(--muted)">No password reset requests.</td></tr>'
                : resetRequests
                    .map(
                      (r) => `<tr>
                        <td><b>${esc(r.user_name)}</b><br><small>${esc(r.user_email || '')}</small></td>
                        <td><b>${esc(r.user_staff_no || r.staff_no || '-')}</b></td>
                        <td>Tier ${r.user_tier} ${r.ward_code ? `(${esc(r.ward_code)})` : ''}</td>
                        <td>${esc(r.note)}</td>
                        <td>${statusPill(r.status)}</td>
                        <td class="row-inline">
                          ${
                            r.status === 'pending'
                              ? `<button class="btn btn-sm btn-warn" data-pw-reset="${r.id}">${esc(t('resetToStaffNo'))}</button>
                                 <button class="btn btn-sm btn-outline" data-pw-dismiss="${r.id}">Dismiss</button>`
                              : esc(r.resolved_by_name || '-')
                          }
                        </td>
                      </tr>`
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>`;
}

function codeBanner(res) {
  const until = res.expiresAt ? new Date(res.expiresAt).toLocaleString('en-GB') : '';
  const id = res.loginId || res.staffNo;
  if (res.usesStaffNo) {
    return state.lang === 'ar'
      ? `✓ فُتح حساب ${res.fullName} حتى ${until}: يدخل برقمه الوظيفي ${id} اسماً وكلمة مرور، ثم يختار كلمة مرور جديدة.`
      : `✓ Account opened for ${res.fullName} until ${until}: they sign in with Staff No. ${id} as both username and password, then choose a new password.`;
  }
  return state.lang === 'ar'
    ? `✓ رمز الدخول لـ ${res.fullName}: ${res.activationCode} — صالح حتى ${until}. سلّمه للموظف شخصياً؛ يدخل بـ ${id} وهذا الرمز ثم يختار كلمة مرور جديدة.`
    : `✓ Login code for ${res.fullName}: ${res.activationCode} — valid until ${until}. Give it to them in person; they sign in with ${id} + this code, then choose a new password.`;
}

function bindPasswordResetActions(container, onReload) {
  container.querySelectorAll('[data-pw-reset]').forEach((b) => {
    b.onclick = async () => {
      if (!confirm(tx('Did you check with this person, face to face or by phone, that the request is genuine?', 'هل تأكدت من صاحب الطلب نفسه، حضورياً أو هاتفياً، أن الطلب منه؟'))) return;
      try {
        const res = await api(`/api/password-resets/${b.dataset.pwReset}/resolve`, {
          method: 'POST',
          body: JSON.stringify({ action: 'reset' }),
        });
        state.resetBanner = codeBanner(res.resetInfo);
        onReload();
      } catch (err) {
        alert(err.message);
      }
    };
  });
  container.querySelectorAll('[data-pw-dismiss]').forEach((b) => {
    b.onclick = async () => {
      await api(`/api/password-resets/${b.dataset.pwDismiss}/resolve`, {
        method: 'POST',
        body: JSON.stringify({ action: 'dismiss' }),
      });
      onReload();
    };
  });
  container.querySelectorAll('[data-activate]').forEach((b) => {
    b.onclick = async () => {
      b.disabled = true;
      try {
        const res = await api(`/api/wards/${b.dataset.ward}/staff/${b.dataset.activate}/activate`, {
          method: 'POST',
          body: JSON.stringify({}),
        });
        state.resetBanner = codeBanner(res);
        onReload();
      } catch (err) {
        b.disabled = false;
        alert(err.message);
      }
    };
  });
  container.querySelectorAll('[data-direct-reset]').forEach((b) => {
    b.onclick = async () => {
      b.disabled = true;
      const origText = b.textContent;
      b.textContent = '...';
      try {
        const res = await api(`/api/password-resets/direct/${b.dataset.directReset}`, {
          method: 'POST',
          body: JSON.stringify({}),
        });
        state.resetBanner = codeBanner(res);
        onReload();
      } catch (err) {
        b.disabled = false;
        b.textContent = origText;
        alert(err.message);
      }
    };
  });
}

function execIcon(name, size = 20) {
  const icons = {
    analytics: '<path d="M4 19h16M7 16V9m5 7V5m5 11v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    wards: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 10h.01M15 10h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    approvals: '<path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    resets: '<path d="M15 7a4 4 0 11-7.5 2M15 7l3-3m-3 3h4v4M3 20a6 6 0 0110.2-4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8zm14 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    audit: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    nurse: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    hospital: '<rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M14.3 9.4A4 4 0 1 0 14.3 16.6A3.65 3.65 0 0 1 14.3 9.4Z" fill="currentColor"/>',
    crescent: '<path d="M16.5 5A8 8 0 1 0 16.5 19A7.1 7.1 0 0 1 16.5 5Z" fill="currentColor"/>',
    coverage: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    ot: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    alerts: '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4m0 4h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    today: '<rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M8 2v4M16 2v4M8 14h3v3H8z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    rota: '<path d="M3 5h18v15H3zM3 10h18M3 15h18M9 5v15M15 5v15" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    more: '<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${icons[name] || icons.analytics}</svg>`;
}

function svgMiniSparkline(values, color, label, bigValue) {
  const arr = (values && values.length ? values : [1]).map((v) => Math.max(0, Number(v) || 0));
  const max = Math.max(1, ...arr);
  const bw = 5;
  const gap = 3;
  const h = 34;
  const w = arr.length * (bw + gap) - gap;
  const bars = arr
    .map((v, i) => {
      const bh = Math.max(3, Math.round((v / max) * (h - 2)));
      const x = i * (bw + gap);
      const y = h - bh;
      return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="1.5" fill="${color}" opacity="${v > 0 ? 0.95 : 0.28}"><title>P${i + 1}: ${Math.round(v * 10) / 10}</title></rect>`;
    })
    .join('');
  return `
    <div class="exec-spark-item">
      <div dir="ltr"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bars}</svg></div>
      <div class="exec-spark-val">${esc(bigValue)}</div>
      <div class="exec-spark-lbl">${esc(label)}</div>
    </div>`;
}

function svgDonutChart({ segments, centerValue, centerLabel }) {
  const size = 210;
  const cx = 105;
  const cy = 105;
  const r = 74;
  const innerR = 54;
  const sw = 24;
  const total = segments.reduce((a, s) => a + Math.max(0, Number(s.value) || 0), 0);
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const arcs =
    total <= 0
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${sw}" />`
      : segments
          .filter((s) => s.value > 0)
          .map((s) => {
            const len = (s.value / total) * circ;
            const dash = `${Math.max(0, len - 2)} ${circ}`;
            const rot = (offset / total) * 360 - 90;
            offset += s.value;
            return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${sw}" stroke-dasharray="${dash}" transform="rotate(${rot} ${cx} ${cy})"><title>${esc(s.label)}: ${Math.round(s.value * 10) / 10} (${Math.round((s.value / total) * 100)}%)</title></circle>`;
          })
          .join('');

  return `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 ${size} ${size}" style="max-width:210px">
        ${arcs}
        <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="none" stroke="var(--border)" stroke-width="1.5" opacity="0.7" />
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">${esc(centerLabel)}</text>
        <text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="22" font-weight="800" fill="var(--text)">${esc(centerValue)}</text>
      </svg>
    </div>`;
}

function svgAreaChart({ labels, series }) {
  const W = 560;
  const H = 225;
  const padL = 42;
  const padR = 14;
  const padT = 14;
  const padB = 28;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const allVals = series.flatMap((s) => s.values.map((v) => Math.max(0, Number(v) || 0)));
  const maxVal = Math.max(10, ...allVals);
  const stepMax = Math.ceil(maxVal / 4) * 4;
  const n = Math.max(2, labels.length);

  const smoothPath = (pts) => {
    if (pts.length < 2) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const mx = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${mx} ${p0.y.toFixed(1)}, ${mx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  };

  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = (padT + ph * (1 - f)).toFixed(1);
      const val = Math.round(stepMax * f);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-width="1" />
              <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${val}</text>`;
    })
    .join('');

  const xTicks = labels
    .map((lb, i) => {
      if (i % 2 !== 0 && i !== n - 1) return '';
      const x = (padL + (i / (n - 1)) * pw).toFixed(1);
      return `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(lb)}</text>`;
    })
    .join('');

  const uid = Math.random().toString(36).slice(2, 7);
  const defs = series
    .map(
      (s, idx) => `<linearGradient id="ag_${uid}_${idx}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${s.color}" stop-opacity="${s.fillOpacity ?? 0.55}" />
        <stop offset="100%" stop-color="${s.color}" stop-opacity="0.06" />
      </linearGradient>`
    )
    .join('');

  const paths = series
    .map((s, idx) => {
      const pts = labels.map((_, i) => {
        const v = Math.max(0, Number(s.values[i]) || 0);
        return {
          x: padL + (i / (n - 1)) * pw,
          y: padT + ph * (1 - v / stepMax),
          v,
          lb: labels[i],
        };
      });
      const line = smoothPath(pts);
      const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + ph).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + ph).toFixed(1)} Z`;
      const dots = pts
        .map(
          (p) =>
            `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="${s.color}" stroke="#fff" stroke-width="1.2" opacity="0.88"><title>${esc(s.label)} (${esc(p.lb)}): ${Math.round(p.v * 10) / 10}h</title></circle>`
        )
        .join('');
      return `<path d="${area}" fill="url(#ag_${uid}_${idx})" /><path d="${line}" fill="none" stroke="${s.color}" stroke-width="2" />${dots}`;
    })
    .join('');

  return `
    <div class="svg-chart-wrap" dir="ltr">
      <svg viewBox="0 0 ${W} ${H}">
        <defs>${defs}</defs>
        ${grid}
        ${paths}
        ${xTicks}
      </svg>
    </div>`;
}

function svgStackedBarChart({ labels, values, color = '#29bbe3' }) {
  const W = 280;
  const H = 225;
  const padL = 34;
  const padR = 8;
  const padT = 14;
  const padB = 28;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const arr = values.map((v) => Math.max(0, Number(v) || 0));
  const maxVal = Math.max(10, ...arr);
  const stepMax = Math.ceil(maxVal / 4) * 4;
  const n = Math.max(1, labels.length);
  const slot = pw / n;
  const bw = Math.max(6, Math.min(13, slot * 0.56));

  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = (padT + ph * (1 - f)).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-width="1" />
              <text x="${padL - 6}" y="${Number(y) + 4}" text-anchor="end" font-size="9.5" fill="var(--muted)">${Math.round(stepMax * f)}</text>`;
    })
    .join('');

  const cols = labels
    .map((lb, i) => {
      const x = (padL + i * slot + (slot - bw) / 2).toFixed(1);
      const v = arr[i];
      const bh = Math.round((v / stepMax) * ph);
      const y = (padT + ph - bh).toFixed(1);
      const showTick = i === 0 || i === 6 || i === n - 1;
      return `
        <rect x="${x}" y="${padT}" width="${bw}" height="${ph}" rx="2" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="0.6" />
        ${bh > 0 ? `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="2" fill="${color}"><title>${esc(lb)}: ${Math.round(v * 10) / 10}h OT</title></rect>` : ''}
        ${showTick ? `<text x="${Number(x) + bw / 2}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--muted)">${esc(lb)}</text>` : ''}`;
    })
    .join('');

  return `
    <div class="svg-chart-wrap" dir="ltr">
      <svg viewBox="0 0 ${W} ${H}">${grid}${cols}</svg>
    </div>`;
}

function renderWorkforceHtml(wf) {
  if (!wf || !wf.totals) return '';
  const t = wf.totals;
  const r = t.byReason || {};
  const maxLoss = Math.max(10, ...(wf.perPeriod || []).map((p) => p.lostTotal || 0));
  const st = wf.staffing;

  return `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">${tx('Workforce Hours, Lost Hours & Staffing Dynamics (YTD Across 13 Periods)','ساعات العمل والساعات المفقودة وحركة الموظفين (منذ بداية السنة، 13 فترة)')}</h3>
        <span class="pill pill-locked">Scope: ${esc(wf.scope)}</span>
      </div>
      <div class="grid grid-4" style="margin-bottom:14px">
        <div class="kpi kpi-blue"><div class="kpi-label">${tx('Total Worked Hours (YTD)','إجمالي ساعات العمل (منذ بداية السنة)')}</div><div class="kpi-value">${t.workedHrs}h</div><div class="kpi-sub">Due: ${t.dueHrs}h · OT: ${t.otHrs}h</div></div>
        <div class="kpi kpi-amber"><div class="kpi-label">${tx('Total Lost Hours (Leaves)','إجمالي الساعات المفقودة (الإجازات)')}</div><div class="kpi-value">${t.lostHrs}h</div><div class="kpi-sub">${t.lostDays} days · Loss Rate: ${t.leaveLossPct}%</div></div>
        <div class="kpi kpi-violet"><div class="kpi-label">${tx('Lost by Reason (AL / SL / EL / ML)','المفقود حسب السبب (سنوية / مرضية / طارئة / أمومة)')}</div><div class="kpi-value" style="font-size:15px">${r.AL?.hrs || 0} / ${r.SL?.hrs || 0} / ${r.EL?.hrs || 0} / ${r.ML?.hrs || 0}h</div><div class="kpi-sub">Other Leaves: ${r.OTHER?.hrs || 0}h · PO Used: ${t.poUsedHrs}h</div></div>
        ${
          st
            ? `<div class="kpi kpi-emerald"><div class="kpi-label">${tx('Staffing Dynamics (In / Out)','حركة الموظفين (دخول / خروج)')}</div><div class="kpi-value">+${st.totals.joined} / -${st.totals.left}</div><div class="kpi-sub">Headcount: ${st.totals.currentHeadcount} · Attrition: ${st.totals.attritionPct}%</div></div>`
            : `<div class="kpi kpi-emerald"><div class="kpi-label">${tx('Annual / Sick Leave Days','أيام الإجازة السنوية / المرضية')}</div><div class="kpi-value">${r.AL?.days || 0}d / ${r.SL?.days || 0}d</div><div class="kpi-sub">EL: ${r.EL?.days || 0}d · ML: ${r.ML?.days || 0}d</div></div>`
        }
      </div>
      <div class="grid grid-2">
        <div>
          <h4 style="margin:0 0 8px;font-size:13.5px">${tx('Lost Hours per Period (P1–P13)','الساعات المفقودة لكل فترة')}</h4>
          <div class="bar-chart">
            ${(wf.perPeriod || [])
              .filter((p) => p.worked > 0 || p.lostTotal > 0)
              .map(
                (p) => `<div class="bar-row">
                  <div class="bar-name">${tx('Period','الفترة')} ${p.period} <small>(${p.worked ? `${p.worked}h` : '—'} ${tx('worked','عمل')})</small></div>
                  <div class="bar-track" role="img" aria-label="${esc(LOST_SEGS.map(([k]) => `${tx(...LOST_LABELS[k])} ${p.lost[k] || 0}h`).join(', '))}">
                    ${LOST_SEGS.map(([k, c]) => `<div class="bar-seg" style="width:${((p.lost[k] || 0) / maxLoss) * 100}%;background:${c}" title="${esc(tx(...LOST_LABELS[k]))}: ${p.lost[k] || 0}h"></div>`).join('')}
                  </div>
                  <div style="font-size:11.5px;text-align:end"><b>${p.lostTotal}h</b> ${tx('lost','مفقودة')}</div>
                </div>`
              )
              .join('') || `<p style="color:var(--muted);font-size:12px">${tx('No period hours recorded yet.','لا توجد ساعات مسجلة بعد.')}</p>`}
          </div>
          <div class="so-legend" style="margin-top:8px">${LOST_SEGS.map(([k, c]) => `<span><i style="background:${c}"></i>${tx(...LOST_LABELS[k])}</span>`).join('')}
            <span class="so-sum">${tx('Bar length is relative to the worst period.','طول الشريط نسبةً إلى أسوأ فترة.')}</span></div>
        </div>
        ${
          st
            ? `<div>
                 <h4 style="margin:0 0 8px;font-size:13.5px">${tx('Periodic Staffing In / Out (','حركة الموظفين حسب الفترة (')}${st.totals.periodsTracked} Periods Tracked)</h4>
                 <div class="table-wrap"><table>
                   <thead><tr><th>Period</th><th>Headcount</th><th>Joined (+)</th><th>Left (-)</th></tr></thead>
                   <tbody>${st.series
                     .filter((s) => s.tracked)
                     .map((s) => `<tr><td><b>P${s.period}</b></td><td>${s.headcount}</td><td style="color:#1b5e20">+${s.joined}</td><td style="color:#b71c1c">-${s.left}</td></tr>`)
                     .join('')}</tbody>
                 </table></div>
               </div>`
            : ''
        }
      </div>
    </div>`;
}

function renderMatrixAndSwotHtml(analytics, wf) {
  const activeInsts = (analytics.mapInstitutions || []).filter((i) => i.wardCount > 0);
  const f = analytics.summary?.freshness || {};
  const strengths = [];
  const weaknesses = [];
  const opportunities = [];
  const threats = [];

  const avgCov = activeInsts.length
    ? Math.round((activeInsts.reduce((a, b) => a + b.coveragePct, 0) / activeInsts.length) * 10) / 10
    : 100;
  if (avgCov >= 95) strengths.push(`Strong overall staffing coverage (${avgCov}%).`);
  else weaknesses.push(`Below-target average coverage (${avgCov}%).`);
  if (f.finalized > 0) strengths.push(`${f.finalized} ward(s) finalized & locked on schedule.`);
  if (f.staleOrEmpty > 0) weaknesses.push(`${f.staleOrEmpty} ward(s) have empty or stale rotas.`);
  if ((wf?.totals?.leaveLossPct || 0) > 15) weaknesses.push(`High leave-hour loss (${wf.totals.leaveLossPct}%).`);
  if (analytics.summary?.criticalAlerts > 0) threats.push(`${analytics.summary.criticalAlerts} critical leave/coverage/guardrail alert(s).`);
  const eddTotal = activeInsts.reduce((a, b) => a + (b.eddCount90d || 0), 0);
  if (eddTotal > 0) threats.push(`${eddTotal} upcoming maternity (EDD) window(s) in next 90 days.`);
  opportunities.push('Cross-ward float/covering (COV) balancing from high-coverage to deficit wards.');
  opportunities.push('Early PO balance redemption before Ramadan & peak AL periods.');

  return `
    <div class="card">
      <h3 class="card-title">${tx('Institution Comparison Matrix','مقارنة المؤسسات')}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Institution</th><th>Wards</th><th>Staff</th><th>${tx('Coverage','التغطية')}</th><th>YTD Worked / Lost</th><th>Peak Leave</th><th>EDD (90d)</th><th>Risk</th></tr></thead>
          <tbody>
            ${
              activeInsts.length === 0
                ? '<tr><td colspan="8" style="color:var(--muted)">No active wards yet.</td></tr>'
                : activeInsts
                    .map(
                      (i) => `<tr>
                        <td><b>${esc(state.lang === 'ar' ? i.nameAr : i.nameEn)}</b></td>
                        <td>${i.wardCount}</td>
                        <td>${i.activeStaff}</td>
                        <td>${i.coveragePct}%</td>
                        <td>${i.ytdWorkedHrs}h / ${i.ytdLostHrs}h</td>
                        <td>${i.peakLeavePct}%</td>
                        <td>${i.eddCount90d}</td>
                        <td><span class="sev-tag ${i.riskLevel === 'healthy' ? 'info' : i.riskLevel}">${esc(i.riskLevel)}</span></td>
                      </tr>`
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <h3 class="card-title">${tx('Automated Executive SWOT','تحليل SWOT تلقائي')}</h3>
      <div class="swot-grid">
        <div class="swot-box swot-s"><h4>Strengths (نقاط القوة)</h4><ul>${(strengths.length ? strengths : ['Balanced roster baseline.']).map((x) => `<li dir="auto">${esc(x)}</li>`).join('')}</ul></div>
        <div class="swot-box swot-w"><h4>Weaknesses (نقاط الضعف)</h4><ul>${(weaknesses.length ? weaknesses : ['No major gaps detected.']).map((x) => `<li dir="auto">${esc(x)}</li>`).join('')}</ul></div>
        <div class="swot-box swot-o"><h4>Opportunities (الفرص)</h4><ul>${opportunities.map((x) => `<li dir="auto">${esc(x)}</li>`).join('')}</ul></div>
        <div class="swot-box swot-t"><h4>Threats (التهديدات)</h4><ul>${(threats.length ? threats : ['No immediate crises.']).map((x) => `<li dir="auto">${esc(x)}</li>`).join('')}</ul></div>
      </div>
    </div>`;
}
/* ================= PERSONAL SCHEDULE & SELF-SERVICE (USED BY TIER 4 + ALL HIGHER TIERS) ================= */
async function renderPersonalScheduleSection(container, onReload) {
  const [sched, reqRes, wf, pwRes] = await Promise.all([
    api(`/api/staff/me/schedule?period=${state.period}`),
    api('/api/staff-requests'),
    api('/api/dashboards/workforce').catch(() => null),
    api('/api/auth/my-password-requests').catch(() => ({ requests: [] })),
  ]);
  const m = sched.metrics || {};
  const myReqs = (reqRes.requests || []).filter((r) => r.submitted_by_user_id === state.user.id);

  container.innerHTML = `
    ${wf ? renderWorkforceHtml(wf) : ''}
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">${esc(state.user.full_name)} — My Duty Schedule & Clear View</h2>
          <small>${sched.ward ? `${esc(sched.ward.instNameEn)} — ${esc(sched.ward.name)} (${esc(sched.ward.code)})` : 'No ward linked to your personal staff record yet'}</small>
        </div>
        <div class="row-inline">
          ${periodSelectHtml('t4Period')}
          ${sched.ward ? `<a class="btn btn-sm btn-ok" href="/rota-training/rota-${sched.ward.id}?mode=clear">${esc(t('clearView'))}</a>` : ''}
          <button class="btn btn-sm btn-outline" id="btnPrintMe" type="button">🖨️ Print</button>
          ${sched.linked ? `<a class="btn btn-sm btn-outline" href="/api/staff/me/ics?period=${state.period}">.ics Calendar</a>` : ''}
          ${sched.linked ? `<button class="btn btn-sm btn-ok" id="btnWaCard" type="button">WhatsApp Card</button>` : ''}
        </div>
      </div>

      ${
        !sched.linked
          ? `<div class="alert alert-info">Your account is not yet linked to a specific staff row in a ward, or your ward has not imported shifts yet. You can still submit AL/EDD requests if a ward is assigned.</div>`
          : `<div class="grid grid-4" style="margin-bottom:14px">
               <div class="kpi"><div class="kpi-label">${tx('Worked / Due Hrs','ساعات العمل / المستحقة')}</div><div class="kpi-value">${m.workedHrs} / ${m.dueHrs}</div></div>
               <div class="kpi"><div class="kpi-label">${tx('OT (Normal / Ramadan)','العمل الإضافي (عادي / رمضان)')}</div><div class="kpi-value">${m.normalOt} / ${m.ramadanOt}</div></div>
               <div class="kpi"><div class="kpi-label">${tx('PO Balance (Open → Final)','رصيد PO (بداية ← نهاية)')}</div><div class="kpi-value">${m.openingPo} → ${m.finalPo}</div></div>
               <div class="kpi"><div class="kpi-label">${tx('Period Dates','تواريخ الفترة')}</div><div class="kpi-value" style="font-size:15px">${dmy(sched.periodStart)} → ${dmy(sched.periodEnd)}</div></div>
             </div>
             <div class="day-grid">
               ${sched.days
                 .map(
                   (d) => `<div class="day-tile${d.host ? ' day-host' : ''}">
                     <div class="dt">${dmy(d.date)}</div>
                     <div class="cd">${esc(d.code || '-')}</div>
                     <div class="lb">${esc(state.lang === 'ar' ? d.labelAr : d.labelEn)}</div>
                     ${d.host ? `<div class="lb"><b>${tx('at', 'في')} ${esc(state.lang === 'ar' ? d.host.ar : d.host.en)}</b></div>` : ''}
                   </div>`
                 )
                 .join('')}
             </div>`
      }
    </div>

    ${
      state.user.ward_id
        ? `<div class="grid grid-3">
             <div class="card">
               <h3 class="card-title">${tx('Submit Suggested Annual Leave (AL)','طلب إجازة سنوية مقترحة (AL)')}</h3>
               <div id="alMsg"></div>
               <form id="alForm">
                 <label class="field">Leave Start Date<input type="date" id="alStart" required /></label>
                 <label class="field">Duty Return Date<input type="date" id="alReturn" required /></label>
                 <label class="field">Note<input type="text" id="alNote" placeholder="Optional note" /></label>
                 <button class="btn btn-ok" type="submit">Submit Suggested AL</button>
               </form>
             </div>
             <div class="card">
               <h3 class="card-title">${tx('Submit Expected Date of Delivery (EDD)','تقديم تاريخ الولادة المتوقع (EDD)')}</h3>
               <div id="eddMsg"></div>
               <form id="eddForm">
                 <label class="field">Expected Delivery Date (EDD)<input type="date" id="eddDate" required /></label>
                 <label class="field">Note<input type="text" id="eddNote" placeholder="Maternity planning note" /></label>
                 <button class="btn" type="submit">Submit EDD Notice</button>
               </form>
             </div>
             <div class="card">
               <h3 class="card-title">${tx('Submit Extra On-Call / Ambulance Hours (1.5×)','تقديم ساعات الاستدعاء / الإسعاف الإضافية (1.5×)')}</h3>
               <div id="ocMsg"></div>
               <form id="ocForm">
                 <label class="field">Duty Date<input type="date" id="ocDate" value="${esc(sched.periodStart || new Date().toISOString().slice(0, 10))}" required /></label>
                 <label class="field">On-Call Shift Code
                   <select id="ocCode">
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
                 <label class="field">Actual Hours in Clinic / Ambulance
                   <input type="number" id="ocActualHrs" step="0.25" min="0.25" max="24" value="1" required />
                 </label>
                 <div id="ocCalcPreview" class="alert alert-info" style="font-size:12px;margin-bottom:8px">Credited @ 1.5× = <b>1.50 hrs</b></div>
                 <label class="field">Case / Call Detail<input type="text" id="ocNote" placeholder="Clinic / Ambulance call detail" /></label>
                 <button class="btn btn-ok" type="submit">Submit On-Call Hours</button>
               </form>
             </div>
           </div>`
        : ''
    }

    <div class="card">
      <h3 class="card-title">${tx('My Submissions & Status','طلباتي وحالتها')}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Type</th><th>Dates / Hours</th><th>Note</th><th>Status & Comment</th><th>Action</th></tr></thead>
          <tbody>
            ${myReqs
              .map(
                (r) => `<tr>
                  <td>${
                    r.request_type === 'AL_SUGGESTION'
                      ? 'Suggested AL'
                      : r.request_type === 'ONCALL_HOURS'
                      ? '📞 On-Call Hours'
                      : 'EDD Notice'
                  }</td>
                  <td class="ltr-num">${
                    r.request_type === 'AL_SUGGESTION'
                      ? `${dmy(r.start_date)} → ${dmy(r.return_date)}`
                      : r.request_type === 'ONCALL_HOURS'
                      ? `${dmy(r.duty_date)} · <b>${esc(r.oncall_code)}</b> · ${Number(r.actual_hours)}h → <b>${Number(r.credited_hours)}h (1.5×)</b>`
                      : `EDD: ${dmy(r.edd_date)}`
                  }</td>
                  <td>${esc(r.note)}</td>
                  <td>${statusPill(r.status)} ${r.review_comment ? `<br><small><b>Comment:</b> ${esc(r.review_comment)}</small>` : ''}</td>
                  <td>${
                    r.status === 'denied_resubmit'
                      ? `<button class="btn btn-sm btn-warn" data-resub="${esc(r.id)}" data-type="${esc(r.request_type)}" data-ddate="${esc(r.duty_date ? String(r.duty_date).slice(0, 10) : '')}" data-oc="${esc(r.oncall_code || 'MNC')}" data-hrs="${esc(r.actual_hours || '')}">Edit & Resubmit</button>`
                      : '-'
                  }</td>
                </tr>`
              )
              .join('')}
            ${pwRes.requests
              .map((r) => `<tr><td>${tx('Forgotten password', 'نسيان كلمة المرور')}</td><td class="ltr-num">${new Date(r.created_at).toLocaleDateString('en-GB')}</td><td>${esc(r.note)}</td><td>${passwordStatusPill(r.status)}</td><td>-</td></tr>`)
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelector('#t4Period').onchange = (e) => {
    state.period = parseInt(e.target.value, 10);
    onReload();
  };
  container.querySelector('#btnPrintMe').onclick = () => window.print();

  const waBtn = container.querySelector('#btnWaCard');
  if (waBtn) {
    waBtn.onclick = async () => {
      const r = await api(`/api/staff/me/whatsapp?period=${state.period}`);
      showModal(`
        <h3 style="margin-top:0">${tx('WhatsApp Schedule Card','بطاقة الجدول للواتساب')}</h3>
        <textarea rows="14" readonly style="font-family:monospace;font-size:12px">${esc(r.text)}</textarea>
        <div class="row-inline" style="margin-top:10px">
          <button class="btn btn-ok" id="btnCopyWa" type="button">Copy Text</button>
          <button class="btn btn-outline" id="btnCloseWa" type="button">Close</button>
        </div>
      `);
      document.getElementById('btnCloseWa').onclick = closeModal;
      document.getElementById('btnCopyWa').onclick = async () => {
        await navigator.clipboard.writeText(r.text).catch(() => {});
        closeModal();
      };
    };
  }

  const alForm = container.querySelector('#alForm');
  if (alForm) {
    alForm.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/staff-requests', {
          method: 'POST',
          body: JSON.stringify({
            requestType: 'AL_SUGGESTION',
            startDate: container.querySelector('#alStart').value,
            returnDate: container.querySelector('#alReturn').value,
            note: container.querySelector('#alNote').value,
          }),
        });
        onReload();
      } catch (err) {
        container.querySelector('#alMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
      }
    };
  }

  const eddForm = container.querySelector('#eddForm');
  if (eddForm) {
    eddForm.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/staff-requests', {
          method: 'POST',
          body: JSON.stringify({
            requestType: 'EDD_NOTICE',
            eddDate: container.querySelector('#eddDate').value,
            note: container.querySelector('#eddNote').value,
          }),
        });
        onReload();
      } catch (err) {
        container.querySelector('#eddMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
      }
    };
  }

  const ocForm = container.querySelector('#ocForm');
  if (ocForm) {
    const ocHrsInput = container.querySelector('#ocActualHrs');
    const ocPrevEl = container.querySelector('#ocCalcPreview');
    const updateOcPreview = () => {
      const val = parseFloat(ocHrsInput.value) || 0;
      const cr = Math.round((val * 1.5 + Number.EPSILON) * 100) / 100;
      ocPrevEl.innerHTML = `Credited @ 1.5× = <b>${cr.toFixed(2)} hrs</b> (Normal ÷7h or Ramadan ÷5h)`;
    };
    ocHrsInput.addEventListener('input', updateOcPreview);
    updateOcPreview();

    ocForm.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/staff-requests', {
          method: 'POST',
          body: JSON.stringify({
            requestType: 'ONCALL_HOURS',
            dutyDate: container.querySelector('#ocDate').value,
            oncallCode: container.querySelector('#ocCode').value,
            actualHours: parseFloat(container.querySelector('#ocActualHrs').value),
            note: container.querySelector('#ocNote').value,
          }),
        });
        onReload();
      } catch (err) {
        container.querySelector('#ocMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
      }
    };
  }

  container.querySelectorAll('[data-resub]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.resub;
      const rType = b.dataset.type;
      const isAl = rType === 'AL_SUGGESTION';
      const isOc = rType === 'ONCALL_HOURS';
      showModal(`
        <h3 style="margin-top:0">${tx('Edit & Resubmit Request','تعديل الطلب وإعادة إرساله')}</h3>
        <div id="rsMsg"></div>
        <form id="rsForm">
          ${
            isAl
              ? `<label class="field">New Start Date<input type="date" id="rsStart" required /></label>
                 <label class="field">New Return Date<input type="date" id="rsRet" required /></label>`
              : isOc
              ? `<label class="field">Duty Date<input type="date" id="rsOcDate" value="${esc(b.dataset.ddate || '')}" required /></label>
                 <label class="field">On-Call Code
                   <select id="rsOcCode">
                     ${['MNC', 'MAC', 'APC', 'AAC', 'ENC', 'EAC', 'OC', 'AMC', 'MC']
                       .map((c) => `<option value="${c}" ${c === b.dataset.oc ? 'selected' : ''}>${c}</option>`)
                       .join('')}
                   </select>
                 </label>
                 <label class="field">Actual Hours<input type="number" id="rsOcHrs" step="0.25" min="0.25" max="24" value="${esc(b.dataset.hrs || '1')}" required /></label>`
              : `<label class="field">Updated EDD Date<input type="date" id="rsEdd" required /></label>`
          }
          <label class="field">Updated Note<input type="text" id="rsNote" /></label>
          <div class="row-inline">
            <button class="btn btn-ok" type="submit">Resubmit</button>
            <button class="btn btn-outline" id="rsClose" type="button">Cancel</button>
          </div>
        </form>
      `);
      document.getElementById('rsClose').onclick = closeModal;
      document.getElementById('rsForm').onsubmit = async (e) => {
        e.preventDefault();
        try {
          await api(`/api/staff-requests/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
              startDate: isAl ? document.getElementById('rsStart').value : null,
              returnDate: isAl ? document.getElementById('rsRet').value : null,
              eddDate: !isAl && !isOc ? document.getElementById('rsEdd').value : null,
              dutyDate: isOc ? document.getElementById('rsOcDate').value : null,
              oncallCode: isOc ? document.getElementById('rsOcCode').value : null,
              actualHours: isOc ? parseFloat(document.getElementById('rsOcHrs').value) : null,
              note: document.getElementById('rsNote').value,
            }),
          });
          closeModal();
          onReload();
        } catch (err) {
          document.getElementById('rsMsg').innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
        }
      };
    };
  });
}

/* ================= DYNAMIC EXECUTIVE ANALYTICS, MAP & HEATMAP ================= */
function hmClass(pct) {
  if (pct >= 30) return 'hm-crit';
  if (pct >= 20) return 'hm-high';
  if (pct >= 10) return 'hm-med';
  if (pct > 0) return 'hm-low';
  return 'hm-0';
}

function initDhofarMap(containerEl, mapInstitutions, { focusWilayat = '', focusInstitutionId = '' } = {}) {
  const mapEl = containerEl.querySelector('#dhofarMap');
  const shellEl = containerEl.querySelector('.dhofar-map-shell');
  if (!mapEl || typeof window.L === 'undefined') return;

  if (state.activeMap) {
    try { state.activeMap.remove(); } catch {}
    state.activeMap = null;
  }

  // Strictly confine map viewport & zoom-out to Dhofar Governorate bounds (no world map leakage)
  const DHOFAR_FIT_BOUNDS = window.L.latLngBounds([16.52, 52.20], [19.85, 56.48]);
  const DHOFAR_MAX_BOUNDS = window.L.latLngBounds([16.10, 51.70], [20.28, 56.98]);

  const map = window.L.map(mapEl, {
    zoomControl: true,
    scrollWheelZoom: true,
    maxBounds: DHOFAR_MAX_BOUNDS,
    maxBoundsViscosity: 1.0,
    minZoom: 7.5,
    maxZoom: 16,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    worldCopyJump: false,
  });
  state.activeMap = map;

  const layers = {
    clean: window.L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18,
        noWrap: true,
        attribution: 'Tiles &copy; Esri',
      }
    ),
    satellite: window.L.layerGroup([
      window.L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, noWrap: true, attribution: 'Tiles &copy; Esri' }
      ),
      window.L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, noWrap: true }
      ),
    ]),
    dark: window.L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18,
        noWrap: true,
        attribution: 'Tiles &copy; Esri',
      }
    ),
  };

  let activeLayerKey =
    state.mapStyle === 'auto' ? (state.theme === 'dark' ? 'dark' : 'clean') : state.mapStyle;
  layers[activeLayerKey].addTo(map);
  mapEl.classList.toggle('p2-dark-tiles', activeLayerKey === 'dark');

  const markerMap = new Map();
  const focusBounds = [];

  for (const inst of mapInstitutions || []) {
    if (inst.lat == null || inst.lng == null) continue;

    const iconEmoji = inst.instType === 'hospital' ? execIcon('hospital', 18) : inst.instType === 'polyclinic' ? '🩺' : execIcon('crescent', 18);
    let pinStatus = inst.status || 'idle';
    if (state.mapMode === 'leave') {
      pinStatus =
        inst.wardCount === 0
          ? 'idle'
          : inst.peakLeavePct >= 30
          ? 'critical'
          : inst.peakLeavePct >= 20
          ? 'warning'
          : 'healthy';
    } else if (state.mapMode === 'edd') {
      pinStatus = inst.wardCount === 0 ? 'idle' : inst.eddCount90d > 0 ? 'warning' : 'healthy';
    }
    if (state.mapStatusFilter && state.mapStatusFilter !== 'all' && pinStatus !== state.mapStatusFilter) {
      continue;
    }

    focusBounds.push([inst.lat, inst.lng]);
    const pinClass = `pin-${pinStatus}`;
    const divIcon = window.L.divIcon({
      className: 'p2-div-icon',
      html: `<div class="map-pin ${pinClass}" title="${esc(inst.nameEn)}">${iconEmoji}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -14],
    });

    const wardLinksHtml =
      inst.wards && inst.wards.length
        ? inst.wards
            .map(
              (w) => `<div style="display:flex;gap:6px;align-items:center;justify-content:space-between;margin-top:4px;padding-top:4px;border-top:1px solid #e2e8f0">
                <b>${esc(w.code)}</b>
                <span>
                  <a href="/rota-training/rota-${esc(w.wardId)}?mode=clear" style="color:#1f6b53;font-weight:700;text-decoration:none;margin-inline-end:6px">👁️ Clear</a>
                  <a href="/rota-training/rota-${esc(w.wardId)}?mode=full" style="color:#5b52a3;font-weight:700;text-decoration:none">🛠️ Full</a>
                </span>
              </div>`
            )
            .join('')
        : `<div style="color:#64748b;margin-top:6px">No active wards configured yet</div>`;

    const popupHtml = `
      <div class="map-popup">
        <h4>${iconEmoji} ${esc(state.lang === 'ar' ? inst.nameAr : inst.nameEn)}</h4>
        <div style="font-size:11px;color:#475569">${esc(state.lang === 'ar' ? inst.nameEn : inst.nameAr)}</div>
        <div class="mp-stats">
          <div><b>Wards:</b> ${inst.wardCount}</div>
          <div><b>Staff:</b> ${inst.activeStaff}</div>
          <div><b>Coverage:</b> ${inst.coveragePct}%</div>
          <div><b>Peak Leave:</b> ${inst.peakLeavePct || 0}%</div>
          <div><b>EDD (90d):</b> ${inst.eddCount90d || 0}</div>
          <div><b>YTD Worked:</b> ${inst.ytdWorkedHrs || 0}h</div>
          <div><b>Critical:</b> <span style="color:#ec536c;font-weight:800">${inst.criticalCount}</span></div>
          <div><b>Warnings:</b> <span style="color:#d99311;font-weight:800">${inst.warningCount}</span></div>
        </div>
        ${wardLinksHtml}
      </div>`;

    const labelText = state.lang === 'ar' ? inst.nameAr : inst.nameEn;
    const isHospital = inst.instType === 'hospital';
    const marker = window.L.marker([inst.lat, inst.lng], { icon: divIcon })
      .addTo(map)
      .bindTooltip(esc(labelText), {
        permanent: true,
        direction: 'top',
        offset: [0, -15],
        className: isHospital ? 'inst-map-label' : 'inst-map-label inst-minor-label',
      })
      .bindPopup(popupHtml);
    marker.on('click', () => {
      map.flyTo([inst.lat, inst.lng], Math.max(map.getZoom(), 13), { duration: 0.9 });
    });
    markerMap.set(inst.id, { marker, inst });
  }

  function applyDhofarMinZoom() {
    const floorZoom = Math.max(7.75, map.getBoundsZoom(DHOFAR_MAX_BOUNDS, false));
    map.setMinZoom(floorZoom);
    if (map.getZoom() < floorZoom) map.setZoom(floorZoom);
  }

  function syncZoomLabels() {
    mapEl.classList.toggle('p2-hide-minor-labels', map.getZoom() < 10);
  }
  map.on('zoomend', syncZoomLabels);
  map.on('resize', applyDhofarMinZoom);

  if (focusInstitutionId && markerMap.has(focusInstitutionId)) {
    const { marker, inst } = markerMap.get(focusInstitutionId);
    map.fitBounds(DHOFAR_FIT_BOUNDS, { padding: [18, 18] });
    applyDhofarMinZoom();
    setTimeout(() => {
      map.flyTo([inst.lat, inst.lng], 13, { duration: 1.0 });
      marker.openPopup();
    }, 180);
  } else if (focusWilayat && focusBounds.length > 1) {
    map.fitBounds(focusBounds, { padding: [36, 36], maxZoom: 12 });
    applyDhofarMinZoom();
  } else {
    map.fitBounds(DHOFAR_FIT_BOUNDS, { padding: [18, 18] });
    applyDhofarMinZoom();
  }
  syncZoomLabels();

  const instJumpSel = containerEl.querySelector('#mapInstJump');
  if (instJumpSel) {
    instJumpSel.onchange = () => {
      const id = instJumpSel.value;
      if (!id) {
        map.flyToBounds(DHOFAR_FIT_BOUNDS, { padding: [18, 18], duration: 0.9 });
        return;
      }
      const entry = markerMap.get(id);
      if (entry) {
        map.flyTo([entry.inst.lat, entry.inst.lng], 14, { duration: 1.0 });
        entry.marker.openPopup();
      }
    };
  }

  const resetBtn = containerEl.querySelector('#btnMapReset');
  if (resetBtn) {
    resetBtn.onclick = () => {
      if (instJumpSel) instJumpSel.value = '';
      map.flyToBounds(DHOFAR_FIT_BOUNDS, { padding: [18, 18], duration: 0.9 });
    };
  }

  const toggleExpand = () => {
    if (!shellEl) return;
    const isExp = shellEl.classList.toggle('is-expanded');
    const expBtn = containerEl.querySelector('#btnMapExpand');
    if (expBtn) expBtn.textContent = isExp ? '✕ Exit Fullscreen' : '⛶ Expand Map';
    setTimeout(() => {
      map.invalidateSize();
      applyDhofarMinZoom();
    }, 140);
  };
  const expandBtn = containerEl.querySelector('#btnMapExpand');
  const collapseBtn = containerEl.querySelector('#btnMapCollapse');
  if (expandBtn) expandBtn.onclick = toggleExpand;
  if (collapseBtn) collapseBtn.onclick = toggleExpand;

  if (window._p2MapEscHandler) {
    document.removeEventListener('keydown', window._p2MapEscHandler);
  }
  window._p2MapEscHandler = (e) => {
    if (e.key === 'Escape' && shellEl && shellEl.classList.contains('is-expanded')) {
      toggleExpand();
    }
  };
  document.addEventListener('keydown', window._p2MapEscHandler);

  containerEl.querySelectorAll('[data-map-style]').forEach((btn) => {
    btn.onclick = () => {
      const nextStyle = btn.dataset.mapStyle;
      layers[activeLayerKey].remove();
      activeLayerKey = nextStyle;
      state.mapStyle = nextStyle;
      layers[activeLayerKey].addTo(map);
      mapEl.classList.toggle('p2-dark-tiles', activeLayerKey === 'dark');
      containerEl.querySelectorAll('[data-map-style]').forEach((b) => b.classList.toggle('active', b === btn));
    };
  });
}

function renderDynamicAnalyticsHtml(analytics, wf, { isTier2 = false, kpis = null } = {}) {
  const alerts = analytics.alerts || [];
  const filteredAlerts =
    state.alertFilter === 'all' ? alerts : alerts.filter((a) => a.severity === state.alertFilter);
  const f = analytics.summary?.freshness || { totalWards: 0, finalized: 0, locked: 0, draft: 0, staleOrEmpty: 0 };
  const fTotal = Math.max(1, f.totalWards);

  const otBars = analytics.otAndPoBars || [];
  const maxOt = Math.max(10, ...otBars.map((b) => b.totalOt || 0));
  const maxPo = Math.max(5, ...otBars.map((b) => Math.max(0, b.poLiability || 0)));

  const lvBars = analytics.leaveBreakdown || [];
  const maxLv = Math.max(5, ...lvBars.map((b) => b.totalLeaveDays || 0));

  const hmRows = analytics.leaveHeatmap || [];
  const mapInsts = analytics.mapInstitutions || [];
  const curStyle = state.mapStyle === 'auto' ? (state.theme === 'dark' ? 'dark' : 'clean') : state.mapStyle;

  // Map mode-aware counts for live HUD pills
  const modeStatusOf = (inst) => {
    if (state.mapMode === 'leave') {
      return inst.wardCount === 0 ? 'idle' : inst.peakLeavePct >= 30 ? 'critical' : inst.peakLeavePct >= 20 ? 'warning' : 'healthy';
    }
    if (state.mapMode === 'edd') {
      return inst.wardCount === 0 ? 'idle' : inst.eddCount90d > 0 ? 'warning' : 'healthy';
    }
    return inst.status || 'idle';
  };
  const mapCounts = { all: mapInsts.length, critical: 0, warning: 0, healthy: 0, idle: 0 };
  for (const i of mapInsts) mapCounts[modeStatusOf(i)] = (mapCounts[modeStatusOf(i)] || 0) + 1;

  // 3-6-3 SVG Charts metrics from YTD Workforce & Period KPIs
  const wfTotals = wf?.totals || { workedHrs: 0, dueHrs: 0, otHrs: 0, lostHrs: 0, byReason: {} };
  const byR = wfTotals.byReason || {};
  const sickEmergHrs = (byR.SL?.hrs || 0) + (byR.EL?.hrs || 0);
  const otherLeaveHrs = Math.max(0, (wfTotals.lostHrs || 0) - sickEmergHrs);
  const regularDutyHrs = Math.max(0, (wfTotals.workedHrs || 0) - (wfTotals.otHrs || 0));
  const utilDenom = Math.max(1, (wfTotals.workedHrs || 0) + (wfTotals.lostHrs || 0));
  const utilPct = Math.round(((wfTotals.workedHrs || 0) / utilDenom) * 100);
  const perPeriod = wf?.perPeriod || [];
  // Plot only up to the last period that has rota data: later periods are not zero, they have not happened.
  const lastWithData = perPeriod.reduce((last, p, i) => (p && (p.worked || p.due || p.lostTotal || p.ot) ? i : last), 0);
  const shown = perPeriod.slice(0, lastWithData + 1);
  const pLabels = shown.map((_, i) => `P${i + 1}`);
  const pWorked = shown.map((p) => p.worked || 0);
  const pDue = shown.map((p) => p.due || 0);
  const pLost = shown.map((p) => p.lostTotal || 0);
  const pOt = shown.map((p) => p.ot || 0);
  const poLiabilityNow = kpis ? kpis.poLiability : Math.round(otBars.reduce((a, b) => a + (b.poLiability || 0), 0) * 10) / 10;

  return `
    <div class="card map-card">
      <div class="card-header">
        <div>
          <h3 class="card-title">${tx('Interactive Command Map — Dhofar Health Institutions (','خريطة المؤسسات الصحية في ظفار (')}${mapInsts.length})</h3>
          <small style="color:var(--muted)">Locked to Dhofar Governorate bounds · Click any status pill to filter pins</small>
        </div>
        <div class="map-hud-pills">
          <button type="button" class="hud-pill ${state.mapStatusFilter === 'all' ? 'active' : ''}" data-map-status="all">All (${mapCounts.all})</button>
          <button type="button" class="hud-pill ${state.mapStatusFilter === 'critical' ? 'active' : ''}" data-map-status="critical"><i class="chart-dot" style="background:#ec536c"></i>Critical (${mapCounts.critical})</button>
          <button type="button" class="hud-pill ${state.mapStatusFilter === 'warning' ? 'active' : ''}" data-map-status="warning"><i class="chart-dot" style="background:#f5b225"></i>Warning (${mapCounts.warning})</button>
          <button type="button" class="hud-pill ${state.mapStatusFilter === 'healthy' ? 'active' : ''}" data-map-status="healthy"><i class="chart-dot" style="background:#2e8b6e"></i>Healthy (${mapCounts.healthy})</button>
          <button type="button" class="hud-pill ${state.mapStatusFilter === 'idle' ? 'active' : ''}" data-map-status="idle"><i class="chart-dot" style="background:#29bbe3"></i>Standby (${mapCounts.idle})</button>
        </div>
      </div>
      <div class="map-controls-bar">
        <div class="row-inline">
          <select id="mapInstJump">
            <option value="">🔍 Zoom to Health Institution...</option>
            ${mapInsts
              .map(
                (i) =>
                  `<option value="${esc(i.id)}">${esc(state.lang === 'ar' ? i.nameAr : i.nameEn)}${
                    i.wardCount ? ` (${i.wardCount} wards · ${i.activeStaff} staff)` : ''
                  }</option>`
              )
              .join('')}
          </select>
          ${isTier2 ? '' : '<button class="btn btn-sm btn-outline" id="btnMapReset" type="button">↺ Reset Dhofar View</button>'}
          <button class="btn btn-sm btn-outline" id="btnMapExpand" type="button">⛶ Expand Map</button>
        </div>
        <div class="row-inline">
          <button class="tab-btn ${state.mapMode === 'status' ? 'active' : ''}" data-map-mode="status" type="button">🚦 Crisis/Status</button>
          <button class="tab-btn ${state.mapMode === 'leave' ? 'active' : ''}" data-map-mode="leave" type="button">🔥 Leave Overlap</button>
          <button class="tab-btn ${state.mapMode === 'edd' ? 'active' : ''}" data-map-mode="edd" type="button">🤰 EDD Risk</button>
          <button class="tab-btn ${curStyle === 'clean' ? 'active' : ''}" data-map-style="clean" type="button">🗺️ Clean</button>
          <button class="tab-btn ${curStyle === 'satellite' ? 'active' : ''}" data-map-style="satellite" type="button">🛰️ Satellite</button>
          <button class="tab-btn ${curStyle === 'dark' ? 'active' : ''}" data-map-style="dark" type="button">🌙 Dark</button>
        </div>
      </div>
      <div class="dhofar-map-shell">
        <div class="map-expand-bar">
          <b>🗺️ Dhofar Governorate — Live Health Institutions Command Map</b>
          <button type="button" class="btn btn-sm btn-danger" id="btnMapCollapse">✕ Exit Fullscreen (Esc)</button>
        </div>
        <div id="dhofarMap"></div>
      </div>
    </div>

    <div class="grid-lexa-363">
      <div class="card">
        <div class="card-header"><h3 class="card-title">${tx('Workforce Allocation','توزيع ساعات القوى العاملة')}</h3></div>
        <div class="chart-stat-row">
          <div><div class="chart-stat-val">${wfTotals.workedHrs}h</div><div class="chart-stat-lbl">${tx('YTD Worked','العمل منذ بداية السنة')}</div></div>
          <div><div class="chart-stat-val">${wfTotals.lostHrs}h</div><div class="chart-stat-lbl">${tx('Leave Lost','المفقود بالإجازات')}</div></div>
        </div>
        ${svgDonutChart({
          centerLabel: 'Utilization',
          centerValue: `${utilPct}%`,
          segments: [
            { label: 'Core Duty Hrs', value: regularDutyHrs, color: '#7a6fbe' },
            { label: 'Overtime Hrs', value: wfTotals.otHrs || 0, color: '#29bbe3' },
            { label: 'Sick / Emergency', value: sickEmergHrs, color: '#ec536c' },
            { label: 'AL / ML / Other', value: otherLeaveHrs, color: '#dce2e8' },
          ],
        })}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${tx('13-Period Hours Trend (Worked vs Due & Lost)','اتجاه الساعات عبر الفترات (العمل مقابل المستحق والمفقود)')}</h3>
          <div class="chart-legend" style="margin:0">
            <span><i class="chart-dot" style="background:#29bbe3"></i>Worked</span>
            <span><i class="chart-dot" style="background:#7a6fbe"></i>Due</span>
            <span><i class="chart-dot" style="background:#ec536c"></i>Lost</span>
          </div>
        </div>
        <div class="chart-stat-row">
          <div><div class="chart-stat-val">${wfTotals.workedHrs}h</div><div class="chart-stat-lbl">${tx('YTD Worked','العمل منذ بداية السنة')}</div></div>
          <div><div class="chart-stat-val">${wfTotals.dueHrs}h</div><div class="chart-stat-lbl">${tx('YTD Due','المستحق منذ بداية السنة')}</div></div>
          <div><div class="chart-stat-val">${wfTotals.lostHrs}h</div><div class="chart-stat-lbl">${tx('Total Lost','إجمالي المفقود')}</div></div>
        </div>
        ${svgAreaChart({
          labels: pLabels,
          series: [
            { label: 'Due Hrs', values: pDue, color: '#7a6fbe', fillOpacity: 0.25 },
            { label: 'Worked Hrs', values: pWorked, color: '#29bbe3', fillOpacity: 0.48 },
            { label: 'Lost Hrs', values: pLost, color: '#ec536c', fillOpacity: 0.35 },
          ],
        })}
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">${tx('Overtime Trajectory','مسار العمل الإضافي')}</h3></div>
        <div class="chart-stat-row">
          <div><div class="chart-stat-val">${wfTotals.otHrs}h</div><div class="chart-stat-lbl">${tx('YTD OT','العمل الإضافي منذ بداية السنة')}</div></div>
          <div><div class="chart-stat-val">${poLiabilityNow}d</div><div class="chart-stat-lbl">${tx('PO Liability','التزام PO')}</div></div>
        </div>
        ${svgStackedBarChart({ labels: pLabels, values: pOt, color: '#29bbe3' })}
      </div>
    </div>

    <div class="grid-fonik-84">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${tx('13-Period Leave Accumulation Heatmap (% of Ward Staff on Leave)','خريطة تراكم الإجازات عبر الفترات (% من موظفي الجناح في إجازة)')}</h3>
          <small style="color:var(--muted)">Click any cell to open that ward's duty rota</small>
        </div>
        <div class="chart-legend">
          <span><i class="chart-dot hm-0"></i>0%</span>
          <span><i class="chart-dot hm-low"></i>1–9%</span>
          <span><i class="chart-dot hm-med"></i>10–19%</span>
          <span><i class="chart-dot hm-high"></i>20–29% (Spike)</span>
          <span><i class="chart-dot hm-crit"></i>≥30% (Crisis)</span>
        </div>
        ${
          hmRows.length === 0
            ? '<p style="color:var(--muted)">No wards in this scope yet. Create a ward or import a Phase 1 JSON backup to populate the heatmap.</p>'
            : `<div class="table-wrap">
                <table class="heatmap-table">
                  <thead>
                    <tr>
                      <th style="text-align:start">Institution / Ward</th>
                      ${Array.from({ length: 13 }, (_, i) => `<th>P${i + 1}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${hmRows
                      .map(
                        (row) => `<tr>
                          <td class="hm-label">${esc(row.instNameEn)} — <b>${esc(row.wardCode)}</b> <small>(${row.activeStaff})</small></td>
                          ${row.periods
                            .map(
                              (c) => `<td class="hm-cell ${hmClass(c.pct)}" data-hm-ward="${esc(row.wardId)}" title="${esc(row.wardCode)} P${c.period} (${dmy(c.start)}): ${c.count}/${row.activeStaff} staff (${c.pct}%)">
                                ${c.pct}%
                              </td>`
                            )
                            .join('')}
                        </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
        }
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${tx('Early-Warning & Crisis Feed (','الإنذار المبكر والأزمات (')}${alerts.length})</h3>
        </div>
        <div class="tabs" style="margin-bottom:12px">
          <button class="tab-btn ${state.alertFilter === 'all' ? 'active' : ''}" data-af="all">All (${alerts.length})</button>
          <button class="tab-btn ${state.alertFilter === 'critical' ? 'active' : ''}" data-af="critical">Critical (${analytics.summary?.criticalAlerts || 0})</button>
          <button class="tab-btn ${state.alertFilter === 'warning' ? 'active' : ''}" data-af="warning">Warning (${analytics.summary?.warningAlerts || 0})</button>
          <button class="tab-btn ${state.alertFilter === 'info' ? 'active' : ''}" data-af="info">Info (${analytics.summary?.infoAlerts || 0})</button>
        </div>
        <div class="timeline-feed">
          ${
            filteredAlerts.length === 0
              ? `<div class="alert alert-ok">No ${state.alertFilter === 'all' ? '' : state.alertFilter + ' '}alerts detected for this scope.</div>`
              : filteredAlerts
                  .map(
                    (a) => `<div class="timeline-item">
                      <span class="timeline-dot ${esc(a.severity)}"></span>
                      <div class="timeline-body">
                        <div style="flex:1 1 180px">
                          <span class="sev-tag ${esc(a.severity)}">${esc(a.severity)}</span>
                          <b dir="auto" style="margin-inline-start:6px;font-size:12.5px">${esc(a.title)}</b>
                          <div dir="auto" style="font-size:12px;color:var(--muted);margin-top:3px">${esc(a.detail)}</div>
                        </div>
                        ${
                          a.wardId
                            ? `<a class="btn btn-sm btn-outline" href="/rota-training/rota-${esc(a.wardId)}?mode=clear">${tx('View rota','عرض الجدول')}</a>`
                            : ''
                        }
                      </div>
                    </div>`
                  )
                  .join('')
          }
        </div>
      </div>
    </div>

    <div class="grid grid-2" style="margin-bottom:18px">
      <div class="card" style="margin-bottom:0">
        <h3 class="card-title">${tx('Overtime (Normal vs Ramadan) & PO Liability — Period ','العمل الإضافي (عادي مقابل رمضان) والتزام PO — الفترة ')}${analytics.periodNumber}</h3>
        <div class="chart-legend" style="margin-top:8px">
          <span><i class="chart-dot seg-norm-ot"></i>Normal OT (h)</span>
          <span><i class="chart-dot seg-ram-ot"></i>Ramadan OT (h)</span>
          <span><i class="chart-dot seg-po"></i>PO Liability (days)</span>
        </div>
        <div class="bar-chart">
          ${
            otBars.length === 0
              ? '<p style="color:var(--muted)">No ward data yet.</p>'
              : otBars
                  .map(
                    (b) => `<div>
                      <div class="bar-row">
                        <div class="bar-name" title="${esc(b.instNameEn)} — ${esc(b.wardCode)}">${esc(b.wardCode)} · ${esc(b.instNameEn.slice(0, 18))}</div>
                        <div class="bar-track">
                          <div class="bar-seg seg-norm-ot" style="width:${Math.min(100, (b.normalOt / maxOt) * 100)}%"></div>
                          <div class="bar-seg seg-ram-ot" style="width:${Math.min(100, (b.ramadanOt / maxOt) * 100)}%"></div>
                        </div>
                        <div style="font-size:11.5px;text-align:end"><b>${b.totalOt}h</b> · PO:${b.poLiability}</div>
                      </div>
                      <div class="bar-row" style="margin-top:3px">
                        <div style="font-size:10.5px;color:var(--muted)">PO Balance</div>
                        <div class="bar-track" style="height:8px">
                          <div class="bar-seg seg-po" style="width:${Math.min(100, (Math.max(0, b.poLiability) / maxPo) * 100)}%"></div>
                        </div>
                        <div style="font-size:10.5px;color:var(--muted);text-align:end">Cov: ${b.coveragePct}%</div>
                      </div>
                    </div>`
                  )
                  .join('')
          }
        </div>
      </div>

      <div class="card" style="margin-bottom:0">
        <h3 class="card-title">${tx('Leave Pressure Breakdown & Rota Compliance','ضغط الإجازات والالتزام بالجدول')}</h3>
        <div class="chart-legend" style="margin-top:8px">
          <span><i class="chart-dot seg-al"></i>AL</span>
          <span><i class="chart-dot seg-sl"></i>SL</span>
          <span><i class="chart-dot seg-el"></i>EL</span>
          <span><i class="chart-dot seg-ml"></i>ML</span>
        </div>
        <div class="bar-chart" style="margin-bottom:16px">
          ${
            lvBars.length === 0
              ? '<p style="color:var(--muted)">No ward leave data yet.</p>'
              : lvBars
                  .map(
                    (b) => `<div class="bar-row">
                      <div class="bar-name" title="${esc(b.instNameEn)} — ${esc(b.wardCode)}">${esc(b.wardCode)} · ${esc(b.instNameEn.slice(0, 18))}</div>
                      <div class="bar-track">
                        <div class="bar-seg seg-al" style="width:${(b.annualDays / maxLv) * 100}%"></div>
                        <div class="bar-seg seg-sl" style="width:${(b.sickDays / maxLv) * 100}%"></div>
                        <div class="bar-seg seg-el" style="width:${(b.emergencyDays / maxLv) * 100}%"></div>
                        <div class="bar-seg seg-ml" style="width:${(b.maternityDays / maxLv) * 100}%"></div>
                      </div>
                      <div style="font-size:11.5px;text-align:end"><b>${b.totalLeaveDays}d</b></div>
                    </div>`
                  )
                  .join('')
          }
        </div>
        <hr style="border:none;border-top:1px solid var(--border)" />
        <h4 style="margin:10px 0 6px;font-size:13px">${tx('Rota Freshness & Lock Compliance (','حداثة الجداول والالتزام بالإقفال (')}${f.totalWards} Wards)</h4>
        <div class="chart-legend">
          <span><i class="chart-dot seg-fin"></i>Finalized (${f.finalized})</span>
          <span><i class="chart-dot seg-lock"></i>Locked (${f.locked})</span>
          <span><i class="chart-dot seg-draft"></i>Active Draft (${f.draft})</span>
          <span><i class="chart-dot seg-stale"></i>Stale / Empty (${f.staleOrEmpty})</span>
        </div>
        <div class="bar-track" style="height:20px">
          <div class="bar-seg seg-fin" style="width:${(f.finalized / fTotal) * 100}%"></div>
          <div class="bar-seg seg-lock" style="width:${(f.locked / fTotal) * 100}%"></div>
          <div class="bar-seg seg-draft" style="width:${(f.draft / fTotal) * 100}%"></div>
          <div class="bar-seg seg-stale" style="width:${(f.staleOrEmpty / fTotal) * 100}%"></div>
        </div>
      </div>
    </div>
  `;
}

function bindDynamicAnalyticsActions(container, onReload) {
  container.querySelectorAll('[data-af]').forEach((b) => {
    b.onclick = () => {
      state.alertFilter = b.dataset.af;
      onReload();
    };
  });
  container.querySelectorAll('[data-map-mode]').forEach((b) => {
    b.onclick = () => {
      state.mapMode = b.dataset.mapMode;
      onReload();
    };
  });
  container.querySelectorAll('[data-map-status]').forEach((b) => {
    b.onclick = () => {
      state.mapStatusFilter = b.dataset.mapStatus;
      onReload();
    };
  });
  container.querySelectorAll('[data-hm-ward]').forEach((cell) => {
    cell.onclick = () => {
      location.href = `/rota-training/rota-${cell.dataset.hmWard}?mode=clear`;
    };
  });
}

/* ================= TIER 1: DIRECTORATE ADMIN (ULTIMATE MODE) ================= */
async function renderTier1() {
  const root = tierRoot();
  const wq = state.t1Wilayat ? `&wilayatKey=${encodeURIComponent(state.t1Wilayat)}` : '';
  const [dash, analytics, wf, roleReqs, pwResets, usersRes] = await Promise.all([
    api(`/api/dashboards/directorate?period=${state.period}${wq}`),
    api(`/api/dashboards/analytics?period=${state.period}${wq}`),
    api(`/api/dashboards/workforce${state.t1Wilayat ? `?wilayatKey=${encodeURIComponent(state.t1Wilayat)}` : ''}`),
    api('/api/role-requests'),
    api('/api/password-resets'),
    api('/api/admin/users'),
  ]);

  const k = dash.kpis;
  const coordPending = (roleReqs.requests || []).filter((r) => r.requested_role === 'institution_coordinator');
  const coordPendingCount = coordPending.filter((x) => x.status === 'pending').length;
  const pendingPw = (pwResets.requests || []).filter((r) => r.status === 'pending').length;
  const wfT = wf?.totals || { workedHrs: 0, otHrs: 0, lostHrs: 0 };
  const pWorkedSpark = (wf?.perPeriod || []).map((p) => p.worked || 0).filter((v, i, a) => a.slice(i).some(Boolean));
  const pOtSpark = (wf?.perPeriod || []).map((p) => p.ot || 0);

  root.innerHTML = `
    ${
      state.resetBanner
        ? `<div class="toast-banner">${esc(state.resetBanner)} <button type="button" class="btn btn-sm btn-outline" style="margin-inline-start:10px" onclick="this.parentElement.remove()">✕</button></div>`
        : ''
    }
    <div class="exec-hero">
      <div class="exec-hero-main">
        <h2 class="exec-hero-title">${tx('Directorate Executive Command (Tier 1 — Ultimate Mode)','لوحة المديرية التنفيذية (الفئة 1)')}</h2>
        <div class="exec-breadcrumb">
          <span>Dhofar DGHS</span> <span>›</span> <span>Ultimate Command</span> <span>›</span> <span>Period ${state.period}</span>
        </div>
        <div class="exec-hero-controls">
          <select id="t1WilayatSel">
            <option value="">All Wilayats (10)</option>
            ${state.wilayats
              .map(
                (w) =>
                  `<option value="${esc(w.key)}" ${state.t1Wilayat === w.key ? 'selected' : ''}>${esc(
                    state.lang === 'ar' ? w.name_ar : w.name_en
                  )}</option>`
              )
              .join('')}
          </select>
          ${periodSelectHtml('t1Period')}
          <a class="btn btn-sm btn-hero" href="/api/dashboards/directorate/export?period=${state.period}&format=csv">Export CSV</a>
          <a class="btn btn-sm btn-hero" href="/api/dashboards/directorate/export?period=${state.period}&format=json">Export JSON</a>
          <button class="btn btn-sm btn-hero-accent" id="btnT1CreateWard" type="button">+ ${esc(t('createWard'))}</button>
        </div>
      </div>
      <div class="exec-hero-sparklines">
        ${svgMiniSparkline(pWorkedSpark, '#7a6fbe', 'YTD Worked Hrs', `${wfT.workedHrs}h`)}
        ${svgMiniSparkline(pOtSpark, '#29bbe3', 'YTD Overtime Hrs', `${wfT.otHrs}h`)}
      </div>
    </div>

    <nav class="exec-nav" aria-label="Executive Navigation">
      <button type="button" class="exec-nav-item ${state.t1Tab === 'analytics' ? 'active' : ''}" data-t1="analytics">
        <span class="nav-ico">${execIcon('analytics')}</span>
        <span class="nav-lbl">Executive Map & Analytics</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'overview' ? 'active' : ''}" data-t1="overview">
        <span class="nav-ico">${execIcon('wards')}</span>
        <span class="nav-lbl">Institutions & Wards <span class="nav-badge muted">${k.wards}</span></span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'approvals' ? 'active' : ''}" data-t1="approvals">
        <span class="nav-ico">${execIcon('approvals')}</span>
        <span class="nav-lbl">Coordinator Approvals ${coordPendingCount ? `<span class="nav-badge">${coordPendingCount}</span>` : ''}</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'resets' ? 'active' : ''}" data-t1="resets">
        <span class="nav-ico">${execIcon('resets')}</span>
        <span class="nav-lbl">Password Resets ${pendingPw ? `<span class="nav-badge">${pendingPw}</span>` : ''}</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'users' ? 'active' : ''}" data-t1="users">
        <span class="nav-ico">${execIcon('users')}</span>
        <span class="nav-lbl">Users & Roles <span class="nav-badge muted">${usersRes.users.length}</span></span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'audit' ? 'active' : ''}" data-t1="audit">
        <span class="nav-ico">${execIcon('audit')}</span>
        <span class="nav-lbl">Audit Logs</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t1Tab === 'myview' ? 'active' : ''}" data-t1="myview">
        <span class="nav-ico">${execIcon('nurse')}</span>
        <span class="nav-lbl">My Nurse View</span>
      </button>
    </nav>

    <div class="grid grid-4 kpi-strip">
      <div class="kpi-lexa kpi-indigo">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Institutions / Wards','المؤسسات / الأقسام')}</div><div class="kpi-value">${k.institutions} / ${k.wards}</div></div>
          <span class="kpi-icon-circle">${execIcon('hospital', 22)}</span>
        </div>
        <div class="kpi-lexa-foot">
          <span class="kpi-badge-pill info">${k.activeStaff} Staff</span>
          <span class="kpi-sub">Active across Dhofar</span>
        </div>
      </div>
      <div class="kpi-lexa kpi-cyan">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Coverage / Worked Hrs','التغطية / ساعات العمل')}</div><div class="kpi-value">${k.coveragePct}%</div></div>
          <span class="kpi-icon-circle">${execIcon('coverage', 22)}</span>
        </div>
        <div class="kpi-lexa-foot">
          <span class="kpi-badge-pill ok">${k.workedHrs}h</span>
          <span class="kpi-sub">vs ${k.dueHrs}h due (Period ${state.period})</span>
        </div>
      </div>
      <div class="kpi-lexa kpi-periwinkle">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('OT (Normal / Ramadan)','العمل الإضافي (عادي / رمضان)')}</div><div class="kpi-value">${k.normalOt}h / ${k.ramadanOt}h</div></div>
          <span class="kpi-icon-circle">${execIcon('ot', 22)}</span>
        </div>
        <div class="kpi-lexa-foot">
          <span class="kpi-badge-pill warn">PO: ${k.poLiability}</span>
          <span class="kpi-sub">Cumulative ward liability</span>
        </div>
      </div>
      <div class="kpi-lexa ${analytics.summary.criticalAlerts ? 'kpi-coral' : 'kpi-emerald'}">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Crisis / Warning Alerts','تنبيهات حرجة / تحذيرية')}</div><div class="kpi-value">${analytics.summary.criticalAlerts} / ${analytics.summary.warningAlerts}</div></div>
          <span class="kpi-icon-circle">${execIcon('alerts', 22)}</span>
        </div>
        <div class="kpi-lexa-foot">
          <span class="kpi-badge-pill ${analytics.summary.criticalAlerts ? 'crit' : 'ok'}">${analytics.summary.criticalAlerts ? 'Action Needed' : 'Stable'}</span>
          <span class="kpi-sub">SL:${k.sickDays} EL:${k.emergencyDays} AL:${k.annualDays} ML:${k.maternityDays}</span>
        </div>
      </div>
    </div>

    <div class="rota-quick-bar">
      <b>📊 Live Duty Rota Viewer:</b>
      <div class="row-inline">
        <select id="t1QuickWard">
          ${
            dash.wards.length === 0
              ? '<option value="">No wards created yet</option>'
              : dash.wards
                  .map((w) => `<option value="${esc(w.ward_id)}">${esc(w.inst_name_en)} — ${esc(w.code)} (${esc(w.name)})</option>`)
                  .join('')
          }
        </select>
        <button class="btn btn-sm btn-ok" id="t1OpenClear" type="button" ${dash.wards.length ? '' : 'disabled'}>👁️ View Actual Duty Rota (Clear View)</button>
        <button class="btn btn-sm" id="t1OpenFull" type="button" ${dash.wards.length ? '' : 'disabled'}>🛠️ Open Full Rota</button>
      </div>
    </div>

    <div id="t1Panel"></div>
  `;

  document.getElementById('t1WilayatSel').onchange = (e) => {
    state.t1Wilayat = e.target.value;
    renderTier1();
  };
  document.getElementById('t1Period').onchange = (e) => {
    state.period = parseInt(e.target.value, 10);
    renderTier1();
  };
  document.getElementById('t1OpenClear').onclick = () => {
    const id = document.getElementById('t1QuickWard').value;
    if (id) location.href = `/rota-training/rota-${id}?mode=clear`;
  };
  document.getElementById('t1OpenFull').onclick = () => {
    const id = document.getElementById('t1QuickWard').value;
    if (id) location.href = `/rota-training/rota-${id}?mode=full`;
  };
  document.getElementById('btnT1CreateWard').onclick = () => openCreateWardModal(state.institutions[0]?.id, renderTier1);
  document.querySelectorAll('[data-t1]').forEach((btn) => {
    btn.onclick = () => {
      state.t1Tab = btn.dataset.t1;
      renderTier1();
    };
  });

  const panel = document.getElementById('t1Panel');
  if (state.t1Tab === 'analytics') {
    panel.innerHTML =
      renderDynamicAnalyticsHtml(analytics, wf, { isTier2: false, kpis: k }) +
      renderWorkforceHtml(wf) +
      renderMatrixAndSwotHtml(analytics, wf);
    bindDynamicAnalyticsActions(panel, renderTier1);
    initDhofarMap(panel, analytics.mapInstitutions || [], { focusWilayat: state.t1Wilayat });
  } else if (state.t1Tab === 'overview') {
    panel.innerHTML = `
      <div class="card">
        <h3 class="card-title">${tx('All Wards Across Dhofar','كل الأقسام في ظفار')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Wilayat</th><th>Institution</th><th>Ward</th><th>Staff</th><th>Worked / Due</th><th>OT (N/R)</th><th>PO</th><th>Alerts</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${dash.wards
                .map(
                  (w) => `<tr>
                    <td>${esc(w.wilayat_key)}</td>
                    <td>${esc(w.inst_name_en)}</td>
                    <td><b>${esc(w.code)}</b> — ${esc(w.name)}</td>
                    <td>${w.staff_count}</td>
                    <td>${w.worked_hrs} / ${w.due_hrs}</td>
                    <td>${w.normal_ot} / ${w.ramadan_ot}</td>
                    <td>${w.po_liability}</td>
                    <td>${w.guardrail_alerts}</td>
                    <td>${w.finalized ? '<span class="pill pill-locked">Finalized</span>' : w.locked ? '<span class="pill pill-pending">Locked</span>' : 'Draft'}</td>
                    <td class="row-inline">
                      <a class="btn btn-sm btn-outline" href="/rota-training/rota-${w.ward_id}?mode=clear">${esc(t('clearView'))}</a>
                      <a class="btn btn-sm" href="/rota-training/rota-${w.ward_id}?mode=full">${esc(t('fullMode'))}</a>
                      ${
                        w.period_id && (w.locked || w.finalized)
                          ? `<button class="btn btn-sm btn-warn" data-unlock="${w.period_id}">Force Unlock</button>`
                          : ''
                      }
                      <button class="btn btn-sm btn-outline" data-imp="${w.ward_id}">Import JSON</button>
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    panel.querySelectorAll('[data-unlock]').forEach((b) => {
      b.onclick = async () => {
        await api(`/api/admin/periods/${b.dataset.unlock}/unlock`, {
          method: 'POST',
          body: JSON.stringify({ reason: 'Unlocked from Tier 1 Directorate Dashboard' }),
        });
        renderTier1();
      };
    });
    panel.querySelectorAll('[data-imp]').forEach((b) => {
      b.onclick = () => openJsonImportModal(b.dataset.imp, renderTier1);
    });
  } else if (state.t1Tab === 'approvals') {
    panel.innerHTML = `
      <div class="card">
        <h3 class="card-title">${tx('Institution Coordinator Role Applications (Tier 2 → Approved by Tier 1)','طلبات منسقي المؤسسات (الفئة 2 ← تعتمدها الفئة 1)')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Applicant</th><th>Institution</th><th>Note</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${(roleReqs.requests || [])
                .map(
                  (r) => `<tr>
                    <td><b>${esc(r.applicant_name)}</b><br><small>${esc(r.applicant_email || r.applicant_staff_no)}</small></td>
                    <td>${esc(r.inst_name_en)} ${r.ward_code ? `(${esc(r.ward_code)})` : ''}</td>
                    <td>${esc(r.applicant_note)}</td>
                    <td>${statusPill(r.status)} ${r.review_comment ? `<br><small>${esc(r.review_comment)}</small>` : ''}</td>
                    <td>
                      ${
                        r.status === 'pending'
                          ? `<button class="btn btn-sm btn-ok" data-rr-ok="${r.id}">${esc(t('approve'))}</button>
                             <button class="btn btn-sm btn-danger" data-rr-no="${r.id}">${esc(t('deny'))}</button>`
                          : esc(r.reviewer_name || '-')
                      }
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    panel.querySelectorAll('[data-rr-ok]').forEach((b) => {
      b.onclick = async () => {
        await api(`/api/role-requests/${b.dataset.rrOk}/review`, {
          method: 'POST',
          body: JSON.stringify({ decision: 'approved', comment: 'Approved by Directorate Admin' }),
        });
        renderTier1();
      };
    });
    panel.querySelectorAll('[data-rr-no]').forEach((b) => {
      b.onclick = async () => {
        const c = prompt('Reason for denial:') || 'Denied by Directorate';
        await api(`/api/role-requests/${b.dataset.rrNo}/review`, {
          method: 'POST',
          body: JSON.stringify({ decision: 'denied', comment: c }),
        });
        renderTier1();
      };
    });
  } else if (state.t1Tab === 'resets') {
    panel.innerHTML = renderPasswordResetQueueHtml(pwResets.requests);
    bindPasswordResetActions(panel, renderTier1);
  } else if (state.t1Tab === 'users') {
    panel.innerHTML = `
      <div class="card">
        <h3 class="card-title">${tx('All Registered Users','كل المستخدمين المسجلين')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Staff No. / Email</th><th>Tier / Role</th><th>Institution / Ward</th><th>Actions</th></tr></thead>
            <tbody>
              ${usersRes.users
                .map(
                  (u) => `<tr>
                    <td><b>${esc(u.full_name)}</b>${u.must_change_password ? ' <span class="pill pill-pending">Reset ✓ (Pending New PW)</span>' : ''}</td>
                    <td>${esc(u.staff_no || '-')}<br><small>${esc(u.email || '')}</small></td>
                    <td>Tier ${u.tier} (${esc(u.role)})</td>
                    <td>${esc(u.inst_name_en || '-')} ${u.ward_code ? `/ ${esc(u.ward_code)}` : ''}</td>
                    <td class="row-inline">
                      <select data-u-tier="${u.id}" style="width:auto">
                        ${[1, 2, 3, 4].map((x) => `<option value="${x}" ${u.tier === x ? 'selected' : ''}>Tier ${x}</option>`).join('')}
                      </select>
                      ${u.tier > 1 && u.staff_no ? `<button class="btn btn-sm btn-warn" data-direct-reset="${u.id}">${esc(t('resetToStaffNo'))}</button>` : ''}
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    panel.querySelectorAll('[data-u-tier]').forEach((sel) => {
      sel.onchange = async () => {
        await api(`/api/admin/users/${sel.dataset.uTier}`, {
          method: 'PATCH',
          body: JSON.stringify({ tier: parseInt(sel.value, 10) }),
        });
        renderTier1();
      };
    });
    bindPasswordResetActions(panel, renderTier1);
  } else if (state.t1Tab === 'myview') {
    await renderPersonalScheduleSection(panel, renderTier1);
  } else {
    await renderAuditLog(panel);
  }
}

/* ================= TIER 2: INSTITUTION COORDINATOR ================= */
async function renderTier2() {
  const root = tierRoot();
  const [dash, analytics, wf, roleReqs, pwResets] = await Promise.all([
    api(`/api/dashboards/institution?period=${state.period}`),
    api(`/api/dashboards/analytics?period=${state.period}`),
    api('/api/dashboards/workforce'),
    api('/api/role-requests'),
    api('/api/password-resets'),
  ]);
  const k = dash.kpis;
  const wardApps = (roleReqs.requests || []).filter((r) => r.requested_role === 'ward_in_charge');
  const pendingPw = (pwResets.requests || []).filter((r) => r.status === 'pending').length;
  const wfT = wf?.totals || { workedHrs: 0, otHrs: 0 };
  const pWorkedSpark = (wf?.perPeriod || []).map((p) => p.worked || 0).filter((v, i, a) => a.slice(i).some(Boolean));
  const pOtSpark = (wf?.perPeriod || []).map((p) => p.ot || 0);

  root.innerHTML = `
    <div class="exec-hero">
      <div class="exec-hero-main">
        <h2 class="exec-hero-title">${esc(state.lang === 'ar' ? dash.institution.name_ar : dash.institution.name_en)}</h2>
        <div class="exec-breadcrumb">
          <span>Dhofar DGHS</span> <span>›</span> <span>Institution Command (Tier 2)</span> <span>›</span> <span>Period ${state.period}</span>
        </div>
        <div class="exec-hero-controls">
          ${periodSelectHtml('t2Period')}
          <button class="btn btn-sm btn-hero-accent" id="btnT2CreateWard" type="button">+ ${esc(t('createWard'))}</button>
        </div>
      </div>
      <div class="exec-hero-sparklines">
        ${svgMiniSparkline(pWorkedSpark, '#7a6fbe', 'YTD Worked Hrs', `${wfT.workedHrs}h`)}
        ${svgMiniSparkline(pOtSpark, '#29bbe3', 'YTD Overtime Hrs', `${wfT.otHrs}h`)}
      </div>
    </div>

    <nav class="exec-nav" aria-label="Institution Navigation">
      <button type="button" class="exec-nav-item ${state.t2Tab === 'analytics' ? 'active' : ''}" data-t2="analytics">
        <span class="nav-ico">${execIcon('analytics')}</span>
        <span class="nav-lbl">Map & Analytics</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t2Tab === 'overview' ? 'active' : ''}" data-t2="overview">
        <span class="nav-ico">${execIcon('wards')}</span>
        <span class="nav-lbl">Wards & Applications <span class="nav-badge muted">${k.wards}</span></span>
      </button>
      <button type="button" class="exec-nav-item ${state.t2Tab === 'resets' ? 'active' : ''}" data-t2="resets">
        <span class="nav-ico">${execIcon('resets')}</span>
        <span class="nav-lbl">Password Resets ${pendingPw ? `<span class="nav-badge">${pendingPw}</span>` : ''}</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t2Tab === 'myview' ? 'active' : ''}" data-t2="myview">
        <span class="nav-ico">${execIcon('nurse')}</span>
        <span class="nav-lbl">My Nurse View</span>
      </button>
    </nav>

    <div class="grid grid-4 kpi-strip">
      <div class="kpi-lexa kpi-indigo">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Wards / Active Staff','الأقسام / الموظفون النشطون')}</div><div class="kpi-value">${k.wards} / ${k.activeStaff}</div></div>
          <span class="kpi-icon-circle">${execIcon('hospital', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill info">Active</span><span class="kpi-sub">Institution roster</span></div>
      </div>
      <div class="kpi-lexa kpi-cyan">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Coverage','التغطية')}</div><div class="kpi-value">${k.coveragePct}%</div></div>
          <span class="kpi-icon-circle">${execIcon('coverage', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill ok">${k.workedHrs}h</span><span class="kpi-sub">vs ${k.dueHrs}h due</span></div>
      </div>
      <div class="kpi-lexa kpi-periwinkle">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('OT (Normal / Ramadan)','العمل الإضافي (عادي / رمضان)')}</div><div class="kpi-value">${k.normalOt}h / ${k.ramadanOt}h</div></div>
          <span class="kpi-icon-circle">${execIcon('ot', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill warn">PO: ${k.poLiability}</span><span class="kpi-sub">Period PO liability</span></div>
      </div>
      <div class="kpi-lexa ${analytics.summary.criticalAlerts ? 'kpi-coral' : 'kpi-emerald'}">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Crisis / Warning Alerts','تنبيهات حرجة / تحذيرية')}</div><div class="kpi-value">${analytics.summary.criticalAlerts} / ${analytics.summary.warningAlerts}</div></div>
          <span class="kpi-icon-circle">${execIcon('alerts', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill ${analytics.summary.criticalAlerts ? 'crit' : 'ok'}">${analytics.summary.criticalAlerts ? 'Critical' : 'Healthy'}</span><span class="kpi-sub">SL:${k.sickDays} EL:${k.emergencyDays} AL:${k.annualDays} ML:${k.maternityDays}</span></div>
      </div>
    </div>

    <div class="rota-quick-bar">
      <b>📊 Live Institution Duty Rota Viewer:</b>
      <div class="row-inline">
        <select id="t2QuickWard">
          ${
            dash.wards.length === 0
              ? '<option value="">No wards created yet</option>'
              : dash.wards
                  .map((w) => `<option value="${esc(w.ward_id)}">${esc(w.code)} — ${esc(w.name)}</option>`)
                  .join('')
          }
        </select>
        <button class="btn btn-sm btn-ok" id="t2OpenClear" type="button" ${dash.wards.length ? '' : 'disabled'}>👁️ View Actual Duty Rota (Clear View)</button>
        <button class="btn btn-sm" id="t2OpenFull" type="button" ${dash.wards.length ? '' : 'disabled'}>🛠️ Inspect Full Rota</button>
      </div>
    </div>

    <div id="t2Panel"></div>
  `;

  document.getElementById('t2Period').onchange = (e) => {
    state.period = parseInt(e.target.value, 10);
    renderTier2();
  };
  document.getElementById('t2OpenClear').onclick = () => {
    const id = document.getElementById('t2QuickWard').value;
    if (id) location.href = `/rota-training/rota-${id}?mode=clear`;
  };
  document.getElementById('t2OpenFull').onclick = () => {
    const id = document.getElementById('t2QuickWard').value;
    if (id) location.href = `/rota-training/rota-${id}?mode=full`;
  };
  document.getElementById('btnT2CreateWard').onclick = () =>
    openCreateWardModal(state.user.institution_id, renderTier2);
  document.querySelectorAll('[data-t2]').forEach((b) => {
    b.onclick = () => {
      state.t2Tab = b.dataset.t2;
      renderTier2();
    };
  });

  const panel = document.getElementById('t2Panel');
  if (state.t2Tab === 'analytics') {
    panel.innerHTML =
      renderDynamicAnalyticsHtml(analytics, wf, { isTier2: true, kpis: k }) +
      renderWorkforceHtml(wf) +
      renderMatrixAndSwotHtml(analytics, wf);
    // One institution is one map pin: the map adds nothing for Tier 2, so it is left out.
    panel.querySelector('#dhofarMap')?.closest('.card')?.remove();
    bindDynamicAnalyticsActions(panel, renderTier2);
  } else if (state.t2Tab === 'resets') {
    panel.innerHTML =
      renderPasswordResetQueueHtml(pwResets.requests) +
      `<div class="card">
         <h3 class="card-title">${tx('Direct Password Reset (Ward In-Charges & Institution Staff)','إعادة تعيين مباشرة (مسؤولو الأقسام وموظفو المؤسسة)')}</h3>
         <div class="table-wrap"><table>
           <thead><tr><th>Name</th><th>Staff No.</th><th>Tier</th><th>Ward</th><th>Action</th></tr></thead>
           <tbody>${(dash.users || [])
             .map(
               (u) => `<tr>
                 <td><b>${esc(u.full_name)}</b></td>
                 <td>${esc(u.staff_no || '-')}</td>
                 <td>Tier ${u.tier}</td>
                 <td>${esc(u.ward_code || '-')}</td>
                 <td>${u.staff_no ? `<button class="btn btn-sm btn-warn" data-direct-reset="${u.id}">${esc(t('resetToStaffNo'))}</button>` : '-'}</td>
               </tr>`
             )
             .join('')}</tbody>
         </table></div>
       </div>`;
    bindPasswordResetActions(panel, renderApp); // renderApp draws the one-time code banner
  } else if (state.t2Tab === 'myview') {
    await renderPersonalScheduleSection(panel, renderTier2);
  } else {
    panel.innerHTML = `${renderWorkforceHtml(wf)}
      <div class="card">
        <h3 class="card-title">${tx('Institution Wards','أقسام المؤسسة')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ward</th><th>Staff</th><th>Worked / Due</th><th>OT (N/R)</th><th>PO</th><th>Alerts</th><th>Rota Views</th></tr></thead>
            <tbody>
              ${dash.wards
                .map(
                  (w) => `<tr>
                    <td><b>${esc(w.code)}</b> — ${esc(w.name)}</td>
                    <td>${w.staff_count}</td>
                    <td>${w.worked_hrs} / ${w.due_hrs}</td>
                    <td>${w.normal_ot} / ${w.ramadan_ot}</td>
                    <td>${w.po_liability}</td>
                    <td>${w.guardrail_alerts}</td>
                    <td class="row-inline">
                      <a class="btn btn-sm btn-outline" href="/rota-training/rota-${w.ward_id}?mode=clear">${esc(t('clearView'))}</a>
                      <a class="btn btn-sm" href="/rota-training/rota-${w.ward_id}?mode=full">${esc(t('inspectRota'))}</a>
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">${tx('Ward Nurse In-Charge Applications (Tier 3 → Approved by Tier 2)','طلبات مسؤولي الأقسام (الفئة 3 ← تعتمدها الفئة 2)')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Applicant</th><th>Target Ward</th><th>Note</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${wardApps
                .map(
                  (r) => `<tr>
                    <td><b>${esc(r.applicant_name)}</b><br><small>${esc(r.applicant_email || r.applicant_staff_no)}</small></td>
                    <td>${esc(r.ward_code)} — ${esc(r.ward_name)}</td>
                    <td>${esc(r.applicant_note)}</td>
                    <td>${statusPill(r.status)}</td>
                    <td>
                      ${
                        r.status === 'pending'
                          ? `<button class="btn btn-sm btn-ok" data-wapp-ok="${r.id}">${esc(t('approve'))}</button>
                             <button class="btn btn-sm btn-danger" data-wapp-no="${r.id}">${esc(t('deny'))}</button>`
                          : esc(r.review_comment || '-')
                      }
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    panel.querySelectorAll('[data-wapp-ok]').forEach((b) => {
      b.onclick = async () => {
        await api(`/api/role-requests/${b.dataset.wappOk}/review`, {
          method: 'POST',
          body: JSON.stringify({ decision: 'approved', comment: 'Approved by Institution Coordinator' }),
        });
        renderTier2();
      };
    });
    panel.querySelectorAll('[data-wapp-no]').forEach((b) => {
      b.onclick = async () => {
        const c = prompt('Reason for denial:') || 'Denied';
        await api(`/api/role-requests/${b.dataset.wappNo}/review`, {
          method: 'POST',
          body: JSON.stringify({ decision: 'denied', comment: c }),
        });
        renderTier2();
      };
    });
  }
}

/* ================= TIER 3: WARD NURSE IN-CHARGE ================= */
async function renderTier3() {
  const root = tierRoot();
  if (!state.user.ward_id) {
    root.innerHTML = noUnitHtml();
    return;
  }
  const [dash, wf, pwResets] = await Promise.all([
    api(`/api/wards/${state.user.ward_id}/dashboard?period=${state.period}`),
    api('/api/dashboards/workforce'),
    api('/api/password-resets'),
  ]);
  const t3 = dash.totals;
  const pendingPw = (pwResets.requests || []).filter((r) => r.status === 'pending').length;
  const pendingReqCount = dash.staffRequests.filter((r) => r.status === 'pending').length;
  const wfT = wf?.totals || { workedHrs: 0, otHrs: 0 };
  const pWorkedSpark = (wf?.perPeriod || []).map((p) => p.worked || 0).filter((v, i, a) => a.slice(i).some(Boolean));
  const pOtSpark = (wf?.perPeriod || []).map((p) => p.ot || 0);

  root.innerHTML = `
    <div class="exec-hero">
      <div class="exec-hero-main">
        <h2 class="exec-hero-title">${esc(dash.ward.inst_name_en)} — ${esc(dash.ward.name)} (${esc(dash.ward.code)})</h2>
        <div class="exec-breadcrumb">
          <span>Dhofar DGHS</span> <span>›</span> <span>Ward In-Charge (Tier 3)</span> <span>›</span> <span>Period ${state.period}</span>
        </div>
        <div class="exec-hero-controls">
          ${periodSelectHtml('t3Period')}
          <a class="btn btn-sm btn-hero" href="/rota-training/rota-${dash.ward.id}?mode=clear">${esc(t('clearView'))}</a>
          <a class="btn btn-sm btn-hero-accent" href="/rota-training/rota-${dash.ward.id}?mode=full">${esc(t('fullMode'))}</a>
          <button class="btn btn-sm btn-hero" id="btnT3Import" type="button">${esc(t('importJson'))}</button>
          <a class="btn btn-sm btn-hero" href="/api/wards/${dash.ward.id}/export">${esc(t('exportJson'))}</a>
        </div>
      </div>
      <div class="exec-hero-sparklines">
        ${svgMiniSparkline(pWorkedSpark, '#7a6fbe', 'Ward YTD Hrs', `${wfT.workedHrs}h`)}
        ${svgMiniSparkline(pOtSpark, '#29bbe3', 'Ward YTD OT', `${wfT.otHrs}h`)}
      </div>
    </div>

    <nav class="exec-nav" aria-label="Ward Navigation">
      <button type="button" class="exec-nav-item ${state.t3Tab === 'overview' ? 'active' : ''}" data-t3="overview">
        <span class="nav-ico">${execIcon('wards')}</span>
        <span class="nav-lbl">Ward Control & Queue ${pendingReqCount ? `<span class="nav-badge">${pendingReqCount}</span>` : ''}</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t3Tab === 'resets' ? 'active' : ''}" data-t3="resets">
        <span class="nav-ico">${execIcon('resets')}</span>
        <span class="nav-lbl">Password Resets ${pendingPw ? `<span class="nav-badge">${pendingPw}</span>` : ''}</span>
      </button>
      <button type="button" class="exec-nav-item ${state.t3Tab === 'myview' ? 'active' : ''}" data-t3="myview">
        <span class="nav-ico">${execIcon('nurse')}</span>
        <span class="nav-lbl">My Nurse View</span>
      </button>
    </nav>

    <div class="grid grid-4 kpi-strip">
      <div class="kpi-lexa kpi-indigo">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Active Ward Staff','موظفو الجناح النشطون')}</div><div class="kpi-value">${t3.staffCount}</div></div>
          <span class="kpi-icon-circle">${execIcon('users', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill info">${esc(dash.ward.code)}</span><span class="kpi-sub">Period ${state.period} roster</span></div>
      </div>
      <div class="kpi-lexa kpi-cyan">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Worked / Due Hrs','ساعات العمل / المستحقة')}</div><div class="kpi-value">${t3.workedHrs} / ${t3.dueHrs}</div></div>
          <span class="kpi-icon-circle">${execIcon('coverage', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill ok">${t3.dueHrs ? Math.round((t3.workedHrs / t3.dueHrs) * 100) : 100}%</span><span class="kpi-sub">Hours fulfillment</span></div>
      </div>
      <div class="kpi-lexa kpi-periwinkle">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('OT (Normal / Ramadan)','العمل الإضافي (عادي / رمضان)')}</div><div class="kpi-value">${t3.normalOt} / ${t3.ramadanOt}</div></div>
          <span class="kpi-icon-circle">${execIcon('ot', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill warn">PO: ${t3.finalPoLiability}</span><span class="kpi-sub">Final PO balance sum</span></div>
      </div>
      <div class="kpi-lexa ${t3.guardrailAlerts ? 'kpi-coral' : 'kpi-emerald'}">
        <div class="kpi-lexa-top">
          <div><div class="kpi-label">${tx('Alerts / Requests','التنبيهات / الطلبات')}</div><div class="kpi-value">${t3.guardrailAlerts} / ${pendingReqCount}</div></div>
          <span class="kpi-icon-circle">${execIcon('alerts', 22)}</span>
        </div>
        <div class="kpi-lexa-foot"><span class="kpi-badge-pill ${pendingPw ? 'crit' : 'ok'}">PW: ${pendingPw}</span><span class="kpi-sub">Pending nurse & reset tasks</span></div>
      </div>
    </div>

    <div id="t3Panel"></div>
  `;

  document.getElementById('t3Period').onchange = (e) => {
    state.period = parseInt(e.target.value, 10);
    renderTier3();
  };
  document.getElementById('btnT3Import').onclick = () => openJsonImportModal(dash.ward.id, renderTier3);
  document.querySelectorAll('[data-t3]').forEach((b) => {
    b.onclick = () => {
      state.t3Tab = b.dataset.t3;
      renderTier3();
    };
  });

  const panel = document.getElementById('t3Panel');
  if (state.t3Tab === 'resets') {
    panel.innerHTML =
      renderPasswordResetQueueHtml(pwResets.requests) +
      `<div class="card">
         <h3 class="card-title">${state.lang === 'ar' ? 'حسابات موظفي الجناح' : 'Ward Staff Accounts'}</h3>
         <div class="table-wrap"><table>
           <thead><tr><th>Name</th><th>Staff No.</th><th>Account</th><th>Action</th></tr></thead>
           <tbody>${(dash.staffKpis || [])
             .map((r) => {
               const expired = r.activation_expires_at && new Date(r.activation_expires_at) < new Date();
               const ar = state.lang === 'ar';
               const locked = r.locked_until && new Date(r.locked_until) > new Date();
               const status = !r.user_id
                 ? (ar ? 'غير مفتوح' : 'Not opened')
                 : locked
                 ? (ar ? `مقفل حتى ${new Date(r.locked_until).toLocaleTimeString('en-GB')}` : `Locked until ${new Date(r.locked_until).toLocaleTimeString('en-GB')}`)
                 : r.must_change_password
                 ? expired
                   ? (ar ? 'انتهت مهلة الدخول الأول' : 'First sign-in window expired')
                   : (ar ? `مفتوح للدخول الأول حتى ${new Date(r.activation_expires_at || Date.now()).toLocaleDateString('en-GB')}` : `Open for first sign-in until ${new Date(r.activation_expires_at || Date.now()).toLocaleDateString('en-GB')}`)
                 : (ar ? 'نشط' : 'Active') + (r.last_login_at ? (ar ? ` · آخر دخول ${new Date(r.last_login_at).toLocaleDateString('en-GB')}` : ` · last login ${new Date(r.last_login_at).toLocaleDateString('en-GB')}`) : '');
               return `<tr>
                 <td><b>${esc(r.full_name)}</b></td>
                 <td>${esc(r.staff_no || '-')}</td>
                 <td>${esc(status)}</td>
                 <td>${
                   r.staff_no
                     ? `<button class="btn btn-sm ${r.user_id ? 'btn-warn' : 'btn-success'}" data-ward="${dash.ward.id}" data-activate="${r.staff_member_id}">${esc(t(r.user_id ? 'resetToStaffNo' : 'activateLogin'))}</button>`
                     : '-'
                 }</td>
               </tr>`;
             })
             .join('')}</tbody>
         </table></div>
       </div>`;
    bindPasswordResetActions(panel, renderApp); // renderApp draws the one-time code banner
  } else if (state.t3Tab === 'myview') {
    await renderPersonalScheduleSection(panel, renderTier3);
  } else {
    panel.innerHTML = `${renderWorkforceHtml(wf)}
      <div class="card">
        <h3 class="card-title">${tx('Staff AL, EDD & On-Call Extra Hours (Supervisor Review Queue)','طلبات الموظفين: السنوية والولادة والاستدعاء (قائمة المراجعة)')}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Staff</th><th>Type</th><th>Dates / Hours</th><th>Note</th><th>Status</th><th>Review Actions</th></tr></thead>
            <tbody>
              ${dash.staffRequests
                .map(
                  (r) => `<tr>
                    <td><b>${esc(r.submitted_by_name)}</b><br><small>${esc(r.submitted_by_staff_no || '')}</small></td>
                    <td>${
                      r.request_type === 'AL_SUGGESTION'
                        ? 'Annual Leave (AL)'
                        : r.request_type === 'ONCALL_HOURS'
                        ? '📞 On-Call Extra Hours'
                        : 'Maternity EDD'
                    }</td>
                    <td class="ltr-num">${
                      r.request_type === 'AL_SUGGESTION'
                        ? `${dmy(r.start_date)} → ${dmy(r.return_date)}`
                        : r.request_type === 'ONCALL_HOURS'
                        ? `${dmy(r.duty_date)} · <b>${esc(r.oncall_code)}</b> · ${Number(r.actual_hours)}h actual → <b>${Number(r.credited_hours)}h (1.5×)</b>`
                        : `EDD: ${dmy(r.edd_date)}`
                    }</td>
                    <td>${esc(r.note)}</td>
                    <td>${statusPill(r.status)} ${r.review_comment ? `<br><small>${esc(r.review_comment)}</small>` : ''}</td>
                    <td>
                      ${
                        r.status === 'pending'
                          ? `<button class="btn btn-sm btn-ok" data-sr-ok="${r.id}" data-sr-type="${esc(r.request_type)}">${esc(t('approve'))}</button>
                             <button class="btn btn-sm btn-warn" data-sr-no="${r.id}">${esc(t('denyResubmit'))}</button>`
                          : '-'
                      }
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">${tx('Ward Staff KPI Summary (Period ','ملخص مؤشرات موظفي الجناح (الفترة ')}${state.period})</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Des</th><th>St.No</th><th>Name</th><th>Worked</th><th>Due</th><th>Normal OT</th><th>Ramadan OT</th><th>Old PO</th><th>Used PO</th><th>Final PO</th><th>Alerts</th></tr></thead>
            <tbody>
              ${dash.staffKpis
                .map(
                  (s) => `<tr>
                    <td>${esc(s.designation)}</td>
                    <td>${esc(s.staff_no)}</td>
                    <td><b>${esc(s.full_name)}</b></td>
                    <td>${s.worked_hrs ?? 0}</td>
                    <td>${s.due_hrs ?? 0}</td>
                    <td>${s.normal_ot ?? 0}</td>
                    <td>${s.ramadan_ot ?? 0}</td>
                    <td>${s.opening_po ?? 0}</td>
                    <td>${s.po_used ?? 0}</td>
                    <td><b>${s.final_po ?? 0}</b></td>
                    <td>${s.guardrail_alerts ?? 0}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    panel.querySelectorAll('[data-sr-ok]').forEach((b) => {
      b.onclick = async () => {
        const isOc = b.dataset.srType === 'ONCALL_HOURS';
        const sr = dash.staffRequests.find((r) => r.id === b.dataset.srOk) || {};
        const ar = state.lang === 'ar';
        let msg = `${ar ? 'اعتماد طلب' : 'Approve request from'} ${sr.submitted_by_name || ''}${ar ? '؟' : '?'}`;
        if (sr.request_type === 'AL_SUGGESTION') {
          // Leaves are [start, return): who else from this ward is already off in that window?
          const s0 = String(sr.start_date).slice(0, 10);
          const r0 = String(sr.return_date).slice(0, 10);
          const others = (dash.leaves || []).filter(
            (l) => l.staff_no !== sr.staff_no && String(l.start_date).slice(0, 10) < r0 && String(l.return_date).slice(0, 10) > s0
          );
          const names = [...new Set(others.map((l) => l.full_name))];
          msg += names.length
            ? `\n\n⚠️ ${ar ? 'في إجازة أيضاً خلال هذه الفترة' : 'Also on leave in these dates'} (${names.length}/${(dash.staffKpis || []).length}): ${names.join(', ')}`
            : `\n\n✓ ${ar ? 'لا يوجد موظف آخر في إجازة خلال هذه الفترة' : 'No other ward staff on leave in these dates'}`;
        }
        if (!confirm(msg)) return;
        const res = await api(`/api/staff-requests/${b.dataset.srOk}/review`, {
          method: 'POST',
          body: JSON.stringify({
            decision: 'approved',
            comment: isOc ? 'Approved and applied to ward duty rota (1.5×)' : 'Approved and added to ward planned leaves',
          }),
        });
        if (isOc && res.appliedDuty) {
          state.resetBanner = `Approved ${res.appliedDuty.cell} on ${res.appliedDuty.dutyDate} (Period ${res.appliedDuty.periodNumber}) — +${res.appliedDuty.creditedHours}h credited @ 1.5×!`;
        }
        renderApp();
      };
    });
    panel.querySelectorAll('[data-sr-no]').forEach((b) => {
      b.onclick = async () => {
        const comment = prompt('Comment for staff nurse (required for resubmission):');
        if (!comment) return;
        await api(`/api/staff-requests/${b.dataset.srNo}/review`, {
          method: 'POST',
          body: JSON.stringify({ decision: 'denied_resubmit', comment }),
        });
        renderTier3();
      };
    });
  }
}

// ===================== Audit log (Tier 1) =====================
const AUDIT_I18N = {
  ar: {
    title: 'سجل التدقيق',
    search: 'بحث: المستخدم أو الإجراء',
    allInst: 'كل المؤسسات',
    allActions: 'كل الإجراءات',
    range: 'الفترة الزمنية',
    today: 'اليوم',
    week: 'آخر 7 أيام',
    month: 'آخر 30 يوماً',
    year: 'هذه السنة',
    period: 'فترة الجدول',
    custom: 'مخصص',
    from: 'من',
    to: 'إلى',
    shown: 'المعروض',
    none: 'لا توجد سجلات لهذه التصفية.',
    yesterday: 'أمس',
    scope: 'النطاق',
    actor: 'المستخدم',
    system: 'النظام',
    limitNote: 'يُعرض أحدث 250 سجلاً للتصفية المختارة.',
    groups: {
      auth: 'الدخول والحسابات',
      ward: 'الجداول',
      staff_request: 'طلبات الموظفين',
      role_request: 'طلبات الأدوار',
      password_reset: 'إعادة تعيين كلمة المرور',
      staffing: 'الموقف اليومي',
      admin: 'الإدارة',
    },
    actions: {
      'auth.login': 'تسجيل دخول',
      'auth.passkey_login': 'دخول بالبصمة',
      'auth.register': 'تسجيل حساب جديد',
      'auth.change_password': 'تغيير كلمة المرور',
      'auth.mfa_enabled': 'تفعيل التحقق بخطوتين',
      'auth.mfa_disabled': 'إيقاف التحقق بخطوتين',
      'auth.passkey_registered': 'تسجيل بصمة',
      'ward.state_save': 'حفظ الجدول',
      'ward.create': 'إنشاء قسم',
      'ward.import_json': 'استيراد جدول',
      'ward.link_user': 'ربط مستخدم بالقسم',
      'staff_request.submit': 'تقديم طلب موظف',
      'staff_request.resubmit': 'إعادة تقديم طلب موظف',
      'staff_request.approved': 'اعتماد طلب موظف',
      'staff_request.rejected': 'رفض طلب موظف',
      'role_request.submit': 'طلب ترقية دور',
      'role_request.approved': 'اعتماد ترقية دور',
      'role_request.rejected': 'رفض ترقية دور',
      'password_reset.request': 'طلب إعادة تعيين',
      'password_reset.activation_code': 'فتح الحساب (إعادة تعيين)',
      'staffing.min_available': 'تحديث الحد الأدنى للقسم',
      'staffing.al_entitlement': 'تحديث الاستحقاق السنوي',
      'admin.user_update': 'تعديل مستخدم',
      'admin.institution_create': 'إضافة مؤسسة',
      'admin.period_force_unlock': 'فك إقفال فترة',
    },
  },
  en: {
    title: 'Audit log',
    search: 'Search: user or action',
    allInst: 'All institutions',
    allActions: 'All actions',
    range: 'Time range',
    today: 'Today',
    week: 'Last 7 days',
    month: 'Last 30 days',
    year: 'This year',
    period: 'Rota period',
    custom: 'Custom',
    from: 'From',
    to: 'To',
    shown: 'Showing',
    none: 'No entries for this filter.',
    yesterday: 'Yesterday',
    scope: 'Scope',
    actor: 'User',
    system: 'system',
    limitNote: 'The latest 250 entries for the chosen filter are shown.',
    groups: {
      auth: 'Sign-in & accounts',
      ward: 'Rotas',
      staff_request: 'Staff requests',
      role_request: 'Role requests',
      password_reset: 'Password resets',
      staffing: 'Staffing overview',
      admin: 'Administration',
    },
    actions: {
      'auth.login': 'Signed in',
      'auth.passkey_login': 'Signed in with biometrics',
      'auth.register': 'Registered an account',
      'auth.change_password': 'Changed password',
      'auth.mfa_enabled': 'Enabled two-step verification',
      'auth.mfa_disabled': 'Disabled two-step verification',
      'auth.passkey_registered': 'Registered a passkey',
      'ward.state_save': 'Saved rota',
      'ward.create': 'Created unit',
      'ward.import_json': 'Imported rota',
      'ward.link_user': 'Linked user to unit',
      'staff_request.submit': 'Submitted staff request',
      'staff_request.resubmit': 'Resubmitted staff request',
      'staff_request.approved': 'Approved staff request',
      'staff_request.rejected': 'Rejected staff request',
      'role_request.submit': 'Requested role upgrade',
      'role_request.approved': 'Approved role upgrade',
      'role_request.rejected': 'Rejected role upgrade',
      'password_reset.request': 'Requested password reset',
      'password_reset.activation_code': 'Reopened account (reset)',
      'staffing.min_available': 'Updated unit minimum',
      'staffing.al_entitlement': 'Updated AL entitlement',
      'admin.user_update': 'Edited user',
      'admin.institution_create': 'Added institution',
      'admin.period_force_unlock': 'Force-unlocked period',
    },
  },
};
function au(key) {
  const d = AUDIT_I18N[state.lang] || AUDIT_I18N.en;
  return d[key] ?? AUDIT_I18N.en[key] ?? key;
}
function auditActionLabel(action) {
  return au('actions')[action] || AUDIT_I18N.en.actions[action] || action;
}
state.audit = { range: 'week', from: '', to: '', institutionId: '', group: '', q: '' };

function auditRange() {
  const f = state.audit;
  const today = new Date();
  const ymdLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const back = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    return ymdLocal(d);
  };
  if (f.range === 'today') return { from: ymdLocal(today), to: ymdLocal(today) };
  if (f.range === 'week') return { from: back(6), to: ymdLocal(today) };
  if (f.range === 'month') return { from: back(29), to: ymdLocal(today) };
  if (f.range === 'year') return { from: `${today.getFullYear()}-01-01`, to: ymdLocal(today) };
  if (f.range === 'period' && state.yearStart) {
    const start = soAddDays(state.yearStart, (state.period - 1) * 28);
    return { from: start, to: soAddDays(start, 27) };
  }
  if (f.range === 'custom') return { from: f.from, to: f.to };
  return { from: '', to: '' };
}

function auditDayLabel(ymd) {
  const d = new Date();
  const ymdLocal = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  if (ymd === ymdLocal(d)) return au('today');
  d.setDate(d.getDate() - 1);
  if (ymd === ymdLocal(d)) return au('yesterday');
  return new Date(`${ymd}T12:00:00`).toLocaleDateString(state.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

async function renderAuditLog(panel) {
  const f = state.audit;
  const r = auditRange();
  const qs = new URLSearchParams({ limit: '250' });
  if (r.from) qs.set('from', r.from);
  if (r.to) qs.set('to', r.to);
  if (f.institutionId) qs.set('institutionId', f.institutionId);
  if (f.group) qs.set('action', `${f.group}.`);
  if (f.q) qs.set('q', f.q);
  panel.innerHTML = `<div class="card so-empty" aria-busy="true">${esc(so('loading'))}</div>`;
  let logs;
  try {
    logs = (await api(`/api/admin/audit-logs?${qs}`)).logs;
  } catch (e) {
    panel.innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div>`;
    return;
  }
  const byDay = new Map();
  for (const l of logs) {
    const d = new Date(l.created_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(l);
  }
  const instName = (l) => (state.lang === 'ar' ? l.inst_name_ar || l.inst_name_en : l.inst_name_en) || '';
  const time = (iso) => new Date(iso).toLocaleTimeString(state.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  const groups = Object.entries(au('groups'));
  panel.innerHTML = `
    <section class="card" aria-labelledby="auH">
      <h3 class="card-title" id="auH">${esc(au('title'))} <span class="so-sum">· ${esc(au('shown'))} ${logs.length}</span></h3>
      <div class="so-toolbar">
        <input type="search" id="auQ" value="${esc(f.q)}" placeholder="${esc(au('search'))}" aria-label="${esc(au('search'))}" />
        <label class="visually-hidden" for="auInst">${esc(au('scope'))}</label>
        <select id="auInst"><option value="">${esc(au('allInst'))}</option>${state.institutions
          .map((i) => `<option value="${esc(i.id)}" ${f.institutionId === i.id ? 'selected' : ''}>${esc(state.lang === 'ar' ? i.name_ar : i.name_en)}</option>`)
          .join('')}</select>
        <label class="visually-hidden" for="auGroup">${esc(au('allActions'))}</label>
        <select id="auGroup"><option value="">${esc(au('allActions'))}</option>${groups
          .map(([k, v]) => `<option value="${k}" ${f.group === k ? 'selected' : ''}>${esc(v)}</option>`)
          .join('')}</select>
        <label class="visually-hidden" for="auRange">${esc(au('range'))}</label>
        <select id="auRange">${['today', 'week', 'month', 'year', 'period', 'custom']
          .map((k) => `<option value="${k}" ${f.range === k ? 'selected' : ''}>${esc(au(k))}${k === 'period' ? ` ${state.period}` : ''}</option>`)
          .join('')}</select>
        ${
          f.range === 'custom'
            ? `<label class="so-min">${esc(au('from'))} <input type="date" id="auFrom" value="${esc(f.from)}" /></label>
               <label class="so-min">${esc(au('to'))} <input type="date" id="auTo" value="${esc(f.to)}" /></label>`
            : ''
        }
      </div>
      ${
        !logs.length
          ? `<p class="so-empty">${esc(au('none'))}</p>`
          : [...byDay.entries()]
              .map(
                ([day, rows]) => `<h4 class="au-day">${esc(auditDayLabel(day))} <span class="so-sum">· ${rows.length}</span></h4>
          <ul class="au-list">${rows
            .map(
              (l) => `<li class="au-row">
                <time datetime="${esc(l.created_at)}">${time(l.created_at)}</time>
                <span class="au-act" dir="auto"><b>${esc(auditActionLabel(l.action))}</b> <code>${esc(l.action)}</code></span>
                <span class="au-who"><bdi dir="ltr">${esc(l.actor_email || au('system'))}</bdi>${l.actor_tier ? ` <small>T${l.actor_tier}</small>` : ''}</span>
                <span class="au-scope" dir="auto">${esc(instName(l))}${l.ward_code ? ` · ${esc(l.ward_code)}` : ''}</span>
              </li>`
            )
            .join('')}</ul>`
              )
              .join('')
      }
      ${logs.length >= 250 ? `<p class="so-sum">${esc(au('limitNote'))}</p>` : ''}
    </section>`;
  const rerun = () => renderAuditLog(panel);
  let timer;
  panel.querySelector('#auQ').oninput = (e) => {
    f.q = e.target.value.trim();
    clearTimeout(timer);
    timer = setTimeout(rerun, 350);
  };
  panel.querySelector('#auInst').onchange = (e) => {
    f.institutionId = e.target.value;
    rerun();
  };
  panel.querySelector('#auGroup').onchange = (e) => {
    f.group = e.target.value;
    rerun();
  };
  panel.querySelector('#auRange').onchange = (e) => {
    f.range = e.target.value;
    rerun();
  };
  panel.querySelectorAll('#auFrom, #auTo').forEach((el) => {
    el.onchange = () => {
      f.from = panel.querySelector('#auFrom').value;
      f.to = panel.querySelector('#auTo').value;
      if (f.from && f.to) rerun();
    };
  });
}

// ===================== Shared shell (Tiers 1–3) + Staffing Overview =====================
const SO_I18N = {
  ar: {
    navStaffing: 'الموقف اليومي',
    navAnalytics: 'التحليلات',
    navUnits: 'الأقسام والمؤسسات',
    navUnitsT2: 'الأقسام والطلبات',
    navApprovals: 'الاعتمادات',
    navAccounts: 'إعادة تعيين الحسابات',
    navUsers: 'المستخدمون',
    navAudit: 'سجل التدقيق',
    navMine: 'جدولي',
    navWard: 'لوحة الجناح',
    navRota: 'جدول الجناح',
    navStaffAccounts: 'حسابات الموظفين',
    more: 'المزيد',
    menu: 'القائمة',
    needsAction: 'بحاجة لإجراء',
    title: 'الموقف اليومي للقوى العاملة',
    dhofar: 'محافظة ظفار',
    allWilayats: 'كل الولايات',
    allInstitutions: 'كل المؤسسات',
    allUnits: 'كل الأقسام',
    wilayat: 'الولاية',
    institution: 'المؤسسة',
    unit: 'القسم',
    date: 'التاريخ',
    today: 'اليوم',
    prevDay: 'اليوم السابق',
    nextDay: 'اليوم التالي',
    total: 'إجمالي الموظفين',
    available: 'متاح',
    off: 'راحة',
    annual: 'إجازة سنوية',
    sick: 'إجازة مرضية',
    maternity: 'إجازة أمومة',
    other: 'إجازات أخرى',
    unrostered: 'غير مُدرج بالجدول',
    howCounted: 'كيف تُحسب هذه الأرقام؟',
    countedNote:
      'يُحتسب كل موظف بحالة واحدة فقط في اليوم: رمز الجدول أولاً، ثم الإجازة المخططة إن كانت خانة الجدول فارغة، وإلا فهو غير مُدرج. لذلك مجموع الحالات يساوي الإجمالي.',
    rule_available: 'رمز دوام بساعات عمل (M، A، E، N، COV، ورديات رمضان…)',
    rule_off: 'رموز الراحة: O، PO، PH، OC، AMC، APP',
    rule_annual: 'AL في الجدول، أو إجازة سنوية مخططة في يوم فارغ',
    rule_sick: 'SL في الجدول، أو إجازة مرضية مخططة في يوم فارغ',
    rule_maternity: 'ML في الجدول، أو إجازة أمومة مخططة في يوم فارغ',
    rule_other: 'أي إجازة أو تدريب أو خروج آخر (EL، OJT، STD، TRA…) أو رمز غير معروف',
    rule_unrostered: 'لا رمز في الجدول ولا إجازة مخططة لذلك اليوم',
    statusToday: 'الموظفون حسب الحالة',
    availability: 'المتاحون عبر الأيام',
    leaveByType: 'الإجازات حسب النوع',
    leaveByTypeSub: 'أيام-موظف خلال الفترة المعروضة',
    compareUnits: 'مقارنة الأقسام: نسبة المتاحين',
    compareSub: 'الأقسام الأقل من الحد الأدنى تظهر أولاً باللون الأحمر',
    calendar: 'تقويم الجدول والإجازات',
    staffList: 'قائمة الموظفين',
    minimum: 'الحد الأدنى',
    minHelp: 'أقل عدد من الموظفين المتاحين يومياً لهذا القسم',
    minNotSet: 'غير محدد',
    belowMin: 'أقل من الحد الأدنى',
    of: 'من',
    search: 'بحث بالاسم أو الرقم الوظيفي',
    jobTitle: 'المسمى الوظيفي',
    status: 'الحالة',
    allJobs: 'كل المسميات',
    allStatuses: 'كل الحالات',
    staffNo: 'الرقم الوظيفي',
    name: 'الاسم',
    rota7: 'الجدول (7 أيام)',
    alTaken: 'سنوية مأخوذة',
    alRemaining: 'سنوية متبقية',
    upcoming: 'الإجازة القادمة',
    notSet: 'غير محدد',
    showing: 'المعروض',
    clearFilters: 'مسح التصفية',
    viewTable: 'عرض كجدول',
    viewChart: 'عرض كرسم',
    noData: 'لا يوجد موظفون في هذا النطاق بعد. أنشئ قسماً وأضف طاقمه من صفحة الجدول.',
    entitlement: 'الاستحقاق السنوي (أيام)',
    save: 'حفظ',
    close: 'إغلاق',
    until: 'حتى',
    calcAl: 'المأخوذ = أيام الإجازة السنوية من 1 يناير حتى التاريخ المحدد. المتبقي = الاستحقاق − المأخوذ (الإجازات القادمة غير مخصومة).',
    calTooBig: 'اختر مؤسسة أو قسماً لعرض التقويم.',
    openRota: 'فتح جدول القسم',
    minLine: 'الحد الأدنى',
    loading: 'جارٍ التحميل…',
    saved: 'تم الحفظ',
    percentOfTotal: 'من الإجمالي',
    pctAvailable: 'نسبة المتاحين',
    day: 'اليوم',
    count: 'العدد',
    returns: 'يعود',
    groupBy: 'تجميع',
    noUnitsYet: 'لا أقسام بعد',
    group_none: 'بدون',
    group_institution: 'المؤسسة',
    group_unit: 'القسم',
    group_job: 'المسمى الوظيفي',
    group_status: 'الحالة',
  },
  en: {
    navStaffing: 'Staffing today',
    navAnalytics: 'Analytics',
    navUnits: 'Units & institutions',
    navUnitsT2: 'Units & requests',
    navApprovals: 'Approvals',
    navAccounts: 'Account resets',
    navUsers: 'Users',
    navAudit: 'Audit log',
    navMine: 'My schedule',
    navWard: 'Ward dashboard',
    navRota: 'Ward rota',
    navStaffAccounts: 'Staff accounts',
    more: 'More',
    menu: 'Menu',
    needsAction: 'Needs action',
    title: 'Staffing Overview',
    dhofar: 'Dhofar Governorate',
    allWilayats: 'All Wilayats',
    allInstitutions: 'All institutions',
    allUnits: 'All units',
    wilayat: 'Wilayat',
    institution: 'Institution',
    unit: 'Unit',
    date: 'Date',
    today: 'Today',
    prevDay: 'Previous day',
    nextDay: 'Next day',
    total: 'Total staff',
    available: 'Available',
    off: 'Off',
    annual: 'Annual leave',
    sick: 'Sick leave',
    maternity: 'Maternity leave',
    other: 'Other leave',
    unrostered: 'Not rostered',
    howCounted: 'How are these figures counted?',
    countedNote:
      'Each person counts under exactly one status per day: the rota code first, then a planned leave if the rota cell is empty, otherwise "not rostered". So the statuses always add up to the total.',
    rule_available: 'A rota code with working hours (M, A, E, N, COV, Ramadan shifts…)',
    rule_off: 'Rest codes: O, PO, PH, OC, AMC, APP',
    rule_annual: 'AL in the rota, or a planned annual leave on an empty day',
    rule_sick: 'SL in the rota, or a planned sick leave on an empty day',
    rule_maternity: 'ML in the rota, or a planned maternity leave on an empty day',
    rule_other: 'Any other leave, training or exit code (EL, OJT, STD, TRA…) or an unknown code',
    rule_unrostered: 'No rota code and no planned leave for that day',
    statusToday: 'Staff by status',
    availability: 'Available staff over time',
    leaveByType: 'Leave by type',
    leaveByTypeSub: 'person-days in the period shown',
    compareUnits: 'Units compared: % available',
    compareSub: 'Units below their minimum are listed first, in red',
    calendar: 'Rota & leave calendar',
    staffList: 'Staff list',
    minimum: 'Minimum',
    minHelp: 'Fewest available staff this unit needs per day',
    minNotSet: 'not set',
    belowMin: 'Below minimum',
    of: 'of',
    search: 'Search by name or Staff No.',
    jobTitle: 'Job title',
    status: 'Status',
    allJobs: 'All job titles',
    allStatuses: 'All statuses',
    staffNo: 'Staff No.',
    name: 'Name',
    rota7: 'Rota (7 days)',
    alTaken: 'AL taken',
    alRemaining: 'AL remaining',
    upcoming: 'Upcoming leave',
    notSet: 'not set',
    showing: 'Showing',
    clearFilters: 'Clear filters',
    viewTable: 'View as table',
    viewChart: 'View as chart',
    noData: 'No staff in this scope yet. Create a unit and add its staff from the rota page.',
    entitlement: 'Annual entitlement (days)',
    save: 'Save',
    close: 'Close',
    until: 'until',
    calcAl: 'Taken = annual leave days from 1 January to the selected date. Remaining = entitlement − taken (upcoming leave not deducted).',
    calTooBig: 'Select an institution or unit to see the calendar.',
    openRota: 'Open unit rota',
    minLine: 'minimum',
    loading: 'Loading…',
    saved: 'Saved',
    percentOfTotal: 'of total',
    pctAvailable: '% available',
    day: 'Day',
    count: 'Count',
    returns: 'returns',
    groupBy: 'Group by',
    noUnitsYet: 'no units yet',
    group_none: 'none',
    group_institution: 'institution',
    group_unit: 'unit',
    group_job: 'job title',
    group_status: 'status',
  },
};
function so(key) {
  return (SO_I18N[state.lang] || SO_I18N.en)[key] ?? SO_I18N.en[key] ?? key;
}
const SO_STATUSES = ['available', 'off', 'annual', 'sick', 'maternity', 'other', 'unrostered'];
const SO_JOB_TITLES = {
  SN: { en: 'Staff Nurse', ar: 'ممرض/ة' },
  SSN: { en: 'Senior Staff Nurse', ar: 'ممرض/ة أول' },
  MW: { en: 'Midwife', ar: 'قابلة' },
  SMW: { en: 'Senior Midwife', ar: 'قابلة أولى' },
  CN: { en: 'Charge Nurse', ar: 'ممرض/ة مسؤول' },
  HN: { en: 'Head Nurse', ar: 'رئيس/ة تمريض' },
};
function soJob(code) {
  const j = SO_JOB_TITLES[String(code || '').toUpperCase()];
  return j ? `${j[state.lang] || j.en} (${code})` : code || '—';
}
function soName(o) {
  if (!o) return '';
  return state.lang === 'ar' ? o.ar || o.en : o.en || o.ar;
}
function soDate(ymdStr) {
  if (!ymdStr) return '—';
  const [y, m, d] = ymdStr.split('-');
  return `<bdi dir="ltr">${d}/${m}/${y}</bdi>`;
}
function soShortDate(ymdStr) {
  const [, m, d] = ymdStr.split('-');
  return `${d}/${m}`;
}
function soAddDays(ymdStr, n) {
  const [y, m, d] = ymdStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
function soPill(status, code) {
  if (!status) return '—';
  return `<span class="st-pill ${status}" style="--st:var(--st-${status})">${esc(so(status))}${code ? ` <bdi dir="ltr">${esc(code)}</bdi>` : ''}</span>`;
}
function soCodeLabel(code) {
  const c = state.codes?.[code];
  return c ? `${code} · ${state.lang === 'ar' ? c.ar : c.en}` : code;
}
function soStatusOfCode(code) {
  if (code === 'AL') return 'annual';
  if (code === 'SL') return 'sick';
  if (code === 'ML') return 'maternity';
  return 'other';
}

state.page = sessionStorage.getItem('p2_page') || 'staffing';
state.so = { date: '', wilayat: '', institutionId: '', wardId: '', q: '', job: '', status: '', sort: 'unit', dir: 1, unitView: 'chart', groupBy: 'institution' };
state.needs = {};

function noUnitHtml() {
  return `<div class="card"><div class="alert alert-info">${tx(
    'Your account works, but it is not linked to a rota unit yet, so there is no rota to open. Ask the Nursing Directorate to link your account, and give them your Staff Number and health institution.',
    'حسابك يعمل، لكنه غير مرتبط بجدول أي وحدة بعد، لذلك لا يوجد جدول لفتحه. اطلب من دائرة التمريض ربط حسابك، مع ذكر رقمك الوظيفي ومؤسستك الصحية.'
  )}</div></div>`;
}

function tierRoot() {
  return document.getElementById('shellMain') || document.getElementById('appRoot');
}

function shellNavItems(u) {
  const items = [{ id: 'staffing', ico: 'today', lbl: so('navStaffing') }];
  if (u.tier === 1) {
    items.push(
      { id: 'tab:analytics', ico: 'analytics', lbl: so('navAnalytics') },
      { id: 'tab:overview', ico: 'wards', lbl: so('navUnits') },
      { id: 'tab:approvals', ico: 'approvals', lbl: so('navApprovals'), count: 'approvals' },
      { id: 'tab:resets', ico: 'resets', lbl: so('navAccounts'), count: 'resets' },
      { id: 'tab:users', ico: 'users', lbl: so('navUsers') },
      { id: 'tab:audit', ico: 'audit', lbl: so('navAudit') },
      { id: 'tab:myview', ico: 'nurse', lbl: so('navMine') }
    );
  } else if (u.tier === 2) {
    items.push(
      { id: 'tab:analytics', ico: 'analytics', lbl: so('navAnalytics') },
      { id: 'tab:overview', ico: 'wards', lbl: so('navUnitsT2'), count: 'approvals' },
      { id: 'tab:resets', ico: 'resets', lbl: so('navAccounts'), count: 'resets' },
      { id: 'tab:myview', ico: 'nurse', lbl: so('navMine') }
    );
  } else {
    items.push(
      { id: 'tab:overview', ico: 'analytics', lbl: so('navWard'), count: 'approvals' },
      { id: 'rota', ico: 'rota', lbl: so('navRota'), href: `/rota-training/rota-${encodeURIComponent(u.ward_id || '')}?mode=clear` },
      { id: 'tab:resets', ico: 'resets', lbl: so('navStaffAccounts'), count: 'resets' },
      { id: 'tab:myview', ico: 'nurse', lbl: so('navMine') }
    );
  }
  return items;
}

function currentNavId(u) {
  if (state.page === 'staffing') return 'staffing';
  return `tab:${state[`t${u.tier}Tab`]}`;
}

function renderShell() {
  const u = state.user;
  const root = document.getElementById('appRoot');
  const items = shellNavItems(u);
  const cur = currentNavId(u);
  const PRIMARY_ON_PHONE = 3;
  root.innerHTML = `
    <div class="shell">
      <nav class="side-nav" id="sideNav" aria-label="${esc(so('menu'))}">
        <div class="side-nav-head">${esc(t('tierNames')[u.tier])}</div>
        ${items
          .map((it, i) => {
            const cls = `side-nav-item${i >= PRIMARY_ON_PHONE ? ' overflow' : ''}`;
            const inner = `<span class="nav-ico">${execIcon(it.ico)}</span><span class="nav-lbl">${esc(it.lbl)}</span>${
              it.count ? `<span class="nav-count hidden" data-count="${it.count}"></span>` : ''
            }`;
            return it.href
              ? `<a class="${cls}" href="${esc(it.href)}">${inner}</a>`
              : `<button type="button" class="${cls}" data-nav="${esc(it.id)}" ${it.id === cur ? 'aria-current="page"' : ''}>${inner}</button>`;
          })
          .join('')}
        <button type="button" class="side-nav-item side-nav-more" id="navMore" aria-expanded="false"><span class="nav-ico">${execIcon('more')}</span><span class="nav-lbl">${esc(so('more'))}</span></button>
      </nav>
      <div class="shell-main" id="shellMain" data-hero="${cur === 'tab:analytics' || (u.tier === 3 && cur === 'tab:overview') ? '1' : '0'}"></div>
    </div>`;
  root.querySelectorAll('[data-nav]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.nav;
      if (id === 'staffing') state.page = 'staffing';
      else {
        state.page = 'tier';
        state[`t${u.tier}Tab`] = id.slice(4);
      }
      sessionStorage.setItem('p2_page', state.page);
      renderApp();
      window.scrollTo({ top: 0 });
    };
  });
  const more = document.getElementById('navMore');
  more.onclick = () => {
    const nav = document.getElementById('sideNav');
    const open = nav.classList.toggle('more-open');
    more.setAttribute('aria-expanded', String(open));
  };
  loadNeedsAction();
}

// Pending work the signed-in user can act on, shown in the menu and the header.
async function loadNeedsAction() {
  const u = state.user;
  const pending = (r) => r.status === 'pending';
  const [roles, resets, staffReqs] = await Promise.all([
    u.tier <= 2 ? api('/api/role-requests').catch(() => ({})) : {},
    api('/api/password-resets').catch(() => ({})),
    u.tier === 3 ? api('/api/staff-requests').catch(() => ({})) : {},
  ]);
  const wantRole = u.tier === 1 ? 'institution_coordinator' : 'ward_in_charge';
  const approvals =
    u.tier === 3
      ? (staffReqs.requests || []).filter(pending).length
      : (roles.requests || []).filter((r) => pending(r) && r.requested_role === wantRole && r.user_id !== u.id).length;
  const resetsN = (resets.requests || []).filter(pending).length;
  state.needs = { approvals, resets: resetsN };
  document.querySelectorAll('[data-count]').forEach((el) => {
    const n = state.needs[el.dataset.count] || 0;
    el.textContent = n;
    el.classList.toggle('hidden', !n);
    el.setAttribute('aria-label', `${n} ${so('needsAction')}`);
  });
  const total = approvals + resetsN;
  const btn = document.getElementById('btnNeedsAction');
  if (btn) {
    btn.textContent = `${so('needsAction')}: ${total}`;
    btn.classList.toggle('hidden', !total || u.tier === 3); // Ward In-Charges have the live alert (alerts.js)
    btn.onclick = () => {
      state.page = 'tier';
      state[`t${u.tier}Tab`] = approvals ? (u.tier === 1 ? 'approvals' : 'overview') : 'resets';
      sessionStorage.setItem('p2_page', state.page);
      renderApp();
    };
  }
}

function soCountUp(container) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  container.querySelectorAll('[data-count-to]').forEach((el) => {
    const end = Number(el.dataset.countTo);
    if (!end) return;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 350);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function soFilteredStaff(d) {
  const f = state.so;
  const q = f.q.trim().toLowerCase();
  let rows = d.staff.filter(
    (s) =>
      (!q || s.name.toLowerCase().includes(q) || String(s.staffNo).toLowerCase().includes(q)) &&
      (!f.job || s.designation === f.job) &&
      (!f.status || s.status === f.status)
  );
  const key = {
    staffNo: (s) => s.staffNo,
    name: (s) => s.name,
    job: (s) => s.designation,
    unit: (s) => `${soName(s.institutionName)} ${s.unitCode} ${s.name}`,
    status: (s) => SO_STATUSES.indexOf(s.status),
    alTaken: (s) => s.alTaken,
    alRemaining: (s) => (s.alRemaining == null ? Infinity : s.alRemaining),
    upcoming: (s) => s.upcomingLeave?.start || '9999',
  }[f.sort];
  rows = rows.slice().sort((a, b) => {
    const x = key(a);
    const y = key(b);
    return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * f.dir;
  });
  return rows;
}

function soLineChart(d, single) {
  const W = 640;
  const H = 200;
  const P = { l: 34, r: 12, t: 12, b: 26 };
  const vals = d.series.map((s) => s.available);
  const min = single?.minAvailable ?? null;
  const maxY = Math.max(1, ...vals, ...d.series.map((s) => s.total), min || 0);
  const x = (i) => P.l + (i * (W - P.l - P.r)) / Math.max(1, d.series.length - 1);
  const y = (v) => H - P.b - (v * (H - P.t - P.b)) / maxY;
  const known = (i) => d.series[i].total > 0 && d.series[i].unrostered < d.series[i].total;
  const runs = [];
  vals.forEach((v, i) => {
    if (!known(i)) return runs.push(null);
    if (!runs.length || runs[runs.length - 1] === null) runs.push([]);
    runs[runs.length - 1].push(`${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  });
  const lines = runs
    .filter(Boolean)
    .map((r) => (r.length === 1 ? `<circle cx="${r[0].split(',')[0]}" cy="${r[0].split(',')[1]}" r="2.5" fill="var(--st-available)"/>` : `<polyline points="${r.join(' ')}" fill="none" stroke="var(--st-available)" stroke-width="2.5" stroke-linejoin="round"/>`))
    .join('');
  const gaps = vals
    .map((_, i) => (known(i) ? '' : `<rect x="${(x(i) - (W - P.l - P.r) / Math.max(1, d.series.length - 1) / 2).toFixed(1)}" y="${P.t}" width="${((W - P.l - P.r) / Math.max(1, d.series.length - 1)).toFixed(1)}" height="${H - P.t - P.b}" fill="url(#soHatch)" opacity="0.6"><title>${d.series[i].date} · ${esc(so('v_norota'))}</title></rect>`))
    .join('');
  const totalPts = d.series.map((s, i) => `${x(i).toFixed(1)},${y(s.total).toFixed(1)}`).join(' ');
  const ti = d.series.findIndex((s) => s.date === d.date);
  const grid = [0, Math.round(maxY / 2), maxY]
    .map((g) => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(g)}" y2="${y(g)}" stroke="var(--border)"/><text x="${P.l - 6}" y="${y(g) + 4}" text-anchor="end">${g}</text>`)
    .join('');
  const xl = d.series
    .map((s, i) => (i % 7 === 0 || i === d.series.length - 1 ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${soShortDate(s.date)}</text>` : ''))
    .join('');
  const below = min == null ? '' : vals.map((v, i) => (known(i) && v < min ? `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="var(--st-below)"/>` : '')).join('');
  const summary = `${so('availability')}: ${vals[ti] ?? '—'} ${so('of')} ${d.series[ti]?.total ?? '—'}${min != null ? ` · ${so('minimum')} ${min}` : ''}`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(summary)}" direction="ltr">
    ${grid}
    <polyline points="${totalPts}" fill="none" stroke="var(--st-off)" stroke-width="1.5" stroke-dasharray="2 3"/>
    ${min != null ? `<line x1="${P.l}" x2="${W - P.r}" y1="${y(min)}" y2="${y(min)}" stroke="var(--st-below)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${W - P.r}" y="${y(min) - 4}" text-anchor="end" style="fill:var(--st-below)">${esc(so('minLine'))} ${min}</text>` : ''}
    ${ti >= 0 ? `<line x1="${x(ti)}" x2="${x(ti)}" y1="${P.t}" y2="${H - P.b}" stroke="var(--brand)" stroke-width="1"/>` : ''}
    <defs><pattern id="soHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="var(--border)"/></pattern></defs>
    ${gaps}
    ${lines}
    ${below}
    ${xl}
  </svg>
  <div class="so-legend"><span><i style="background:var(--st-available)"></i>${esc(so('available'))}</span><span><i style="background:var(--st-off)"></i>${esc(so('total'))}</span>${
    min != null ? `<span><i style="background:var(--st-below)"></i>${esc(so('minimum'))}</span>` : ''
  }</div>`;
}

function soSeriesTable(d) {
  return `<div class="table-wrap"><table><thead><tr><th>${esc(so('day'))}</th>${SO_STATUSES.map((s) => `<th>${esc(so(s))}</th>`).join('')}<th>${esc(
    so('total')
  )}</th></tr></thead><tbody>${d.series
    .map((r) => `<tr><td>${soDate(r.date)}</td>${SO_STATUSES.map((s) => `<td>${r[s]}</td>`).join('')}<td>${r.total}</td></tr>`)
    .join('')}</tbody></table></div>`;
}

function soHtml(d) {
  const f = state.so;
  const u = state.user;
  const ind = d.indicators;
  const opts = d.options;
  const single = d.units.length === 1 ? d.units[0] : null;
  const wil = opts.wilayats.find((w) => w.key === d.filter.wilayat);
  const inst = opts.institutions.find((i) => i.id === (d.filter.institutionId || single?.institutionId));
  const crumbs = [];
  if (u.tier === 1) crumbs.push({ lbl: so('dhofar'), act: 'root' });
  if (u.tier === 1 && (wil || inst)) {
    const wk = wil?.key || inst?.wilayatKey;
    const w = opts.wilayats.find((x) => x.key === wk);
    if (w) crumbs.push({ lbl: soName(w), act: `wil:${w.key}` });
  }
  if (inst && (u.tier <= 2 || single)) crumbs.push({ lbl: soName(inst), act: u.tier <= 2 ? `inst:${inst.id}` : '' });
  if (single && (d.filter.wardId || u.tier === 3)) crumbs.push({ lbl: `${single.code} — ${single.name}`, act: '' });

  const instOpts = opts.institutions.filter((i) => !f.wilayat || i.wilayatKey === f.wilayat);
  const wardOpts = opts.wards.filter((w) => (!f.wilayat || w.wilayatKey === f.wilayat) && (!f.institutionId || w.institutionId === f.institutionId));
  const jobs = [...new Set(d.staff.map((s) => s.designation))].sort();
  const rows = soFilteredStaff(d);
  const pct = (n) => (ind.total ? Math.round((n / ind.total) * 100) : 0);
  const eq = `${SO_STATUSES.map((s) => ind[s]).join(' + ')} = ${ind.total}`;
  const sortTh = (k, lbl) =>
    `<th aria-sort="${f.sort === k ? (f.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-sort="${k}">${esc(lbl)}${
      f.sort === k ? (f.dir > 0 ? ' ▲' : ' ▼') : ''
    }</button></th>`;
  const unitsSorted = d.units
    .slice()
    .sort((a, b) => (b.belowMin - a.belowMin) || ((a.availablePct ?? 101) - (b.availablePct ?? 101)));
  const leaveTypes = Object.entries(d.leaveByType).sort((a, b) => b[1] - a[1]);
  const leaveMax = Math.max(1, ...leaveTypes.map(([, v]) => v));
  const calRows = d.calendarIncluded ? rows : [];

  return `
  <div class="so-head">
    <div>
      <h2 class="so-title">${esc(so('title'))}</h2>
      <nav class="so-crumbs" aria-label="breadcrumb">${crumbs
        .map((c, i) =>
          i === crumbs.length - 1 || !c.act
            ? `<span ${i === crumbs.length - 1 ? 'aria-current="page"' : ''}>${esc(c.lbl)}</span>`
            : `<button type="button" data-crumb="${esc(c.act)}">${esc(c.lbl)}</button>`
        )
        .join('<span aria-hidden="true">›</span>')}</nav>
    </div>
    <div class="so-controls">
      ${
        u.tier === 1
          ? `<label>${esc(so('wilayat'))}<select id="soWil"><option value="">${esc(so('allWilayats'))}</option>${opts.wilayats
              .map((w) => `<option value="${esc(w.key)}" ${f.wilayat === w.key ? 'selected' : ''}>${esc(soName(w))}</option>`)
              .join('')}</select></label>
             <label>${esc(so('institution'))}<select id="soInst"><option value="">${esc(so('allInstitutions'))}</option>${instOpts
              .map((i) => `<option value="${esc(i.id)}" ${f.institutionId === i.id ? 'selected' : ''}>${esc(soName(i))}${i.units ? '' : ` (${esc(so('noUnitsYet'))})`}</option>`)
              .join('')}</select></label>`
          : ''
      }
      ${
        u.tier <= 2
          ? `<label>${esc(so('unit'))}<select id="soWard"><option value="">${esc(so('allUnits'))}</option>${wardOpts
              .map((w) => `<option value="${esc(w.id)}" ${f.wardId === w.id ? 'selected' : ''}>${esc(w.code)} — ${esc(w.name)}</option>`)
              .join('')}</select></label>`
          : ''
      }
      <label>${esc(so('date'))}<span class="so-date">
        <button type="button" class="btn btn-sm btn-outline" id="soPrev" aria-label="${esc(so('prevDay'))}">‹</button>
        <input type="date" id="soDate" value="${esc(d.date)}" />
        <button type="button" class="btn btn-sm btn-outline" id="soNext" aria-label="${esc(so('nextDay'))}">›</button>
        <button type="button" class="btn btn-sm" id="soToday">${esc(so('today'))}</button>
      </span></label>
    </div>
  </div>
  ${soFreshnessHtml(d)}

  ${
    !ind.total
      ? `<div class="card so-empty">${esc(so('noData'))}</div>`
      : `
  ${soAnswerHtml(d)}
  ${soForecastHtml(d)}
  <section class="card" aria-labelledby="soStatusH">
    <h3 class="card-title" id="soStatusH">${esc(so('statusToday'))} · ${soDate(d.date)}</h3>
    <div class="so-tiles">
      <button type="button" class="so-tile" data-st="" aria-pressed="${!f.status}" style="--tile:var(--brand)">
        <span class="so-l">${esc(so('total'))}</span><span class="so-n" data-count-to="${ind.total}">${ind.total}</span><span class="so-p">100%</span>
      </button>
      ${SO_STATUSES.map(
        (s) => `<button type="button" class="so-tile" data-st="${s}" aria-pressed="${f.status === s}" style="--tile:var(--st-${s})">
        <span class="so-l">${esc(so(s))}</span><span class="so-n" data-count-to="${ind[s]}">${ind[s]}</span><span class="so-p">${pct(ind[s])}%</span>
      </button>`
      ).join('')}
    </div>
    <div class="so-stack" role="img" aria-label="${esc(SO_STATUSES.map((s) => `${so(s)} ${ind[s]}`).join(', '))}">${SO_STATUSES.filter((s) => ind[s])
      .map((s) => `<span style="width:${(ind[s] / ind.total) * 100}%;background:var(--st-${s})" title="${esc(so(s))}: ${ind[s]}"></span>`)
      .join('')}</div>
    <div class="so-legend">${SO_STATUSES.map((s) => `<span><i style="background:var(--st-${s})"></i>${esc(so(s))} ${ind[s]}</span>`).join('')}</div>
    <details class="so-sum">
      <summary>${esc(so('howCounted'))}</summary>
      <p>${esc(so('countedNote'))}</p>
      <p class="so-eq">${esc(eq)}</p>
      <dl>${SO_STATUSES.map((s) => `<dt><span class="st-dot" style="background:var(--st-${s})"></span>${esc(so(s))}</dt><dd>${esc(so(`rule_${s}`))}</dd>`).join('')}</dl>
    </details>
  </section>

  <div class="so-grid2">
    <section class="card so-chart" aria-labelledby="soAvH">
      <div class="row-inline" style="justify-content:space-between">
        <h3 class="card-title" id="soAvH">${esc(so('availability'))}</h3>
        <button type="button" class="btn btn-sm btn-outline so-view-toggle" data-toggle="series">${esc(f.seriesView === 'table' ? so('viewChart') : so('viewTable'))}</button>
      </div>
      ${f.seriesView === 'table' ? soSeriesTable(d) : soLineChart(d, single)}
    </section>
    <section class="card" aria-labelledby="soLvH">
      <h3 class="card-title" id="soLvH">${esc(so('leaveByType'))}</h3>
      <p class="so-sum" style="margin-top:0">${esc(so('leaveByTypeSub'))} (${soDate(d.from)} – ${soDate(d.to)})</p>
      ${
        leaveTypes.length
          ? `<div class="so-hbar">${leaveTypes
              .map(
                ([code, v]) => `<span>${esc(soCodeLabel(code))}</span>
                <span class="bar"><span style="width:${(v / leaveMax) * 100}%;background:var(--st-${soStatusOfCode(code)})"></span></span>
                <span class="val">${v}</span>`
              )
              .join('')}</div>`
          : `<p class="so-empty">—</p>`
      }
    </section>
  </div>

  ${
    single
      ? `<section class="card"><h3 class="card-title">${esc(so('minimum'))} · ${esc(single.code)}</h3>
          <p class="so-sum" style="margin-top:0">${esc(so('minHelp'))}</p>
          ${soMinControl(single)}
          ${single.belowMin ? `<p class="so-below">⚠ ${esc(so('belowMin'))}: ${single.counts.available} ${esc(so('of'))} ${single.minAvailable}</p>` : ''}
        </section>`
      : `<section class="card" aria-labelledby="soCmpH">
      <div class="row-inline" style="justify-content:space-between">
        <div><h3 class="card-title" id="soCmpH">${esc(so('compareUnits'))}</h3><p class="so-sum" style="margin-top:0">${esc(so('compareSub'))}</p></div>
        <button type="button" class="btn btn-sm btn-outline so-view-toggle" data-toggle="units">${esc(f.unitView === 'table' ? so('viewChart') : so('viewTable'))}</button>
      </div>
      ${
        f.unitView === 'table'
          ? `<div class="table-wrap"><table><thead><tr><th>${esc(so('unit'))}</th><th>${esc(so('institution'))}</th><th>${esc(so('total'))}</th><th>${esc(
              so('available')
            )}</th><th>${esc(so('pctAvailable'))}</th><th>${esc(so('minimum'))}</th></tr></thead><tbody>${unitsSorted
              .map(
                (x) => `<tr><td><button type="button" class="lnk" data-drill="${esc(x.id)}">${esc(x.code)} — ${esc(x.name)}</button></td><td>${esc(
                  soName(x.institutionName)
                )}</td><td>${x.total}</td><td class="${x.belowMin ? 'so-below' : ''}">${x.belowMin ? '⚠ ' : ''}${x.counts.available}</td><td><bdi dir="ltr">${
                  x.availablePct ?? '—'
                }%</bdi></td><td>${soMinControl(x)}</td></tr>`
              )
              .join('')}</tbody></table></div>`
          : `<div class="so-hbar">${unitsSorted
              .map(
                (x) => `<span class="so-unit-row"><button type="button" class="lnk" data-drill="${esc(x.id)}">${esc(x.code)} · ${esc(soName(x.institutionName))}</button></span>
              <span class="bar"><span style="width:${x.availablePct || 0}%;background:${x.belowMin ? 'var(--st-below)' : 'var(--st-available)'}"></span></span>
              <span class="val ${x.belowMin ? 'so-below' : ''}">${x.belowMin ? '⚠ ' : ''}${x.counts.available}/${x.total}${
                  x.minAvailable != null ? ` · ${esc(so('minimum'))} ${x.minAvailable}` : ''
                }</span>`
              )
              .join('')}</div>`
      }
    </section>`
  }

  <details class="card so-fold" id="soList" ${f.listOpen === false ? '' : 'open'} data-fold="listOpen">
    <summary><h3 class="card-title" id="soListH">${esc(so('staffList'))} <span class="so-sum">· ${esc(so('showing'))} ${rows.length} ${esc(so('of'))} ${d.staff.length}</span></h3></summary>
    <div class="so-toolbar">
      <label class="visually-hidden" for="soGroup">${esc(so('groupBy'))}</label>
      <select id="soGroup">${['none', 'institution', 'unit', 'job', 'status']
        .map((g) => `<option value="${g}" ${f.groupBy === g ? 'selected' : ''}>${esc(so('groupBy'))}: ${esc(so(`group_${g}`))}</option>`)
        .join('')}</select>
      <input type="search" id="soQ" value="${esc(f.q)}" placeholder="${esc(so('search'))}" aria-label="${esc(so('search'))}" />
      <label class="visually-hidden" for="soJob">${esc(so('jobTitle'))}</label>
      <select id="soJob"><option value="">${esc(so('allJobs'))}</option>${jobs.map((j) => `<option value="${esc(j)}" ${f.job === j ? 'selected' : ''}>${esc(soJob(j))}</option>`).join('')}</select>
      <label class="visually-hidden" for="soStatus">${esc(so('status'))}</label>
      <select id="soStatus"><option value="">${esc(so('allStatuses'))}</option>${SO_STATUSES.map(
        (s) => `<option value="${s}" ${f.status === s ? 'selected' : ''}>${esc(so(s))}</option>`
      ).join('')}</select>
      ${f.q || f.job || f.status ? `<button type="button" class="btn btn-sm btn-outline" id="soClear">${esc(so('clearFilters'))}</button>` : ''}
    </div>
    <div class="table-wrap"><table class="so-table">
      <thead><tr>${sortTh('staffNo', so('staffNo'))}${sortTh('name', so('name'))}${sortTh('job', so('jobTitle'))}${sortTh('unit', so('unit'))}${sortTh(
        'status',
        so('status')
      )}<th>${esc(so('rota7'))}</th>${sortTh('alTaken', so('alTaken'))}${sortTh('alRemaining', so('alRemaining'))}${sortTh('upcoming', so('upcoming'))}</tr></thead>
      ${soGroups(rows)
        .map(
          ([label, grp]) => `<tbody>${label ? `<tr class="so-group"><th colspan="9" scope="rowgroup" dir="auto">${esc(label)} <span class="so-sum">· ${grp.length}</span></th></tr>` : ''}${grp
        .map(
          (s) => `<tr data-staff="${esc(s.id)}" tabindex="0">
          <td data-l="${esc(so('staffNo'))}"><bdi dir="ltr">${esc(s.staffNo)}</bdi></td>
          <td data-l="${esc(so('name'))}"><b><bdi>${esc(s.name)}</bdi></b></td>
          <td data-l="${esc(so('jobTitle'))}">${esc(soJob(s.designation))}</td>
          <td data-l="${esc(so('unit'))}">${esc(s.unitCode)} · ${esc(soName(s.institutionName))}</td>
          <td data-l="${esc(so('status'))}">${soPill(s.status, s.status === 'available' || s.status === 'off' || s.status === 'other' ? s.code : '')}</td>
          <td data-l="${esc(so('rota7'))}"><span class="rota-strip">${s.rota.map((c, i) => `<span class="${i === 0 ? 'today' : ''}">${esc(c || '·')}</span>`).join('')}</span></td>
          <td data-l="${esc(so('alTaken'))}">${s.alTaken}</td>
          <td data-l="${esc(so('alRemaining'))}">${s.alRemaining == null ? `<span class="so-sum">${esc(so('notSet'))}</span>` : s.alRemaining}</td>
          <td data-l="${esc(so('upcoming'))}">${s.upcomingLeave ? `${esc(s.upcomingLeave.type)} · ${soDate(s.upcomingLeave.start)}` : '—'}</td>
        </tr>`
        )
        .join('')}</tbody>`
        )
        .join('')}
    </table></div>
  </details>

  <details class="card so-fold" ${f.calOpen ? 'open' : ''} data-fold="calOpen">
    <summary><h3 class="card-title" id="soCalH">${esc(so('calendar'))} · ${soDate(d.from)} – ${soDate(d.to)}</h3></summary>
    ${
      d.calendarIncluded
        ? `<div class="so-legend" style="margin-bottom:8px">${SO_STATUSES.map((s) => `<span><i style="background:var(--st-${s})"></i>${esc(so(s))}</span>`).join('')}</div>
      <div class="so-cal" dir="ltr"><table><thead><tr><th></th>${d.days
        .map((x) => `<th class="${x === d.date ? 'today' : ''}">${x.slice(8)}</th>`)
        .join('')}</tr></thead><tbody>${soGroups(calRows)
            .map(
              ([label, grp]) => `${label ? `<tr class="so-group"><th colspan="${d.days.length + 1}" scope="rowgroup" dir="auto" style="text-align:start">${esc(label)}</th></tr>` : ''}${grp
            .map(
              (s) => `<tr><td class="n"><bdi>${esc(s.name)}</bdi> · ${esc(s.unitCode)}</td>${s.calendar
                .map((c, i) =>
                  c
                    ? `<td class="c ${c.s} ${d.days[i] === d.date ? 'today' : ''}" style="${c.s === 'unrostered' ? '' : `background:var(--st-${c.s})`}" title="${esc(
                        `${dmy(d.days[i])} · ${so(c.s)}${c.c ? ` · ${c.c}` : ''}`
                      )}">${esc((c.c || '').slice(0, 3))}</td>`
                    : '<td></td>'
                )
                .join('')}</tr>`
            )
            .join('')}`
            )
            .join('')}</tbody></table></div>`
        : `<p class="so-empty">${esc(so('calTooBig'))}</p>`
    }
  </details>`
  }`;
}

// Splits the (already filtered and sorted) staff rows into labelled groups for the list and the calendar.
function soGroups(rows) {
  const g = state.so.groupBy;
  if (!g || g === 'none') return [['', rows]];
  const keyOf = {
    institution: (s) => soName(s.institutionName),
    unit: (s) => `${s.unitCode} — ${s.unitName} · ${soName(s.institutionName)}`,
    job: (s) => soJob(s.designation),
    status: (s) => so(s.status),
  }[g];
  const m = new Map();
  for (const s of rows) {
    const k = keyOf(s);
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(s);
  }
  return [...m.entries()];
}

// ---------- Main question per tier, 14-day look-ahead, data freshness ----------
const SO_I18N_EXTRA = {
  ar: {
    qWard: 'هل جناحي مغطى بأمان اليوم؟',
    qWardOn: 'هل جناحي مغطى بأمان يوم {d}؟',
    qUnitOn: 'هل هذا القسم مغطى بأمان يوم {d}؟',
    qUnit: 'هل هذا القسم مغطى بأمان اليوم؟',
    qInst: 'أي الأقسام تحتاج مساعدة؟',
    qDhofar: 'أين تحتاج ظفار إلى مساعدة؟',
    yes: 'نعم',
    no: 'لا',
    cannotTell: 'لا يمكن الحكم',
    availableOfMin: '{a} متاح · الحد الأدنى {m}',
    shortBy: 'ينقص {n}',
    noMinSet: 'لم يُحدَّد الحد الأدنى لهذا القسم',
    setNow: 'حدِّده الآن',
    noRotaDay: 'لا يوجد جدول مُدخل لهذا اليوم',
    noStaff: 'لا يوجد موظفون في هذا القسم',
    next14: 'الأيام الـ14 القادمة',
    belowDays: 'أيام تحت الحد الأدنى: {n}',
    noRotaDays: 'أيام بلا جدول: {n}',
    allClear14: 'لا يوجد يوم تحت الحد الأدنى',
    firstGap: 'أولها',
    unitsBelowToday: 'أقسام تحت الحد الأدنى اليوم: {n}',
    unitsBelowOn: 'أقسام تحت الحد الأدنى يوم {d}: {n}',
    unitsBelow14: 'أقسام تنخفض تحت الحد الأدنى خلال 14 يوماً: {n}',
    noneBelow14: 'كل الأقسام فوق الحد الأدنى اليوم وخلال الأيام الـ14 القادمة',
    unitsNoMin: 'أقسام بلا حد أدنى (لا يمكن الحكم عليها): {n}',
    unitsNoRota: 'أقسام ينقصها جدول لبعض الأيام القادمة: {n}',
    todayWord: 'اليوم',
    moreUnits: 'و{n} أخرى في الجدول أدناه',
    forecastTitle: 'الأيام القادمة: المتاحون مقابل الحد الأدنى',
    forecastSub: 'كل خانة = عدد المتاحين ذلك اليوم. اضغط أي خانة لفتح القسم والتاريخ وقائمة الموظفين.',
    v_ok: 'مغطى',
    v_below: 'تحت الحد الأدنى',
    v_norota: 'لا يوجد جدول',
    v_nomin: 'بلا حد أدنى',
    v_nostaff: 'بلا موظفين',
    dataAt: 'البيانات حتى {t}',
    refresh: 'تحديث',
    rotaSaved: 'آخر حفظ لجدول القسم: {r}',
    oldestSave: 'أقدم جدول محفوظ: {u}، {r}',
    agoMin: 'قبل {n}',
    agoHour: 'قبل {n}',
    agoDay: 'قبل {n}',
    justNow: 'الآن',
    staleHint: 'قد لا تعكس الأرقام الواقع إن لم يُحدَّث الجدول.',
    unrosteredN: 'غير مُدرجين: {n}',
  },
  en: {
    qWard: 'Is my ward safely covered today?',
    qWardOn: 'Is my ward safely covered on {d}?',
    qUnitOn: 'Is this unit safely covered on {d}?',
    qUnit: 'Is this unit safely covered today?',
    qInst: 'Which units need help?',
    qDhofar: 'Where does Dhofar need help?',
    yes: 'Yes',
    no: 'No',
    cannotTell: 'Cannot tell',
    availableOfMin: '{a} available · minimum {m}',
    shortBy: 'short by {n}',
    noMinSet: 'No minimum is set for this unit',
    setNow: 'Set it now',
    noRotaDay: 'No rota has been entered for this day',
    noStaff: 'This unit has no staff',
    next14: 'Next 14 days',
    belowDays: '{n} day(s) below minimum',
    noRotaDays: '{n} day(s) with no rota',
    allClear14: 'no day below minimum',
    firstGap: 'first',
    unitsBelowToday: '{n} unit(s) below minimum today',
    unitsBelowOn: '{n} unit(s) below minimum on {d}',
    unitsBelow14: '{n} unit(s) will fall below minimum in the next 14 days',
    noneBelow14: 'Every unit is at or above its minimum today and for the next 14 days',
    unitsNoMin: '{n} unit(s) have no minimum, so they cannot be judged',
    unitsNoRota: '{n} unit(s) are missing a rota for some coming days',
    todayWord: 'today',
    moreUnits: 'and {n} more in the table below',
    forecastTitle: 'Coming days: available staff vs minimum',
    forecastSub: 'Each cell = staff available that day. Click any cell to open that unit, date and staff list.',
    v_ok: 'Covered',
    v_below: 'Below minimum',
    v_norota: 'No rota',
    v_nomin: 'No minimum',
    v_nostaff: 'No staff',
    dataAt: 'Data as of {t}',
    refresh: 'Refresh',
    rotaSaved: 'Unit rota last saved {r}',
    oldestSave: 'Oldest saved rota: {u}, {r}',
    agoMin: '{n} min ago',
    agoHour: '{n} h ago',
    agoDay: '{n} days ago',
    justNow: 'just now',
    staleHint: 'Figures may not reflect reality if the rota is not kept up to date.',
    unrosteredN: 'not rostered: {n}',
  },
};
for (const lang of ['ar', 'en']) Object.assign(SO_I18N[lang], SO_I18N_EXTRA[lang]);
function sof(key, vars = {}) {
  return String(so(key)).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}
const STALE_DAYS = 14;

// Arabic counted nouns: 1 دقيقة, 2 دقيقتان, 3–10 دقائق, 11+ دقيقة.
function arCount(n, [one, two, few, many]) {
  if (n === 1) return one;
  if (n === 2) return two;
  return `${n} ${n <= 10 ? few : many}`;
}
function soAgo(iso) {
  const ms = Date.now() - new Date(iso).getTime();
  const min = Math.round(ms / 60000);
  const ar = state.lang === 'ar';
  if (min < 1) return so('justNow');
  if (min < 60) return sof('agoMin', { n: ar ? arCount(min, ['دقيقة', 'دقيقتين', 'دقائق', 'دقيقة']) : min });
  const h = Math.round(min / 60);
  if (h < 48) return sof('agoHour', { n: ar ? arCount(h, ['ساعة', 'ساعتين', 'ساعات', 'ساعة']) : h });
  const dd = Math.round(h / 24);
  return sof('agoDay', { n: ar ? arCount(dd, ['يوم', 'يومين', 'أيام', 'يوماً']) : dd });
}
function soRealToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Muscat' });
}

function soFreshnessHtml(d) {
  const time = new Date(d.generatedAt).toLocaleTimeString(state.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  const withSave = d.units.filter((u) => u.updatedAt);
  let save = '';
  if (withSave.length === 1) {
    const u = withSave[0];
    save = `<span class="${soIsStale(u) ? 'so-stale' : ''}">${esc(sof('rotaSaved', { r: soAgo(u.updatedAt) }))}</span>`;
  } else if (withSave.length > 1) {
    const oldest = withSave.reduce((a, b) => (a.updatedAt < b.updatedAt ? a : b));
    save = `<span class="${soIsStale(oldest) ? 'so-stale' : ''}">${esc(
      sof('oldestSave', { u: `${oldest.code} · ${soName(oldest.institutionName)}`, r: soAgo(oldest.updatedAt) })
    )}</span>`;
  }
  const stale = withSave.some(soIsStale);
  return `<p class="so-fresh">
    <span>${esc(sof('dataAt', { t: time }))}</span>
    <button type="button" class="so-linkbtn" id="soRefresh">↻ ${esc(so('refresh'))}</button>
    ${save ? `<span aria-hidden="true">·</span> ${save}` : ''}
    ${stale ? `<span class="so-stale">⚠ ${esc(so('staleHint'))}</span>` : ''}
  </p>`;
}
function soIsStale(u) {
  return u.updatedAt && Date.now() - new Date(u.updatedAt).getTime() > STALE_DAYS * 86400000;
}

function soGo(unitId, date) {
  return `data-go="${esc(unitId)}|${esc(date)}"`;
}

function soUnitLabel(u) {
  return `${u.code} · ${soName(u.institutionName)}`;
}

function soAnswerHtml(d) {
  if (!d.units.length) return '';
  const u0 = d.units.length === 1 ? d.units[0] : null;
  const tier = state.user.tier;
  if (u0) {
    const isToday = d.date === soRealToday();
    const q = isToday ? (tier === 3 ? so('qWard') : so('qUnit')) : sof(tier === 3 ? 'qWardOn' : 'qUnitOn', { d: soShortDate(d.date) });
    const f0 = u0.forecast[0];
    let cls = 'unknown';
    let head = '';
    let detail = '';
    if (f0.verdict === 'ok') {
      cls = 'ok';
      head = `✓ ${so('yes')}`;
      detail = sof('availableOfMin', { a: f0.available, m: u0.minAvailable });
    } else if (f0.verdict === 'below') {
      cls = 'below';
      head = `⚠ ${so('no')}`;
      detail = `${sof('availableOfMin', { a: f0.available, m: u0.minAvailable })} · ${sof('shortBy', { n: u0.minAvailable - f0.available })}`;
    } else if (f0.verdict === 'nomin') {
      head = so('cannotTell');
      detail = `${so('noMinSet')}${u0.canEdit ? ` · <button type="button" class="so-linkbtn" id="soSetMin">${esc(so('setNow'))}</button>` : ''}`;
    } else if (f0.verdict === 'norota') {
      head = so('cannotTell');
      detail = esc(so('noRotaDay'));
    } else {
      head = so('cannotTell');
      detail = esc(so('noStaff'));
    }
    if (cls !== 'unknown') detail = esc(detail);
    if (f0.unrostered && f0.verdict !== 'norota') detail += ` · ${esc(sof('unrosteredN', { n: f0.unrostered }))}`;
    const ahead = u0.forecast.slice(1);
    const below = ahead.filter((x) => x.verdict === 'below');
    const noRota = ahead.filter((x) => x.verdict === 'norota');
    const aheadParts = [];
    if (u0.minAvailable != null) {
      aheadParts.push(
        below.length
          ? `<span class="so-bad">${esc(sof('belowDays', { n: below.length }))}</span> (${esc(so('firstGap'))} <button type="button" class="so-linkbtn" ${soGo(u0.id, below[0].date)}>${soDate(below[0].date)}</button>)`
          : `✓ ${esc(so('allClear14'))}`
      );
    }
    if (noRota.length) {
      aheadParts.push(
        `${esc(sof('noRotaDays', { n: noRota.length }))} (${esc(so('firstGap'))} <button type="button" class="so-linkbtn" ${soGo(u0.id, noRota[0].date)}>${soDate(noRota[0].date)}</button>)`
      );
    }
    return `<section class="so-answer ${cls}" aria-labelledby="soQ1">
      <h3 id="soQ1" class="so-q">${esc(q)}</h3>
      <p class="so-a"><b>${esc(head)}</b> <span>${detail}</span></p>
      ${aheadParts.length ? `<p class="so-ahead"><b>${esc(so('next14'))}:</b> ${aheadParts.join(' · ')}</p>` : ''}
    </section>`;
  }

  const q = tier === 1 && !d.filter.institutionId ? so('qDhofar') : so('qInst');
  // The look-ahead starts at the selected date; "today" wording only applies when that is today.
  const judged = d.units.filter((u) => u.minAvailable != null);
  const todayBelow = d.units.filter((u) => u.forecast[0].verdict === 'below');
  const issues = d.units
    .map((u) => ({ u, gap: u.forecast.find((x) => x.verdict === 'below') }))
    .filter((x) => x.gap)
    .sort((a, b) => a.gap.date.localeCompare(b.gap.date) || (b.u.minAvailable - b.gap.available) - (a.u.minAvailable - a.gap.available));
  const noMin = d.units.filter((u) => u.minAvailable == null && u.total);
  const noRota = d.units.filter((u) => u.forecast.some((x) => x.verdict === 'norota'));
  const SHOW = 6;
  const chips = issues
    .slice(0, SHOW)
    .map(({ u, gap }) => {
      const when = gap.date === soRealToday() ? so('todayWord') : soShortDate(gap.date);
      return `<button type="button" class="so-chip" ${soGo(u.id, gap.date)}>
        <b>${esc(soUnitLabel(u))}</b>
        <span>${esc(when)}: <bdi dir="ltr">${gap.available}/${u.minAvailable}</bdi> · ${esc(sof('shortBy', { n: u.minAvailable - gap.available }))}</span>
      </button>`;
    })
    .join('');
  const notes = [];
  if (noMin.length) notes.push(esc(sof('unitsNoMin', { n: noMin.length })));
  if (noRota.length) notes.push(esc(sof('unitsNoRota', { n: noRota.length })));
  const cls = issues.length ? 'below' : judged.length ? 'ok' : 'unknown';
  return `<section class="so-answer ${cls}" aria-labelledby="soQ1">
    <h3 id="soQ1" class="so-q">${esc(q)}</h3>
    <p class="so-a">${
      issues.length
        ? `<b>⚠ ${esc(d.date === soRealToday() ? sof('unitsBelowToday', { n: todayBelow.length }) : sof('unitsBelowOn', { n: todayBelow.length, d: soShortDate(d.date) }))}</b> · <span>${esc(sof('unitsBelow14', { n: issues.length }))}</span>`
        : judged.length
          ? `<b>✓ ${esc(so('noneBelow14'))}</b>`
          : `<b>${esc(so('cannotTell'))}</b>`
    }</p>
    ${chips ? `<div class="so-chips">${chips}</div>` : ''}
    ${issues.length > SHOW ? `<p class="so-sum">${esc(sof('moreUnits', { n: issues.length - SHOW }))}</p>` : ''}
    ${notes.length ? `<p class="so-sum">${notes.join(' · ')}</p>` : ''}
  </section>`;
}

function soForecastHtml(d) {
  if (!d.units.length || !d.units[0].forecast) return '';
  const days = d.units[0].forecast.map((x) => x.date);
  const one = d.units.length === 1;
  const rank = (u) => {
    const b = u.forecast.filter((x) => x.verdict === 'below').length;
    const n = u.forecast.filter((x) => x.verdict === 'norota').length;
    return b * 100 + n;
  };
  const rows = d.units.slice().sort((a, b) => rank(b) - rank(a) || soUnitLabel(a).localeCompare(soUnitLabel(b)));
  const dow = (ymd) =>
    new Date(`${ymd}T12:00:00`).toLocaleDateString(state.lang === 'ar' ? 'ar-OM' : 'en-GB', { weekday: 'short' });
  const legend = ['ok', 'below', 'norota', 'nomin']
    .map((v) => `<span><i class="fc-swatch fc-${v}"></i>${esc(so(`v_${v}`))}</span>`)
    .join('');
  return `<details class="card so-fold" ${state.so.fcOpen === false ? '' : 'open'} data-fold="fcOpen">
    <summary><h3 class="card-title">${esc(so('forecastTitle'))}</h3></summary>
    <p class="so-sum" style="margin-top:0">${esc(so('forecastSub'))}</p>
    <div class="so-legend" style="margin-bottom:8px">${legend}</div>
    <div class="table-wrap"><table class="so-fc">
      <thead><tr>${one ? '' : `<th scope="col">${esc(so('unit'))}</th>`}<th scope="col">${esc(so('minimum'))}</th>${days
        .map((x) => `<th scope="col" class="${x === d.date ? 'today' : ''}"><small>${esc(dow(x))}</small><br><bdi dir="ltr">${soShortDate(x)}</bdi></th>`)
        .join('')}</tr></thead>
      <tbody>${rows
        .map(
          (u) => `<tr>${one ? '' : `<th scope="row" dir="auto">${esc(soUnitLabel(u))}</th>`}<td>${u.minAvailable ?? '—'}</td>${u.forecast
            .map((x) => {
              const shown = x.verdict === 'norota' || x.verdict === 'nostaff' ? '—' : x.available;
              const tip = `${dmy(x.date)} · ${so(`v_${x.verdict}`)} · ${so('available')} ${x.verdict === 'norota' ? '—' : x.available}/${x.total}${
                u.minAvailable != null ? ` · ${so('minimum')} ${u.minAvailable}` : ''
              }${x.unrostered ? ` · ${sof('unrosteredN', { n: x.unrostered })}` : ''}`;
              return `<td class="fc-${x.verdict} ${x.date === d.date ? 'today' : ''}"><button type="button" ${soGo(u.id, x.date)} title="${esc(tip)}" aria-label="${esc(tip)}">${shown}${
                ''
              }</button></td>`;
            })
            .join('')}</tr>`
        )
        .join('')}</tbody>
    </table></div>
  </details>`;
}

function soMinControl(unit) {
  if (!unit.canEdit) {
    return `<span class="so-min">${unit.minAvailable != null ? unit.minAvailable : esc(so('minNotSet'))}</span>`;
  }
  return `<span class="so-min"><label class="visually-hidden" for="min-${esc(unit.id)}">${esc(so('minimum'))} ${esc(unit.code)}</label>
    <input type="number" min="0" max="999" step="1" id="min-${esc(unit.id)}" value="${unit.minAvailable ?? ''}" placeholder="${esc(so('minNotSet'))}" />
    <button type="button" class="btn btn-sm" data-save-min="${esc(unit.id)}">${esc(so('save'))}</button></span>`;
}

function soOpenStaff(d, id) {
  const s = d.staff.find((x) => x.id === id);
  if (!s) return;
  const unit = d.units.find((x) => x.id === s.wardId);
  document.querySelector('.so-drawer')?.remove();
  const el = document.createElement('aside');
  el.className = 'so-drawer';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', s.name);
  el.innerHTML = `
    <div class="row-inline" style="justify-content:space-between">
      <h3 style="margin:0"><bdi>${esc(s.name)}</bdi></h3>
      <button type="button" class="btn btn-sm btn-outline" id="soDrawerClose">${esc(so('close'))}</button>
    </div>
    <dl>
      <dt>${esc(so('staffNo'))}</dt><dd><bdi dir="ltr">${esc(s.staffNo)}</bdi></dd>
      <dt>${esc(so('jobTitle'))}</dt><dd>${esc(soJob(s.designation))}</dd>
      <dt>${esc(so('unit'))}</dt><dd>${esc(s.unitCode)} — ${esc(s.unitName)}<br>${esc(soName(s.institutionName))}</dd>
      <dt>${esc(so('status'))} ${soDate(d.date)}</dt><dd>${soPill(s.status, s.code)}${s.leaveUntil ? ` · ${esc(so('returns'))} ${soDate(s.leaveUntil)}` : ''}</dd>
      <dt>${esc(so('rota7'))}</dt><dd><span class="rota-strip">${s.rota.map((c, i) => `<span class="${i === 0 ? 'today' : ''}" title="${dmy(soAddDays(d.date, i))}">${esc(c || '·')}</span>`).join('')}</span></dd>
      <dt>${esc(so('alTaken'))}</dt><dd>${s.alTaken}</dd>
      <dt>${esc(so('entitlement'))}</dt><dd>${
        unit?.canEdit
          ? `<span class="so-min"><input type="number" min="0" max="999" step="0.5" id="soEnt" value="${s.alEntitlement ?? ''}" aria-label="${esc(so('entitlement'))}" /><button type="button" class="btn btn-sm" id="soEntSave">${esc(so('save'))}</button></span>`
          : s.alEntitlement ?? esc(so('notSet'))
      }</dd>
      <dt>${esc(so('alRemaining'))}</dt><dd>${s.alRemaining ?? esc(so('notSet'))}</dd>
      <dt>${esc(so('upcoming'))}</dt><dd>${
        s.upcomingLeave ? `${esc(soCodeLabel(s.upcomingLeave.type))}<br>${soDate(s.upcomingLeave.start)} → ${soDate(s.upcomingLeave.returnDate)}` : '—'
      }</dd>
    </dl>
    <p class="so-sum">${esc(so('calcAl'))}</p>
    ${
      s.calendar
        ? `<div class="so-cal" dir="ltr"><table><thead><tr>${d.days.map((x) => `<th class="${x === d.date ? 'today' : ''}">${x.slice(8)}</th>`).join('')}</tr></thead><tbody><tr>${s.calendar
            .map((c, i) =>
              c
                ? `<td class="c ${c.s} ${d.days[i] === d.date ? 'today' : ''}" style="${c.s === 'unrostered' ? '' : `background:var(--st-${c.s})`}" title="${esc(`${dmy(d.days[i])} · ${so(c.s)}`)}">${esc(
                    (c.c || '').slice(0, 3)
                  )}</td>`
                : '<td></td>'
            )
            .join('')}</tr></tbody></table></div>`
        : ''
    }
    ${unit ? `<p><a class="btn btn-sm" href="/rota-training/rota-${esc(unit.id)}?mode=clear">${esc(so('openRota'))}</a></p>` : ''}`;
  document.body.appendChild(el);
  const prevFocus = document.activeElement;
  const close = () => {
    el.remove();
    document.removeEventListener('keydown', onKey);
    prevFocus?.focus?.();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', onKey);
  el.querySelector('#soDrawerClose').onclick = close;
  el.querySelector('#soDrawerClose').focus();
  const save = el.querySelector('#soEntSave');
  if (save) {
    save.onclick = async () => {
      const v = el.querySelector('#soEnt').value;
      try {
        await api(`/api/staffing/staff/${s.id}/entitlement`, { method: 'PATCH', body: JSON.stringify({ days: v === '' ? null : Number(v) }) });
        close();
        renderStaffing(tierRoot());
      } catch (e) {
        alert(e.message);
      }
    };
  }
}

function soBind(container, d) {
  const f = state.so;
  const rerender = () => {
    const keep = document.activeElement?.id;
    container.innerHTML = soHtml(d);
    soBind(container, d);
    if (keep) document.getElementById(keep)?.focus();
  };
  const reload = () => renderStaffing(container);
  const on = (id, ev, fn) => {
    const el = container.querySelector(`#${id}`);
    if (el) el[ev] = fn;
  };
  on('soWil', 'onchange', (e) => {
    f.wilayat = e.target.value;
    f.institutionId = '';
    f.wardId = '';
    reload();
  });
  on('soInst', 'onchange', (e) => {
    f.institutionId = e.target.value;
    f.wardId = '';
    reload();
  });
  on('soWard', 'onchange', (e) => {
    f.wardId = e.target.value;
    reload();
  });
  on('soDate', 'onchange', (e) => {
    if (e.target.value) {
      f.date = e.target.value;
      reload();
    }
  });
  on('soPrev', 'onclick', () => {
    f.date = soAddDays(d.date, -1);
    reload();
  });
  on('soNext', 'onclick', () => {
    f.date = soAddDays(d.date, 1);
    reload();
  });
  on('soToday', 'onclick', () => {
    f.date = '';
    reload();
  });
  on('soQ', 'oninput', (e) => {
    f.q = e.target.value;
    rerender();
  });
  on('soJob', 'onchange', (e) => {
    f.job = e.target.value;
    rerender();
  });
  on('soStatus', 'onchange', (e) => {
    f.status = e.target.value;
    rerender();
  });
  on('soGroup', 'onchange', (e) => {
    f.groupBy = e.target.value;
    rerender();
  });
  container.querySelectorAll('details[data-fold]').forEach((el) => {
    el.ontoggle = () => {
      f[el.dataset.fold] = el.open;
    };
  });
  on('soClear', 'onclick', () => {
    f.q = '';
    f.job = '';
    f.status = '';
    rerender();
  });
  container.querySelectorAll('[data-st]').forEach((b) => {
    b.onclick = () => {
      f.status = b.dataset.st;
      rerender();
      document.getElementById('soList')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
  container.querySelectorAll('[data-sort]').forEach((b) => {
    b.onclick = () => {
      if (f.sort === b.dataset.sort) f.dir = -f.dir;
      else {
        f.sort = b.dataset.sort;
        f.dir = 1;
      }
      rerender();
    };
  });
  container.querySelectorAll('[data-toggle]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.toggle === 'units' ? 'unitView' : 'seriesView';
      f[k] = f[k] === 'table' ? 'chart' : 'table';
      rerender();
    };
  });
  container.querySelectorAll('[data-go]').forEach((b) => {
    b.onclick = () => {
      const [id, date] = b.dataset.go.split('|');
      const unit = d.units.find((x) => x.id === id);
      if (state.user.tier <= 2) f.wardId = id;
      if (state.user.tier === 1 && unit) {
        f.institutionId = unit.institutionId;
        f.wilayat = unit.wilayatKey;
      }
      Object.assign(f, { date, status: '', q: '', job: '', listOpen: true, scrollTo: 'soList' });
      reload();
    };
  });
  on('soRefresh', 'onclick', reload);
  on('soSetMin', 'onclick', () => {
    const el = container.querySelector('[id^="min-"]');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el?.focus();
  });
  container.querySelectorAll('[data-drill]').forEach((b) => {
    b.onclick = () => {
      const unit = d.units.find((x) => x.id === b.dataset.drill);
      f.wardId = unit.id;
      f.institutionId = state.user.tier === 1 ? unit.institutionId : f.institutionId;
      f.wilayat = state.user.tier === 1 ? unit.wilayatKey : f.wilayat;
      reload();
    };
  });
  container.querySelectorAll('[data-crumb]').forEach((b) => {
    b.onclick = () => {
      const [kind, val] = b.dataset.crumb.split(':');
      if (kind === 'root') Object.assign(f, { wilayat: '', institutionId: '', wardId: '' });
      if (kind === 'wil') Object.assign(f, { wilayat: val, institutionId: '', wardId: '' });
      if (kind === 'inst') Object.assign(f, { institutionId: val, wardId: '' });
      reload();
    };
  });
  container.querySelectorAll('[data-save-min]').forEach((b) => {
    b.onclick = async () => {
      const id = b.dataset.saveMin;
      const v = container.querySelector(`#min-${CSS.escape(id)}`).value;
      try {
        await api(`/api/staffing/wards/${id}/min-available`, { method: 'PATCH', body: JSON.stringify({ minAvailable: v === '' ? null : Number(v) }) });
        reload();
      } catch (e) {
        alert(e.message);
      }
    };
  });
  container.querySelectorAll('tr[data-staff]').forEach((tr) => {
    tr.onclick = () => soOpenStaff(d, tr.dataset.staff);
    tr.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        soOpenStaff(d, tr.dataset.staff);
      }
    };
  });
}

async function renderStaffing(container) {
  const f = state.so;
  const qs = new URLSearchParams();
  if (f.date) qs.set('date', f.date);
  if (f.wilayat) qs.set('wilayat', f.wilayat);
  if (f.institutionId) qs.set('institutionId', f.institutionId);
  if (f.wardId) qs.set('wardId', f.wardId);
  container.innerHTML = `<div class="card so-empty" aria-busy="true">${esc(so('loading'))}</div>`;
  let d;
  try {
    d = await api(`/api/staffing/overview?${qs}`);
  } catch (e) {
    if (e.status === 403 && (f.wardId || f.institutionId || f.wilayat)) {
      Object.assign(f, { wilayat: '', institutionId: '', wardId: '' });
      return renderStaffing(container);
    }
    container.innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div>`;
    return;
  }
  state.yearStart = d.yearStart;
  container.innerHTML = soHtml(d);
  soBind(container, d);
  soCountUp(container);
  if (state.so.scrollTo) {
    document.getElementById(state.so.scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    state.so.scrollTo = '';
  }
}

function maybeRedirectToClearRota(user, { force = false } = {}) {
  if (!user || user.must_change_password) return false;
  if ((user.tier !== 3 && user.tier !== 4) || !user.ward_id) return false;
  if (!force && new URLSearchParams(location.search).get('view') === 'dashboard') return false;
  location.replace(`/rota-training/rota-${encodeURIComponent(user.ward_id)}?mode=clear`);
  return true;
}

async function renderApp() {
  applyAppearance();
  const badge = document.getElementById('userBadge');
  const btnProf = document.getElementById('btnProfile');
  const btnRole = document.getElementById('btnRoleReq');
  const btnOut = document.getElementById('btnLogout');

  document.getElementById('btnNeedsAction')?.classList.add('hidden');
  if (state.user?.tier === 3 && !state.user.must_change_password) {
    P2Alerts.start({ changed: loadNeedsAction, after: () => renderApp() });
    P2Alerts.refresh();
  } else P2Alerts.stop();
  if (!state.user) {
    badge.classList.add('hidden');
    btnProf.classList.add('hidden');
    btnRole.classList.add('hidden');
    btnOut.classList.add('hidden');
    renderAuthView();
    return;
  }

  badge.textContent = `${state.user.full_name} · ${t('tierNames')[state.user.tier]}`;
  badge.classList.remove('hidden');
  btnProf.classList.remove('hidden');
  btnRole.classList.toggle('hidden', state.user.tier <= 1 || state.user.must_change_password);
  btnOut.classList.remove('hidden');

  if (state.user.must_change_password) {
    renderForcePasswordChangeView();
    return;
  }

  if (maybeRedirectToClearRota(state.user)) return;

  if (state.user.tier <= 3) {
    // One shared frame for Tiers 1–3: menu + the selected page.
    renderShell();
    if (state.user.tier === 3 && !state.user.ward_id) tierRoot().innerHTML = noUnitHtml();
    else if (state.page === 'staffing') await renderStaffing(tierRoot());
    else if (state.user.tier === 1) await renderTier1();
    else if (state.user.tier === 2) await renderTier2();
    else await renderTier3();
  } else {
    await renderPersonalScheduleSection(document.getElementById('appRoot'), renderApp);
    if (!state.user.ward_id) document.getElementById('appRoot').insertAdjacentHTML('afterbegin', noUnitHtml());
  }

  if (state.resetBanner) {
    const root = document.getElementById('appRoot');
    const banner = document.createElement('div');
    banner.className = 'toast-banner';
    banner.innerHTML = `${esc(state.resetBanner)} <button type="button" class="btn btn-sm btn-outline" style="margin-inline-start:10px" id="btnDismissBanner">✕</button>`;
    root.prepend(banner);
    document.getElementById('btnDismissBanner').onclick = () => {
      state.resetBanner = '';
      banner.remove();
    };
  }
}

document.getElementById('btnCodesTop').onclick = openCodesModal;
document.getElementById('btnTheme').onclick = () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dhofar_theme', state.theme);
  applyAppearance();
};
document.getElementById('btnLang').onclick = () => {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('p2_lang', state.lang);
  renderApp();
};
document.getElementById('btnProfile').onclick = openProfileModal;
document.getElementById('btnRoleReq').onclick = openRoleRequestModal;
document.getElementById('btnLogout').onclick = async () => {
  await api('/api/auth/logout', { method: 'POST' });
  state.user = null;
  renderApp();
};

async function boot() {
  if ('serviceWorker' in navigator) {
    Promise.resolve().catch(() => {});
  }
  await loadCatalog();
  try {
    const me = await api('/api/auth/me');
    state.user = me.user;
  } catch {
    state.user = null;
  }
  await renderApp();
}

boot();
