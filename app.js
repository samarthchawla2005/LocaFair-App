// LocaFair app logic — Buyer & Seller flows, Reviews, Chat, Coupons, 5-Strike Report, Profile & Mandi
const S = {
  screen: 'splash',
  prevScreen: 'main',
  role: null,
  tab: 'home',
  tourStep: 0,
  user: null,
  loggedIn: false,
  query: '',
  cat: 'all',
  scope: 'city',
  loc: { city: 'Demo City A', state: 'Demo State', nb: 'Demo Nagar' },
  ctype: 'product',
  activeShopId: null,
  activeShopName: '',
  reportTarget: null,
  revRating: 5,
  sellerTags: ['Grocery'],
  mandiItems: [],
  mandiLoaded: false,
  mandiLoading: false
};

const CONTRIBUTIONS = [];
const EXPENSES = [];
const USER_SHOPS = [];
const USER_COUPONS = [];
const USER_REVIEWS = [];
const SHOP_MESSAGES = [];
const PROMOTIONS = [];
const REPORTS = [];

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = s => encodeURIComponent(String(s == null ? '' : s));
const dec = s => { try { return decodeURIComponent(s); } catch (e) { return s; } };
const todayISO = () => new Date().toISOString().slice(0, 10);

function go(s) {
  if (S.screen !== s) S.prevScreen = S.screen;
  S.screen = s;
  render();
  window.scrollTo(0, 0);
}

window.lfBack = function () {
  if (['shop', 'report', 'loc', 'settings'].includes(S.screen)) {
    go('main');
    return true;
  }
  if (['login', 'signup'].includes(S.screen)) {
    go(S.prevScreen === 'role' ? 'role' : 'main');
    return true;
  }
  return false;
};

function toast(msg) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

// Range sirf tab jab PRICE_MIN_ENTRIES (5) ya zyada entries hon. Top/bottom 10% outliers hata kar.
function rangeFor(list) {
  if (list.length < PRICE_MIN_ENTRIES) return { ok: false, count: list.length };
  const xs = list.map(p => p.price).sort((a, b) => a - b);
  const cut = Math.floor(xs.length * 0.1);
  const core = xs.slice(cut, xs.length - cut);
  return { ok: true, lo: core[0], hi: core[core.length - 1], count: xs.length };
}

function reportStatsFor(type, id) {
  const matching = REPORTS.filter(r => r.targetType === type && r.targetId === id);
  return { count: matching.length, blocked: matching.length >= REPORT_BLOCK_LIMIT };
}

function allShops() {
  const merged = [];
  const seen = new Set();
  for (const s of USER_SHOPS.concat(SELLERS)) {
    if (!seen.has(s.id)) {
      seen.add(s.id);
      const st = reportStatsFor('shop', s.id);
      const rc = Math.max(s.reportCount || 0, st.count);
      merged.push({ ...s, reportCount: rc, isBlocked: !!s.isBlocked || rc >= REPORT_BLOCK_LIMIT });
    }
  }
  return merged;
}

function allEntries() {
  const blockedShopIds = new Set(allShops().filter(s => s.isBlocked).map(s => s.id));
  const list = PRODUCTS.concat(CONTRIBUTIONS).concat(S.cat === 'mandi' ? S.mandiItems : []);
  return list.filter(p => {
    if (p.isBlocked) return false;
    if (p.shopId && blockedShopIds.has(p.shopId)) return false;
    return !reportStatsFor('entry', p.id).blocked;
  });
}

function allCoupons() {
  return USER_COUPONS.concat(DEMO_COUPONS);
}

function allReviews(shopId) {
  return USER_REVIEWS.concat(DEMO_REVIEWS).filter(r => r.shopId === shopId);
}

function allPromos() {
  return PROMOTIONS.concat(DEMO_PROMOS);
}

function myShop() {
  const uid = S.user && S.user.id;
  return USER_SHOPS.find(s => !uid || s.ownerId === uid) || USER_SHOPS[0] || null;
}

function inScope(p) {
  if (S.scope === 'nb') return (p.nb || '').toLowerCase() === (S.loc.nb || '').toLowerCase();
  if (S.scope === 'city') return (p.city || '').toLowerCase() === (S.loc.city || '').toLowerCase();
  if (S.scope === 'state') return (p.state || '').toLowerCase() === (S.loc.state || '').toLowerCase();
  return true;
}

function requireLogin(next) {
  if (!DB.online()) { next(); return; }
  DB.getSession().then(s => {
    if (s) next();
    else { toast('Save karne ke liye login karein'); S.tab = 'me'; go('login'); }
  });
}

// --- Onboarding & Auth ---
function splash() {
  // Only skip onboarded if user explicitly skipped before
  const onboarded = localStorage.getItem('lf_onboarded') === '1';
  const onboarded_skipped = localStorage.getItem('lf_onboarded_skipped') === '1';
  const hasSavedLang = localStorage.getItem('lf_lang');
  // Auto-reset if no lang selected after splash (fresh install)
  if (!hasSavedLang && onboarded_skipped) {
    localStorage.removeItem('lf_onboarded');
    localStorage.removeItem('lf_onboarded_skipped');
    localStorage.removeItem('lf_lang');
  }
  return `<div class="screen center" style="background:var(--bg);color:var(--text)">
    <div class="splash-container">
      <img class="splash-logo" src="assets/app-icon.png" alt="LocaFair logo"/>
      <div class="logo-title">LOCAFAIR</div>
      <div class="tagline">${esc(t('tagline'))}</div>
      ${onboarded ? '' : `<div class="splash-loader"></div>`}
      ${!onboarded && !hasSavedLang ? `<p class="muted" style="margin-top:12px">${esc(t('chooseLang'))}...</p>` : ''}
      ${!onboarded ? `<button class="btn" style="max-width:260px;margin-top:22px" onclick="go('lang')">${esc(t('start'))}</button>` : ''}
      ${onboarded ? '' : `<button class="btn ghost" style="max-width:260px" onclick="localStorage.setItem('lf_onboarded_skipped','1');go('lang')">🌐 ${esc(t('language'))}</button>` : ''}
    </div>`;
}

function langScreen() {
  const translatedCount = LANGS.filter(l => isTranslated(l.code)).length;
  return `<div class="screen">
    <h1>${esc(t('chooseLang'))}</h1>
    <p class="sub">${translatedCount} of ${LANGS.length} languages ready</p>
    <div class="lang-grid">${LANGS.map(l => {
      const isSelected = l.code === LANG;
      const hasTranslation = isTranslated(l.code);
      const disabled = !hasTranslation ? 'disabled=""' : '';
      const translatText = hasTranslation ? '' : ' (translation pending)';
      return `<div class="lang-chip ${isSelected ? 'on' : ''}" onclick="setLang('${l.code}')" ${disabled}>${esc(l.name)}${translatText}</div>`;
    }).join('')}</div>`;
}

function roleScreen() {
  const langName = LANGS.find(l => l.code === LANG)?.name || 'English';
  return `<div class="screen">
    <h1>${esc(t('chooseRole'))}</h1>
    <p class="sub" style="margin-bottom:12px">Selected language: ${esc(langName}}</p>
    <div class="role-grid" style="margin-top:12px">
      <div class="role-card ${S.role === 'user' ? 'on' : ''}" onclick="pickRole('user')">
        <img src="assets/mascot.png" alt="Buyer mascot"/>
        <div><b>${esc(t('user'))}</b></div>
        <div class="muted">${esc(t('roleUserDesc'))}</div>
      </div>
      <div class="role-card ${S.role === 'seller' ? 'on' : ''}" onclick="pickRole('seller')">
        ${mascotSellerSvg(90)}
        <div><b>${esc(t('seller'))}</b></div>
        <div class="muted">${esc(t('roleSellerDesc'))}</div>
      </div>
    </div>
    <button class="btn" ${S.role ? '' : 'disabled style="opacity:.5"'} onclick="go('signup')">${esc(t('continue'))}</button>
    ${S.role ? '' : '<button class="btn ghost" onclick="localStorage.setItem(\'lf_onboarded_skipped\',\'1\');go(\'main\')">Browse bina account ke</button>'}
  </div>`;
}

function signupScreen() {
  const seller = S.role === 'seller';
  return `<div class="screen">
    <h1>${esc(t('signup'))}</h1>
    <label>${esc(t('name'))}</label><input id="f_name" placeholder="e.g. Rahul Sharma"/>
    <label>${esc(t('email'))}</label><input id="f_email" type="email" placeholder="name@example.com"/>
    <label>${esc(t('password'))}</label><input id="f_pass" type="password" placeholder="Min 6 characters"/>
    ${seller ? `
      <label>${esc(t('bizName'))}</label><input id="f_biz" placeholder="e.g. Sharma Kirana Store"/>
      <label>${esc(t('bizType'))}</label><select id="f_btype">${TAG_LIST.map(x => `<option>${esc(x)}</option>`).join('')}</select>
      <label>${esc(t('bizAddr'))}</label><input id="f_addr" placeholder="Shop no, street"/>
      <label>${esc(t('city'))}</label><input id="f_scity" value="${esc(S.loc.city)}"/>
    ` : ''}
    <button class="btn" onclick="signup()">${esc(t('signup'))}</button>
    <button class="btn ghost" onclick="go('login')">Pehle se account hai? Login</button>
  </div>`;
}

async function signup() {
  const name = $('#f_name').value.trim(), email = $('#f_email').value.trim(), pass = $('#f_pass').value;
  if (!name || !email || pass.length < 6) { toast('Name, email aur 6+ character password daalein'); return; }
  const isSeller = S.role === 'seller';
  const biz = isSeller ? $('#f_biz').value.trim() : '';
  if (isSeller && !biz) { toast('Business name zaroori hai'); return; }
  try {
    const res = await DB.signUp(email, pass, name, S.role || 'user');
    S.user = { id: res.user && res.user.id, name, email, role: S.role || 'user', city: S.loc.city, state: S.loc.state, neighbourhood: S.loc.nb };
    S.loggedIn = !res.localOnly;
    if (isSeller) {
      const btype = $('#f_btype').value;
      const addr = $('#f_addr').value.trim();
      const scity = $('#f_scity').value.trim() || S.loc.city;
      const savedShop = await DB.saveShop({
        biz, type: btype, address: addr, city: scity, state: S.loc.state, nb: S.loc.nb, tags: [btype]
      });
      USER_SHOPS.unshift(savedShop);
    }
    toast(res.localOnly ? 'Local account bana.' : 'Account bana! Email confirm karein agar link aaya ho.');
    S.tourStep = 0;
    go('tour');
  } catch (e) { toast('Signup error: ' + (e.message || e)); }
}

function loginScreen() {
  return `<div class="screen">
    <h1>Login</h1>
    <p class="sub">Prices dekhne ke liye login zaroori nahi. Contribution, shop, reviews aur chat ke liye login karein.</p>
    <label>${esc(t('email'))}</label><input id="l_email" type="email"/>
    <label>${esc(t('password'))}</label><input id="l_pass" type="password"/>
    <button class="btn" onclick="login()">Login</button>
    <button class="btn ghost" onclick="go('signup')">${esc(t('signup'))}</button>
    <button class="btn ghost" onclick="localStorage.setItem('lf_onboarded','1');go('main')">Skip — sirf dekhna hai</button>
  </div>`;
}

async function login() {
  try {
    await DB.signIn($('#l_email').value.trim(), $('#l_pass').value);
    S.loggedIn = true;
    S.user = await DB.getProfile();
    if (S.user && S.user.role) S.role = S.user.role;
    EXPENSES.splice(0, EXPENSES.length, ...(await DB.loadExpenses()));
    localStorage.setItem('lf_onboarded', '1');
    toast('Login ho gaya');
    go('main');
  } catch (e) { toast('Login error: ' + (e.message || e)); }
}

async function logout() {
  await DB.signOut();
  S.user = null;
  S.loggedIn = false;
  toast('Logout ho gaya');
  go('main');
}

function tourScreen() {
  const lang = LANGS.find(l => l.code === LANG) || { name: 'English' };
  const steps = [
    '${t('home')} par aapke area ki prices aur shops dikhti hain.',
    'Search karke kisi bhi cheez ki price compare karein aur typical range dekhein.',
    'Aap bhi price contribute kar sakte hain. Woh pehle "Unverified" badge ke saath dikhega.',
    'Apne roz ke kharche Money tab mein track aur save karein.'
  ];
  return `<div class="screen center"><div class="tour-box">
    <div style="margin:0 auto">${mascotBuyerPose(S.tourStep)}</div>
    <p style="margin:12px 0;font-size:16px">${esc(steps[S.tourStep])}</p>
    <div style="margin-bottom:8px">${steps.map((_, i) => `<span class="dot ${i === S.tourStep ? 'on' : ''}"></span>`).join('')}</div>
    <button class="btn" onclick="tourNext()">${S.tourStep < 3 ? esc(t('tourNext')) : esc(t('tourDone'))}</button>
    <button class="btn ghost" onclick="finishTour()">${esc(t('tourSkip'))}</button>
  </div></div>`;
}
function finishTour() { localStorage.setItem('lf_onboarded', '1'); go('main'); }
function tourNext() { if (S.tourStep < 3) { S.tourStep++; render(); } else finishTour(); }
function pickRole(r) { S.role = r; render(); }
function setLang(c) { LANG = c; localStorage.setItem('lf_lang', c); render(); }

// --- Topbar & Location ---
function topbar() {
  return `<div class="topbar">
    <div class="row" style="gap:10px;cursor:pointer" onclick="go('loc')">
      <img src="assets/app-icon.png" alt="LocaFair"/>
      <div><b>LOCAFAIR</b><div class="muted">📍 ${esc(S.loc.city)}${S.loc.nb ? ' · ' + esc(S.loc.nb) : ''} ▾</div></div>
    </div>
    <span class="pill" onclick="S.tab='me';go('main')">🌐 ${LANG.toUpperCase()}</span>
  </div>`;
}

function locScreen() {
  return `<div class="screen">
    <div class="row"><h1>Location</h1><button class="btn sm ghost" onclick="go('main')">← Back</button></div>
    <p class="sub">Apna city ya neighbourhood set karein ya GPS use karein.</p>
    <button class="btn ghost" onclick="detectGPS()">📡 Detect via GPS</button>
    <div style="margin-top:12px">
      <label>${esc(t('state'))}</label><input id="loc_state" value="${esc(S.loc.state)}"/>
      <label>${esc(t('city'))}</label><input id="loc_city" value="${esc(S.loc.city)}"/>
      <label>Neighbourhood</label><input id="loc_nb" value="${esc(S.loc.nb)}"/>
      <button class="btn" onclick="saveLocation()">Save Location</button>
    </div>
  </div>`;
}

async function saveLocation() {
  S.loc = {
    state: $('#loc_state').value.trim() || 'Demo State',
    city: $('#loc_city').value.trim() || 'Demo City A',
    nb: $('#loc_nb').value.trim()
  };
  DB.LS.set('loc', S.loc);
  if (S.user) await DB.updateProfile({ city: S.loc.city, state: S.loc.state, neighbourhood: S.loc.nb });
  toast('Location update ho gayi');
  go('main');
}

function detectGPS() {
  if (!navigator.geolocation) { toast('GPS is device par supported nahi hai'); return; }
  toast('Location detect ho rahi hai...');
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude, longitude } = pos.coords;
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
      const j = await r.json();
      const a = j.address || {};
      const city = a.city || a.town || a.village || a.state_district || S.loc.city;
      const state = a.state || S.loc.state;
      const nb = a.suburb || a.neighbourhood || a.road || '';
      if ($('#loc_city')) { $('#loc_city').value = city; $('#loc_state').value = state; $('#loc_nb').value = nb; }
      S.loc = { city, state, nb };
      DB.LS.set('loc', S.loc);
      toast(`GPS set: ${city}`);
      render();
    } catch (e) {
      toast(`GPS coords: ${latitude.toFixed(3)}, ${longitude.toFixed(3)} (offline)`);
    }
  }, err => toast('GPS permission denied: ' + err.message), { timeout: 8000 });
}

// --- Home & Search ---
function homeScreen() {
  const catList = [{ id: 'all', en: 'All', hi: 'सभी' }].concat(CATEGORIES).concat([{ id: 'mandi', en: 'Mandi (Agmarknet)', hi: 'मंडी भाव' }]);
  const cats = catList.map(c => `<span class="chip ${S.cat === c.id ? 'on' : ''}" onclick="pickCat('${c.id}')">${esc(c[LANG] || c.en)}</span>`).join('');
  const scopes = [['nb', t('scopeNb')], ['city', t('scopeCity')], ['state', t('scopeState')], ['all', t('scopeAll')]]
    .map(([k, l]) => `<span class="chip ${S.scope === k ? 'on' : ''}" onclick="S.scope='${k}';render()">${esc(l)}</span>`).join('');
  const promos = allPromos().filter(p => !p.status || p.status.includes('active') || p.status.includes('scheduled'));
  const shops = allShops().filter(s => !s.isBlocked && inScope(s));

  return `${topbar()}<div class="screen" style="padding-top:12px">
    ${promos.length ? `<div class="card">
      <div class="row"><b>📢 ${esc(t('promoted'))}</b><span class="badge demo">${esc(t('demo'))}</span></div>
      ${promos.slice(0, 2).map(p => {
        const sh = allShops().find(s => s.id === p.shopId);
        return `<div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid #EEF6F2;cursor:pointer" onclick="openShop(dec('${enc(p.shopId)}'),dec('${enc(sh ? sh.biz : '')}'))">
          <div><b>${esc(p.productName)}</b><div class="muted">${esc(sh ? sh.biz : 'Shop')} · ${esc(p.scope)}</div></div>
          <span class="badge ok">View Shop →</span>
        </div>`;
      }).join('')}
    </div>` : ''}
    <input id="q_search" placeholder="🔍 ${esc(t('search'))} (product, brand, shop)…" value="${esc(S.query)}" oninput="onSearchInput(this)"/>
    <div class="chips">${cats}</div>
    <div class="chips">${scopes}</div>
    ${shops.length ? `<h2>Local Shops (${shops.length})</h2>
      <div class="chips">${shops.map(s => `<span class="chip" onclick="openShop(dec('${enc(s.id)}'),dec('${enc(s.biz)}'))">🏪 ${esc(s.biz)}</span>`).join('')}</div>` : ''}
    <h2>${S.cat === 'mandi' ? 'Mandi Wholesale Rates' : esc(t('compare'))}</h2>
    ${S.cat === 'mandi' ? mandiBanner() : ''}
    ${listProducts()}
  </div>`;
}

function onSearchInput(el) {
  const pos = el.selectionStart || el.value.length;
  S.query = el.value;
  render();
  const next = $('#q_search');
  if (next) { next.focus(); next.setSelectionRange(pos, pos); }
}

async function pickCat(catId) {
  S.cat = catId;
  if (catId === 'mandi' && !S.mandiLoaded && !S.mandiLoading) {
    S.mandiLoading = true;
    render();
    const res = await DB.fetchMandiPrices(S.query.trim());
    S.mandiLoading = false;
    S.mandiLoaded = true;
    S.mandiItems = res.records || [];
    if (!res.ok) toast('Mandi API se live data nahi mila — demo/local data dikh raha hai');
  }
  render();
}

function mandiBanner() {
  if (S.mandiLoading) return `<div class="note">Agmarknet (data.gov.in) se mandi rates fetch ho rahe hain...</div>`;
  if (S.mandiItems.length) return `<div class="note">Source: data.gov.in Agmarknet API (${S.mandiItems.length} records, wholesale per quintal).</div>`;
  return `<div class="note">Live Agmarknet data abhi load nahi hua (network/CORS ya resource check). Niche local/demo entries dikh rahi hain.</div>`;
}

function listProducts() {
  const q = S.query.toLowerCase();
  const entries = allEntries().filter(p => {
    const catOk = S.cat === 'all' || (S.cat === 'mandi' ? p.source === 'agmarknet' || p.cat === 'grocery' : p.cat === S.cat);
    const scopeOk = S.cat === 'mandi' && p.source === 'agmarknet' ? true : inScope(p);
    const textOk = ((p.name || '') + ' ' + (p.brand || '') + ' ' + (p.shop || '')).toLowerCase().includes(q);
    return catOk && scopeOk && textOk;
  });
  if (!entries.length) return `<div class="card muted">${esc(t('noData'))}</div>`;

  const names = [...new Set(entries.map(p => p.name))];
  return names.map(n => {
    const list = entries.filter(p => p.name === n).sort((a, b) => a.price - b.price);
    const r = rangeFor(list);
    const rangeTxt = r.ok ? `${esc(t('range'))}: ₹${r.lo} – ₹${r.hi} (${r.count} entries)` : `${esc(t('notEnough'))} (${r.count}/${PRICE_MIN_ENTRIES})`;
    const isDemoGroup = list.every(x => x.source === 'demo');
    return `<div class="card">
      <div class="row"><b>${esc(n)}</b>${isDemoGroup ? `<span class="badge demo">${esc(t('demo'))}</span>` : ''}</div>
      <div class="muted" style="margin:4px 0 8px">${rangeTxt}</div>
      ${list.map(p => {
        const badgeCls = p.source === 'demo' ? 'demo' : p.source === 'agmarknet' ? 'live' : p.source === 'seller' ? 'ok' : '';
        const badgeTxt = p.source === 'demo' ? t('demo') : p.source === 'agmarknet' ? 'Agmarknet' : p.source === 'seller' ? 'Seller Listed' : t('unverified');
        const cpn = p.shopId ? allCoupons().find(c => c.shopId === p.shopId && c.active) : null;
        return `<div class="row" style="padding:8px 0;border-top:1px solid #EEF6F2">
          <div>
            <div><b class="shop-link" onclick="openShop(dec('${enc(p.shopId || ('name:' + (p.shop || 'Shop')))}'),dec('${enc(p.shop || 'Shop')}'))">${esc(p.shop || 'Local Shop')}</b> <span class="muted">· ${esc(p.city)}</span></div>
            <div class="muted">${esc(p.qty)} ${esc(p.unit || '')} ${p.brand ? '· ' + esc(p.brand) : ''} · ${esc(p.date)}</div>
            <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge ${badgeCls}">${esc(badgeTxt)}</span>
              ${cpn ? `<span class="badge ok">🎟️ ${esc(cpn.code)}</span>` : ''}
              <span class="muted" style="cursor:pointer" onclick="startReport('entry',dec('${enc(p.id)}'),dec('${enc(p.name)}'))">🚩 Report</span>
            </div>
          </div>
          <div class="price">₹${esc(p.price)}</div>
        </div>`;
      }).join('')}
    </div>`;
  }).join('');
}

// --- Shop Detail, Coupons, Reviews, Buyer-Seller Chat & 5-Strike Report ---
function openShop(shopId, fallbackName) {
  S.activeShopId = shopId;
  S.activeShopName = fallbackName || 'Shop';
  go('shop');
}

function findActiveShop() {
  const shops = allShops();
  let sh = shops.find(s => s.id === S.activeShopId);
  if (!sh && String(S.activeShopId).startsWith('name:')) {
    const nm = String(S.activeShopId).slice(5);
    sh = shops.find(s => s.biz === nm) || { id: S.activeShopId, biz: nm, type: 'Local Shop', address: '', city: S.loc.city, state: S.loc.state, nb: S.loc.nb, tags: [], demo: true, reportCount: reportStatsFor('shop', S.activeShopId).count };
  }
  return sh || { id: S.activeShopId, biz: S.activeShopName, type: 'Shop', city: S.loc.city, state: S.loc.state, nb: '', tags: [], demo: true, reportCount: 0 };
}

function shopScreen() {
  const sh = findActiveShop();
  const st = reportStatsFor('shop', sh.id);
  const rc = Math.max(sh.reportCount || 0, st.count);
  const isBlocked = !!sh.isBlocked || rc >= REPORT_BLOCK_LIMIT;
  const coupons = allCoupons().filter(c => c.shopId === sh.id && c.active);
  const items = allEntries().filter(p => p.shopId === sh.id || (p.shop && p.shop === sh.biz));
  const revs = allReviews(sh.id);
  const avg = revs.length ? (revs.reduce((a, b) => a + b.rating, 0) / revs.length).toFixed(1) : 'New';
  const msgs = SHOP_MESSAGES.filter(m => m.shopId === sh.id);

  return `${topbar()}<div class="screen" style="padding-top:12px">
    <div class="row" style="margin-bottom:10px">
      <button class="btn sm ghost" onclick="go('main')">← Back</button>
      <button class="btn sm danger" onclick="startReport('shop',dec('${enc(sh.id)}'),dec('${enc(sh.biz)}'))">🚩 ${esc(t('report'))} (${rc}/${REPORT_BLOCK_LIMIT})</button>
    </div>
    ${isBlocked ? `<div class="note" style="border-color:var(--danger);background:#FDECEC">⛔ Yeh shop 5+ reports ki wajah se auto-block ho chuki hai.</div>` : ''}
    <div class="card">
      <div class="row"><h1>${esc(sh.biz)}</h1><span class="badge ${sh.demo ? 'demo' : 'ok'}">${sh.demo ? esc(t('demo')) : 'Registered'}</span></div>
      <div class="muted">⭐ ${avg} (${revs.length} reviews) · ${esc(sh.type || 'Store')}</div>
      <div class="muted" style="margin-top:4px">📍 ${esc(sh.address ? sh.address + ', ' : '')}${esc(sh.nb ? sh.nb + ', ' : '')}${esc(sh.city)}</div>
      ${sh.tags && sh.tags.length ? `<div class="tag-wrap" style="margin-top:8px;margin-bottom:0">${sh.tags.map(tg => `<span class="badge ok">${esc(tg)}</span>`).join('')}</div>` : ''}
    </div>

    <h2>🎟️ ${esc(t('coupons'))}</h2>
    ${coupons.length ? coupons.map(c => `<div class="coupon-box row">
      <div><b>${esc(c.code)}</b> — ${c.type === 'pct' ? c.value + '% OFF' : '₹' + c.value + ' OFF'}
        <div class="muted">${esc(c.desc)}${c.minSpend ? ' · Min ₹' + c.minSpend : ''}</div>
      </div>
      <button class="btn sm" onclick="copyCoupon(dec('${enc(c.code)}'))">Copy</button>
    </div>`).join('') : `<div class="card muted">Abhi koi active coupon nahi hai.</div>`}

    <h2>🛒 Listed Prices (${items.length})</h2>
    ${items.length ? `<div class="card">${items.map(p => `<div class="row" style="padding:6px 0;border-bottom:1px solid #EEF6F2">
      <div><b>${esc(p.name)}</b><div class="muted">${esc(p.qty)} ${esc(p.unit || '')} · ${esc(p.date)}</div></div>
      <div class="price" style="font-size:18px">₹${esc(p.price)}</div>
    </div>`).join('')}</div>` : `<div class="card muted">Is shop ke items abhi list nahi hain.</div>`}

    <h2>⭐ ${esc(t('reviews'))}</h2>
    <div class="card">
      <div class="stars">${[1, 2, 3, 4, 5].map(n => `<button class="star-btn ${S.revRating >= n ? 'on' : ''}" onclick="S.revRating=${n};render()">★</button>`).join('')}</div>
      <textarea id="rev_txt" rows="2" placeholder="Apna experience likhein..."></textarea>
      <button class="btn sm" onclick="requireLogin(()=>submitReview('${esc(sh.id)}'))">Post Review</button>
      ${revs.map(r => `<div style="margin-top:10px;padding-top:8px;border-top:1px solid #EEF6F2">
        <div class="row"><b>${esc(r.userName)}</b><span class="muted">${'★'.repeat(r.rating)} · ${esc(r.date)}</span></div>
        <div class="muted" style="color:var(--navy);margin-top:2px">${esc(r.comment)}</div>
      </div>`).join('')}
    </div>

    <h2>💬 Buyer–Seller ${esc(t('chat'))}</h2>
    <div class="card">
      <div class="chat-box">${msgs.length ? msgs.map(m => `<div class="chat-msg ${m.senderRole === 'seller' ? 'seller' : ''}">
        <div class="row"><b>${esc(m.senderName)} (${esc(m.senderRole)})</b><span class="muted">${esc(m.time || '')}</span></div>
        <div>${esc(m.text)}</div>
      </div>`).join('') : `<div class="muted">Shop owner se stock ya price poochne ke liye message bhejein.</div>`}</div>
      <div class="row">
        <input id="chat_in" style="margin-bottom:0" placeholder="Message likhein..."/>
        <button class="btn sm" onclick="requireLogin(()=>sendShopMsg('${esc(sh.id)}'))">Send</button>
      </div>
    </div>
  </div>`;
}

function copyCoupon(code) {
  if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
  toast(`Coupon "${code}" copy ho gaya!`);
}

async function submitReview(shopId) {
  const txt = $('#rev_txt').value.trim();
  if (!txt) { toast('Review comment likhein'); return; }
  const userName = (S.user && S.user.name) || 'Buyer';
  const saved = await DB.addReview({ shopId, userName, rating: S.revRating, comment: txt });
  USER_REVIEWS.unshift(saved);
  toast('Review post ho gaya!');
  render();
}

async function sendShopMsg(shopId) {
  const txt = $('#chat_in').value.trim();
  if (!txt) return;
  const senderName = (S.user && S.user.name) || (S.role === 'seller' ? 'Seller' : 'Buyer');
  const saved = await DB.sendMessage({ shopId, senderName, senderRole: S.role || 'user', text: txt });
  SHOP_MESSAGES.push(saved);
  render();
}

function startReport(targetType, targetId, label) {
  S.reportTarget = { targetType, targetId, label };
  go('report');
}

function reportScreen() {
  const rt = S.reportTarget || { targetType: 'shop', targetId: '', label: 'Item' };
  const st = reportStatsFor(rt.targetType, rt.targetId);
  return `${topbar()}<div class="screen">
    <div class="row"><h1>🚩 ${esc(t('report'))}</h1><button class="btn sm ghost" onclick="go('main')">Cancel</button></div>
    <p class="sub">${esc(rt.label)} — ${st.count}/${REPORT_BLOCK_LIMIT} strikes. 5 reports par auto-block ho jaayega.</p>
    <div class="card">
      <label>Reason chunein</label>
      <select id="rep_reason">${REPORT_REASONS.map(r => `<option>${esc(r)}</option>`).join('')}</select>
      <button class="btn danger" onclick="submitReport()">Submit Report</button>
    </div>
  </div>`;
}

function submitReport() {
  const rt = S.reportTarget;
  if (!rt) { go('main'); return; }
  const reporter = (S.user && S.user.id) || 'anon-device';
  const already = REPORTS.some(r => r.targetType === rt.targetType && r.targetId === rt.targetId && r.reporter === reporter);
  if (already) { toast('Aap pehle hi is item ko report kar chuke hain'); go('main'); return; }
  REPORTS.push({ targetType: rt.targetType, targetId: rt.targetId, reporter, reason: $('#rep_reason').value, date: todayISO() });
  DB.saveReports(REPORTS);
  const st = reportStatsFor(rt.targetType, rt.targetId);
  toast(st.blocked ? '5 strikes poore! Yeh item/shop auto-block ho gaya.' : `Report darj hua (${st.count}/${REPORT_BLOCK_LIMIT})`);
  go('main');
}

// --- Contribution Form ---
function addScreen() {
  return `${topbar()}<div class="screen" style="padding-top:12px">
    <h1>${esc(t('add'))}</h1>
    <div class="note">Aapka contribution "Unverified" label ke saath dikhega jab tak approve na ho.</div>
    <label>Type</label>
    <select id="c_type" onchange="S.ctype=this.value;render()">
      <option value="product" ${S.ctype === 'product' ? 'selected' : ''}>${esc(t('product'))}</option>
      <option value="service" ${S.ctype === 'service' ? 'selected' : ''}>${esc(t('service'))}</option>
      <option value="transport" ${S.ctype === 'transport' ? 'selected' : ''}>${esc(t('transport'))}</option>
    </select>
    <label>${esc(t('product'))} / Service name</label><input id="c_name" placeholder="e.g. Toor Dal / Auto Ride"/>
    <label>Category</label><select id="c_cat">${CATEGORIES.map(c => `<option value="${c.id}">${esc(c[LANG] || c.en)}</option>`).join('')}</select>
    <label>Brand (optional)</label><input id="c_brand"/>
    <div class="row">
      <div style="flex:1"><label>Quantity</label><input id="c_qty" type="number" value="1"/></div>
      <div style="flex:1"><label>Unit</label><input id="c_unit" placeholder="kg, L, km, visit"/></div>
    </div>
    <label>${esc(t('price'))}</label><input id="c_price" type="number"/>
    <label>${esc(t('shop'))}</label><input id="c_shop"/>
    <div class="row">
      <div style="flex:1"><label>${esc(t('state'))}</label><input id="c_state" value="${esc(S.loc.state)}"/></div>
      <div style="flex:1"><label>${esc(t('city'))}</label><input id="c_city" value="${esc(S.loc.city)}"/></div>
    </div>
    <label>Neighbourhood (optional)</label><input id="c_nb" value="${esc(S.loc.nb)}"/>
    <label>${esc(t('date'))}</label><input id="c_date" type="date" value="${todayISO()}"/>
    ${transportFields()}
    <label>${esc(t('notes'))}</label><textarea id="c_notes" rows="2"></textarea>
    <button class="btn" onclick="requireLogin(submitContribution)">${esc(t('submit'))}</button>
  </div>`;
}

function transportFields() {
  if (S.ctype !== 'transport') return '';
  return `<div class="card"><b>🚕 ${esc(t('transport'))}</b>
    <label>Starting point</label><input id="tr_start"/>
    <label>Destination</label><input id="tr_dest"/>
    <label>Vehicle type</label><select id="tr_veh">${UNITS_TRANSPORT.map(v => `<option>${esc(v)}</option>`).join('')}</select>
    <label>Distance (km, if known)</label><input id="tr_dist" type="number"/>
    <div class="row">
      <div style="flex:1"><label>Base fare (₹)</label><input id="tr_base" type="number"/></div>
      <div style="flex:1"><label>Extra (₹)</label><input id="tr_extra" type="number" value="0"/></div>
    </div>
    <label>Total fare (₹) — auto-calc if blank</label><input id="tr_total" type="number"/>
  </div>`;
}

async function submitContribution() {
  const v = id => (document.getElementById(id)?.value || '').trim();
  const type = S.ctype || 'product';
  let price = Number(v('c_price'));
  let transport = null;
  if (type === 'transport') {
    const base = Number(v('tr_base')) || 0, extra = Number(v('tr_extra')) || 0;
    const total = Number(v('tr_total')) || (base + extra) || price;
    transport = { start: v('tr_start'), dest: v('tr_dest'), vehicle: v('tr_veh'), distance: Number(v('tr_dist')) || null, base, extra, total };
    price = total;
    if (!transport.start || !transport.dest) { toast('Starting point aur destination zaroori hain'); return; }
  }
  if (!v('c_name') || !(price > 0) || !v('c_city') || !v('c_date')) { toast('Name, price (>0), city aur date zaroori hain'); return; }
  if (price > 100000) { toast('Price bahut zyada hai, dobara check karein (outlier)'); return; }
  const dup = allEntries().some(p => p.name === v('c_name') && p.shop === v('c_shop') && p.date === v('c_date') && p.price === price && p.city === v('c_city'));
  if (dup) { toast('Yeh entry pehle se maujood hai (duplicate)'); return; }

  const entry = {
    id: 'c' + Date.now(), kind: type, name: v('c_name'), cat: v('c_cat'), brand: v('c_brand'),
    qty: Number(v('c_qty')) || 1, unit: v('c_unit'), price, currency: 'INR', shop: v('c_shop'),
    city: v('c_city'), state: v('c_state'), nb: v('c_nb'), date: v('c_date'), notes: v('c_notes'),
    status: 'unverified', source: 'community', transport
  };
  await DB.addEntry(entry);
  CONTRIBUTIONS.unshift(entry);
  S.ctype = 'product';
  toast(t('saved'));
  S.tab = 'home';
  render();
}

// --- Money / Expenses ---
function expenseScreen() {
  const total = EXPENSES.reduce((s, e) => s + Number(e.amount), 0);
  const byCat = EXPENSE_CATS.map(c => ({ c, sum: EXPENSES.filter(e => e.cat === c.id).reduce((s, e) => s + Number(e.amount), 0) }));
  return `${topbar()}<div class="screen" style="padding-top:12px">
    <h1>${esc(t('expenses'))}</h1>
    <div class="card">
      <div class="muted">${esc(t('total'))}</div>
      <div class="price">₹${total}</div>
      ${byCat.filter(x => x.sum > 0).map(x => {
        const pct = total ? Math.round((x.sum / total) * 100) : 0;
        return `<div class="muted" style="margin-top:8px">${esc(x.c[LANG] || x.c.en)}: ₹${x.sum} (${pct}%)</div><div class="bar"><div style="width:${pct}%"></div></div>`;
      }).join('')}
    </div>
    <div class="card">
      <label>${esc(t('name'))}</label><input id="e_name" placeholder="e.g. Sabzi / Metro"/>
      <label>${esc(t('amount'))} (₹)</label><input id="e_amt" type="number"/>
      <label>Category</label><select id="e_cat">${EXPENSE_CATS.map(c => `<option value="${c.id}">${esc(c[LANG] || c.en)}</option>`).join('')}</select>
      <label>${esc(t('date'))}</label><input id="e_date" type="date" value="${todayISO()}"/>
      <button class="btn" onclick="addExpense()">${esc(t('addExp'))}</button>
    </div>
    ${EXPENSES.length ? EXPENSES.map(e => `<div class="card row">
      <div><b>${esc(e.name)}</b><div class="muted">${esc(e.date)} · ${esc(e.cat)}</div></div>
      <div class="row"><b>₹${esc(e.amount)}</b><button class="btn sm ghost" onclick="delExpense('${esc(e.id)}')">✕</button></div>
    </div>`).join('') : `<div class="card muted">${esc(t('noData'))}</div>`}
  </div>`;
}

async function addExpense() {
  const n = $('#e_name').value.trim(), a = Number($('#e_amt').value), d = $('#e_date').value, c = $('#e_cat').value;
  if (!n || !(a > 0)) { toast('Naam aur amount daalein'); return; }
  const saved = await DB.addExpense({ name: n, amount: a, date: d, cat: c });
  EXPENSES.unshift(saved);
  render();
}

async function delExpense(id) {
  await DB.deleteExpense(id);
  const idx = EXPENSES.findIndex(x => x.id === id);
  if (idx >= 0) EXPENSES.splice(idx, 1);
  render();
}

// --- Seller Shop, Tags, Products, Coupons & Promotions ---
function sellerShopScreen() {
  const sh = myShop();
  const activeTags = sh ? (sh.tags || []) : S.sellerTags;
  const shopCoupons = sh ? allCoupons().filter(c => c.shopId === sh.id) : [];
  const shopItems = sh ? allEntries().filter(p => p.shopId === sh.id) : [];

  return `${topbar()}<div class="screen" style="padding-top:12px">
    <div class="row"><h1>🏪 My Shop</h1>${mascotSellerSvg(54)}</div>
    <div class="card">
      <b>${sh ? 'Edit Shop Profile' : 'Create Your Shop'}</b>
      <label>${esc(t('bizName'))}</label><input id="sh_biz" value="${esc(sh ? sh.biz : '')}" placeholder="e.g. Gupta Kirana"/>
      <label>${esc(t('bizType'))}</label><select id="sh_type">${TAG_LIST.map(x => `<option ${sh && sh.type === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
      <label>${esc(t('bizAddr'))}</label><input id="sh_addr" value="${esc(sh ? sh.address : '')}"/>
      <div class="row">
        <div style="flex:1"><label>${esc(t('city'))}</label><input id="sh_city" value="${esc(sh ? sh.city : S.loc.city)}"/></div>
        <div style="flex:1"><label>Neighbourhood</label><input id="sh_nb" value="${esc(sh ? sh.nb : S.loc.nb)}"/></div>
      </div>
      <label>Shop Tags</label>
      <div class="tag-wrap">${TAG_LIST.map(tg => `<span class="tag-pill ${activeTags.includes(tg) ? 'on' : ''}" onclick="toggleSellerTag('${esc(tg)}')">${esc(tg)}</span>`).join('')}</div>
      <button class="btn" onclick="requireLogin(saveSellerShop)">Save Shop</button>
    </div>

    ${sh ? `
      <div class="card">
        <b>➕ Add Shop Product / Service</b>
        <label>Item Name</label><input id="sp_name" placeholder="e.g. Basmati Rice"/>
        <div class="row">
          <div style="flex:1"><label>Price (₹)</label><input id="sp_price" type="number"/></div>
          <div style="flex:1"><label>Qty & Unit</label><input id="sp_unit" placeholder="1 kg"/></div>
        </div>
        <label>Category</label><select id="sp_cat">${CATEGORIES.map(c => `<option value="${c.id}">${esc(c.en)}</option>`).join('')}</select>
        <button class="btn" onclick="requireLogin(()=>addShopProduct('${esc(sh.id)}'))">Add to Shop</button>
        ${shopItems.length ? `<div style="margin-top:10px">${shopItems.map(p => `<div class="row" style="padding:6px 0;border-top:1px solid #EEF6F2"><span>${esc(p.name)} (${esc(p.unit)})</span><b>₹${esc(p.price)}</b></div>`).join('')}</div>` : ''}
      </div>

      <div class="card">
        <b>🎟️ Create Coupon / Discount</b>
        <div class="row">
          <div style="flex:1"><label>Code</label><input id="cp_code" placeholder="SAVE15"/></div>
          <div style="flex:1"><label>Type</label><select id="cp_type"><option value="pct">% Off</option><option value="flat">₹ Flat Off</option></select></div>
        </div>
        <div class="row">
          <div style="flex:1"><label>Discount Value</label><input id="cp_val" type="number" placeholder="15"/></div>
          <div style="flex:1"><label>Min Spend (₹)</label><input id="cp_min" type="number" value="0"/></div>
        </div>
        <label>Description</label><input id="cp_desc" placeholder="Weekend offer on groceries"/>
        <button class="btn" onclick="requireLogin(()=>addShopCoupon('${esc(sh.id)}'))">Add Coupon</button>
        ${shopCoupons.map(c => `<div class="coupon-box row">
          <div><b>${esc(c.code)}</b> (${c.type === 'pct' ? c.value + '%' : '₹' + c.value} off) · ${c.active ? 'Active' : 'Paused'}</div>
          <button class="btn sm ghost" onclick="toggleCouponState('${esc(c.id)}')">${c.active ? 'Pause' : 'Resume'}</button>
        </div>`).join('')}
      </div>

      <button class="btn ghost" onclick="openShop(dec('${enc(sh.id)}'),dec('${enc(sh.biz)}'))">Open Public Shop Page (Reviews & Chat) →</button>
    ` : `<div class="note">Products aur coupons add karne ke liye pehle apni shop save karein.</div>`}
  </div>`;
}

function toggleSellerTag(tg) {
  const sh = myShop();
  const arr = sh ? (sh.tags = sh.tags || []) : S.sellerTags;
  const idx = arr.indexOf(tg);
  if (idx >= 0) arr.splice(idx, 1); else arr.push(tg);
  render();
}

async function saveSellerShop() {
  const biz = $('#sh_biz').value.trim();
  const city = $('#sh_city').value.trim() || S.loc.city;
  if (!biz) { toast('Business name zaroori hai'); return; }
  const existing = myShop();
  const saved = await DB.saveShop({
    id: existing && existing.id,
    biz,
    type: $('#sh_type').value,
    address: $('#sh_addr').value.trim(),
    city,
    state: S.loc.state,
    nb: $('#sh_nb').value.trim(),
    tags: existing ? existing.tags : S.sellerTags
  });
  const idx = USER_SHOPS.findIndex(x => x.id === saved.id);
  if (idx >= 0) USER_SHOPS[idx] = saved; else USER_SHOPS.unshift(saved);
  toast('Shop save ho gayi!');
  render();
}

async function addShopProduct(shopId) {
  const sh = myShop();
  const name = $('#sp_name').value.trim(), price = Number($('#sp_price').value), unit = $('#sp_unit').value.trim() || '1 unit';
  if (!name || !(price > 0)) { toast('Item name aur price (>0) daalein'); return; }
  const entry = {
    id: 'sp' + Date.now(), kind: 'product', name, cat: $('#sp_cat').value, brand: '',
    qty: 1, unit, price, currency: 'INR', shop: sh.biz, shopId,
    city: sh.city, state: sh.state, nb: sh.nb, date: todayISO(),
    notes: 'Added by seller', status: 'unverified', source: 'seller'
  };
  await DB.addEntry(entry);
  CONTRIBUTIONS.unshift(entry);
  toast('Product shop mein add ho gaya!');
  render();
}

async function addShopCoupon(shopId) {
  const code = $('#cp_code').value.trim().toUpperCase(), val = Number($('#cp_val').value);
  if (!code || !(val > 0)) { toast('Coupon code aur discount value daalein'); return; }
  const saved = await DB.saveCoupon({
    shopId, code, type: $('#cp_type').value, value: val,
    minSpend: Number($('#cp_min').value) || 0, desc: $('#cp_desc').value.trim()
  });
  USER_COUPONS.unshift(saved);
  toast('Coupon add ho gaya!');
  render();
}

async function toggleCouponState(id) {
  await DB.toggleCoupon(id);
  const c = USER_COUPONS.find(x => x.id === id);
  if (c) c.active = !c.active;
  render();
}

function promoStatus(p) {
  const start = new Date(p.startDate);
  const end = new Date(start.getTime() + (p.days || 1) * 86400000);
  const now = new Date();
  if (now < start) return { label: 'Scheduled', end: end.toISOString().slice(0, 10) };
  if (now <= end) return { label: 'Active (Demo)', end: end.toISOString().slice(0, 10) };
  return { label: 'Ended', end: end.toISOString().slice(0, 10) };
}

function sellerPromoScreen() {
  const sh = myShop();
  const list = allPromos();
  return `${topbar()}<div class="screen" style="padding-top:12px">
    <h1>📢 ${esc(t('promoted'))}</h1>
    <div class="note">Demo mode: Timeline aur budget preview bina payment ke kaam karta hai. Real billing ke liye Razorpay (API_PENDING) lagega.</div>
    <div class="card">
      <b>New Promotion Campaign</b>
      <label>Product / Offer Name</label><input id="pr_prod" placeholder="e.g. Fresh Atta Offer"/>
      <div class="row">
        <div style="flex:1"><label>Budget / day (₹)</label><input id="pr_bgt" type="number" value="100" oninput="updatePromoCalc()"/></div>
        <div style="flex:1"><label>Days</label><input id="pr_days" type="number" value="7" oninput="updatePromoCalc()"/></div>
      </div>
      <div class="row">
        <div style="flex:1"><label>Start Date</label><input id="pr_start" type="date" value="${todayISO()}"/></div>
        <div style="flex:1"><label>Target Scope</label><select id="pr_scope"><option value="nb">Neighbourhood</option><option value="city" selected>City</option><option value="state">State</option></select></div>
      </div>
      <div id="pr_calc" class="muted" style="margin-bottom:10px">Estimated Demo Total: ₹700</div>
      <button class="btn" onclick="requireLogin(()=>createDemoPromo('${esc(sh ? sh.id : 'demo-s1')}'))">Schedule Demo Promotion</button>
    </div>
    <h2>Promotion Timeline (${list.length})</h2>
    ${list.map(p => {
      const st = promoStatus(p);
      return `<div class="card">
        <div class="row"><b>${esc(p.productName)}</b><span class="badge ${st.label.includes('Active') ? 'ok' : 'demo'}">${esc(st.label)}</span></div>
        <div class="timeline-bar muted">📅 ${esc(p.startDate)} → ${esc(st.end)} (${p.days}d) · ₹${p.budgetPerDay * p.days} · Scope: ${esc(p.scope)}</div>
      </div>`;
    }).join('')}
  </div>`;
}

function updatePromoCalc() {
  const b = Number($('#pr_bgt')?.value || 0), d = Number($('#pr_days')?.value || 0);
  if ($('#pr_calc')) $('#pr_calc').textContent = `Estimated Demo Total: ₹${b * d} (Razorpay API_PENDING)`;
}

async function createDemoPromo(shopId) {
  const productName = $('#pr_prod').value.trim();
  const budgetPerDay = Number($('#pr_bgt').value), days = Number($('#pr_days').value), startDate = $('#pr_start').value;
  if (!productName || !(budgetPerDay > 0) || !(days > 0) || !startDate) { toast('Product, budget, days aur start date daalein'); return; }
  const saved = await DB.savePromotion({ shopId, productName, budgetPerDay, days, startDate, scope: $('#pr_scope').value });
  PROMOTIONS.unshift(saved);
  toast('Demo promotion timeline mein schedule ho gayi!');
  render();
}

// --- Settings & Profile Edit ---
function settingsScreen() {
  const u = S.user || {};
  return `${topbar()}<div class="screen">
    <h1>${esc(t('settings'))}</h1>
    <div class="card">
      <b>👤 ${esc(t('profile'))}</b>
      <div class="muted" style="margin-bottom:8px">${u.email ? esc(u.email) : 'Guest mode'} · Role: ${esc(S.role || u.role || 'user')}</div>
      <label>${esc(t('name'))}</label><input id="pf_name" value="${esc(u.name || '')}" placeholder="Your name"/>
      <div class="row">
        <div style="flex:1"><label>${esc(t('city'))}</label><input id="pf_city" value="${esc(u.city || S.loc.city)}"/></div>
        <div style="flex:1"><label>Neighbourhood</label><input id="pf_nb" value="${esc(u.neighbourhood || S.loc.nb)}"/></div>
      </div>
      <button class="btn sm" onclick="saveProfileEdit()">Save Profile</button>
    </div>

    <h2>${esc(t('language'))} (${LANGS.length})</h2>
    <div class="lang-grid">${LANGS.map(l => `<div class="lang-chip ${l.code === LANG ? 'on' : ''}" onclick="setLang('${l.code}')">${esc(l.name)}${isTranslated(l.code) ? '' : ' ·*'}</div>`).join('')}</div>
    <p class="muted" style="margin-top:8px">* ${esc(t('skipPending'))} (English fallback)</p>

    <h2>Account</h2>
    ${S.user || S.loggedIn ? `<button class="btn danger" onclick="logout()">Logout</button>` : `<button class="btn" onclick="go('login')">Login / Sign up</button>`}
    <button class="btn ghost" onclick="S.role=null;S.user=null;go('role')">${esc(t('switchRole'))}</button>
  </div>`;
}

async function saveProfileEdit() {
  const name = $('#pf_name').value.trim();
  const city = $('#pf_city').value.trim() || S.loc.city;
  const nb = $('#pf_nb').value.trim();
  const updated = await DB.updateProfile({ name, role: S.role || (S.user && S.user.role) || 'user', city, state: S.loc.state, neighbourhood: nb });
  S.user = updated;
  S.loc = { ...S.loc, city, nb };
  DB.LS.set('loc', S.loc);
  toast('Profile update ho gayi!');
  render();
}

// --- Navigation & Boot ---
function nav() {
  const tabs = [['home', '🏠', t('home')], ['search', '🔍', t('search')], ['add', '➕', t('add')]];
  if (S.role === 'seller') {
    tabs.push(['shopMgr', '🏪', t('shopTab')], ['promo', '📢', t('promoted')]);
  } else {
    tabs.push(['money', '💰', t('money')]);
  }
  tabs.push(['me', '⚙️', t('settings')]);
  return `<nav class="nav">${tabs.map(([k, i, l]) => `<button class="${S.tab === k ? 'on' : ''}" onclick="S.tab='${k}';S.screen='main';render()"><span class="ic">${i}</span>${esc(l)}</button>`).join('')}</nav>`;
}

function main() {
  const map = {
    home: homeScreen,
    search: homeScreen,
    add: addScreen,
    money: expenseScreen,
    shopMgr: sellerShopScreen,
    promo: sellerPromoScreen,
    me: settingsScreen
  };
  const body = (map[S.tab] || homeScreen)();
  return body + nav();
}

const SCREENS = { splash, lang: langScreen, role: roleScreen, signup: signupScreen, login: loginScreen, tour: tourScreen, settings: settingsScreen, shop: shopScreen, report: reportScreen, loc: locScreen, main };

function render() {
  const fn = SCREENS[S.screen] || main;
  $('#app').innerHTML = fn();
}

document.addEventListener('DOMContentLoaded', async () => {
  const savedLoc = DB.LS.get('loc', null);
  if (savedLoc && savedLoc.city) S.loc = savedLoc;
  REPORTS.push(...DB.loadReports());

  const sess = await DB.getSession();
  S.loggedIn = !!sess;
  S.user = await DB.getProfile();
  if (S.user && S.user.role) S.role = S.user.role;
  if (S.user && S.user.city) S.loc = { city: S.user.city, state: S.user.state || S.loc.state, nb: S.user.neighbourhood || S.loc.nb };

  render();

  // Auto-advance splash screen after 3 seconds if not onboarded
  if (S.screen === 'splash' && !localStorage.getItem('lf_onboarded')) {
    setTimeout(() => {
      go('lang');
    }, 3000);
  }

  const [exps, rows, shops, coupons, reviews, msgs, promos] = await Promise.all([
    DB.loadExpenses(), DB.loadEntries(), DB.loadShops(), DB.loadCoupons(),
    DB.loadReviews(), DB.loadMessages(), DB.loadPromotions()
  ]);
  EXPENSES.push(...exps);
  CONTRIBUTIONS.push(...rows.map(r => ({
    id: r.id, kind: r.kind, name: r.name, cat: r.category, brand: r.brand,
    qty: r.qty, unit: r.unit, price: Number(r.price), currency: r.currency,
    shop: r.shop, shopId: r.shop_id, city: r.city, state: r.state, nb: r.neighbourhood,
    date: r.observed_on, notes: r.notes, status: r.status, source: r.source,
    transport: r.transport, isBlocked: r.is_blocked
  })));
  USER_SHOPS.push(...shops);
  USER_COUPONS.push(...coupons);
  USER_REVIEWS.push(...reviews);
  SHOP_MESSAGES.push(...msgs);
  PROMOTIONS.push(...promos);
  if (S.screen === 'main') render();
});
