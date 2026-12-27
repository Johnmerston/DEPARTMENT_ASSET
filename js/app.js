/* ============================================================
   Department Resource Manager — Mobile app
   Data source: Google Apps Script Web App (mobilePull / auth / mobileSave / mobileDelete)
   ============================================================ */

const ICONS = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  microscope: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.6A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.4L14.2 10.4a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  edit: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'
};

const MODULES = {
  instruments: { label: 'Instruments', one: 'Instrument', icon: 'microscope', tone: 'blue' },
  chemicals: { label: 'Chemicals', one: 'Chemical', icon: 'flask', tone: 'teal' },
  consumables: { label: 'Consumables', one: 'Consumable', icon: 'package', tone: 'amber' },
  technology: { label: 'Technology', one: 'Technology Asset', icon: 'monitor', tone: 'violet' },
  experiments: { label: 'Experiments', one: 'Experiment', icon: 'clipboard', tone: 'green' },
  procurement: { label: 'Procurement', one: 'Purchase Record', icon: 'cart', tone: 'blue' },
  maintenance: { label: 'Maintenance', one: 'Maintenance Record', icon: 'wrench', tone: 'amber' },
  documents: { label: 'Documents', one: 'Document', icon: 'file', tone: 'gray' }
};

const STORAGE_URL = 'drm_sync_url';
const CACHE_KEY = 'drm_cache_v1';
const AUTH_KEY = 'drm_auth';
const APP_VERSION = '1.0.0';

const state = {
  url: '',
  data: null,
  syncedAt: null,
  tab: 'home',
  assetType: 'instruments',
  assetSearch: '',
  assetFilter: 'All',
  moreView: null,
  search: '',
  auth: null,
  syncing: false,
  legacyMode: false,
  bootError: null
};

/* ---------------- Utilities ---------------- */

function icon(name, size = 20, cls = '') {
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
function el(id) { return document.getElementById(id); }
function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function todayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function dateOnly(v) {
  if (v === null || v === undefined || v === '') return '';
  const s = String(v).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
    if (s.length === 10) return s;
    const d = new Date(s);
    if (!isNaN(d)) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    return s.slice(0, 10);
  }
  const d = new Date(s);
  if (isNaN(d)) return s;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function fmtDate(v) {
  const ymd = dateOnly(v);
  if (!ymd) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  if (!m) return ymd;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mi = parseInt(m[2], 10) - 1;
  if (mi < 0 || mi > 11) return ymd;
  return `${parseInt(m[3], 10)} ${months[mi]} ${m[1]}`;
}
function daysFromToday(ymd) {
  if (!ymd) return null;
  const a = new Date(ymd + 'T00:00:00');
  const b = new Date(todayYMD() + 'T00:00:00');
  if (isNaN(a)) return null;
  return Math.round((a - b) / 86400000);
}
function timeAgo(iso) {
  if (!iso) return '';
  const t = new Date(iso).getTime();
  if (isNaN(t)) return '';
  const diff = Math.max(0, Date.now() - t);
  const s = Math.floor(diff / 1000);
  if (s < 45) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return m + ' min ago';
  const h = Math.floor(m / 60);
  if (h < 24) return h + (h === 1 ? ' hr ago' : ' hrs ago');
  const d = Math.floor(h / 24);
  if (d < 7) return d + (d === 1 ? ' day ago' : ' days ago');
  return fmtDate(dateOnly(iso));
}
function money(v) {
  if (v === '' || v === null || v === undefined) return '';
  const n = Number(v);
  if (isNaN(n)) return String(v);
  return '\u20B9' + n.toLocaleString('en-IN');
}
function amount(n, unit) {
  const num = Number(n);
  const q = isNaN(num) ? String(n) : (Number.isInteger(num) ? num.toLocaleString('en-IN') : num.toString());
  return q + (unit ? ' ' + unit : '');
}
function isEditor() { return !!(state.auth && state.auth.username === 'JM'); }

let toastTimer = null;
function toast(msg, type = 'info') {
  const t = el('toast');
  t.className = 'toast ' + type;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
}

function confirmDialog(title, msg, okLabel) {
  return new Promise(resolve => {
    el('confirm-title').textContent = title;
    el('confirm-msg').textContent = msg;
    el('confirm-yes').textContent = okLabel || 'Confirm';
    el('confirm-overlay').classList.remove('hidden');
    const done = (val) => {
      el('confirm-overlay').classList.add('hidden');
      el('confirm-yes').onclick = null;
      el('confirm-no').onclick = null;
      resolve(val);
    };
    el('confirm-yes').onclick = () => done(true);
    el('confirm-no').onclick = () => done(false);
  });
}

/* ---------------- Data helpers ---------------- */

function normalizeData(json) {
  const out = {};
  ['instruments', 'chemicals', 'consumables', 'technology', 'experiments', 'procurement', 'maintenance', 'documents',
   'experiment_instruments', 'experiment_chemicals', 'experiment_consumables'].forEach(k => {
    out[k] = Array.isArray(json[k]) ? json[k] : [];
  });
  out.syncTime = json.syncTime || '';
  return out;
}

function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return;
    const c = JSON.parse(raw);
    if (c && c.data) {
      state.data = normalizeData(c.data);
      state.syncedAt = c.syncedAt || null;
    }
  } catch (e) { /* ignore corrupt cache */ }
}
function saveCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data: state.data, syncedAt: state.syncedAt }));
  } catch (e) { /* storage full / private mode */ }
}

function list(module) { return (state.data && state.data[module]) || []; }
function findRecord(module, id) {
  return list(module).find(r => String(r.id) === String(id)) || null;
}

function chemicalStatus(c) {
  const qty = Number(c.quantity) || 0;
  const exp = dateOnly(c.expiry_date);
  const today = todayYMD();
  if (qty <= 0) return { label: 'Exhausted', tone: 'red' };
  if (exp && exp < today) return { label: 'Expired', tone: 'red' };
  if (exp) {
    const d = daysFromToday(exp);
    if (d !== null && d <= 60) return { label: 'Expiring Soon', tone: 'amber' };
  }
  if (Number(c.minimum_stock) > 0 && qty <= Number(c.minimum_stock)) return { label: 'Low Stock', tone: 'amber' };
  return { label: 'Available', tone: 'green' };
}
function consumableStatus(c) {
  const qty = Number(c.quantity) || 0;
  const exp = dateOnly(c.expiry_date);
  const today = todayYMD();
  if (qty <= 0) return { label: 'Exhausted', tone: 'red' };
  if (exp && exp < today) return { label: 'Expired', tone: 'red' };
  if (exp) {
    const d = daysFromToday(exp);
    if (d !== null && d <= 60) return { label: 'Expiring Soon', tone: 'amber' };
  }
  if (Number(c.minimum_stock) > 0 && qty <= Number(c.minimum_stock)) return { label: 'Low Stock', tone: 'amber' };
  return { label: 'Available', tone: 'green' };
}
function statusTone(status) {
  const map = {
    'Operational': 'green', 'Under Maintenance': 'blue', 'Non-functional': 'red', 'Retired': 'red', 'Missing': 'red', 'Out of Service': 'red',
    'Completed': 'green', 'Received': 'green', 'Pending': 'amber', 'Ordered': 'amber', 'In Progress': 'blue', 'Cancelled': 'red',
    'Pass': 'green', 'Fail': 'red', 'Maintenance': 'blue', 'Calibration': 'violet'
  };
  return map[status] || 'gray';
}
function recordStatus(module, r) {
  if (module === 'chemicals') return chemicalStatus(r);
  if (module === 'consumables') return consumableStatus(r);
  if (module === 'instruments' || module === 'technology') {
    const s = r.status || 'Unknown';
    return { label: s, tone: statusTone(s) };
  }
  if (module === 'procurement') {
    const s = r.purchase_status || 'Unknown';
    return { label: s, tone: statusTone(s) };
  }
  if (module === 'maintenance') {
    const s = r.record_type === 'Calibration' ? 'Calibration' : (r.status || r.record_type || 'Record');
    return { label: s, tone: statusTone(r.status || r.record_type) };
  }
  return { label: '', tone: 'gray' };
}

function readinessFor(expId) {
  const d = state.data || {};
  const instReq = (d.experiment_instruments || []).filter(r => String(r.experiment_id) === String(expId));
  const chemReq = (d.experiment_chemicals || []).filter(r => String(r.experiment_id) === String(expId));
  const consReq = (d.experiment_consumables || []).filter(r => String(r.experiment_id) === String(expId));
  const items = [];

  instReq.forEach(req => {
    const i = (d.instruments || []).find(x => String(x.id) === String(req.instrument_id));
    if (!i) return;
    const ok = i.status === 'Operational';
    items.push({ type: 'instrument', name: i.name, ok, detail: ok ? 'Available · Operational' : 'Unavailable · ' + (i.status || 'Unknown') });
  });
  chemReq.forEach(req => {
    const c = (d.chemicals || []).find(x => String(x.id) === String(req.chemical_id));
    if (!c) return;
    const have = Number(c.quantity) || 0;
    const needed = Number(req.quantity_required) || 0;
    const unit = req.unit || c.unit || '';
    const ok = have >= needed;
    items.push({
      type: 'chemical', name: c.name, ok,
      detail: `Required ${amount(needed, unit)} · Available ${amount(have, c.unit || unit)}` + (ok ? '' : ' — insufficient')
    });
  });
  consReq.forEach(req => {
    const c = (d.consumables || []).find(x => String(x.id) === String(req.consumable_id));
    if (!c) return;
    const have = Number(c.quantity) || 0;
    const needed = Number(req.quantity_required) || 0;
    const unit = req.unit || c.unit || '';
    const ok = have >= needed;
    items.push({
      type: 'consumable', name: c.name, ok,
      detail: `Required ${amount(needed, unit)} · Available ${amount(have, c.unit || unit)}` + (ok ? '' : ' — insufficient')
    });
  });

  const total = items.length;
  const avail = items.filter(i => i.ok).length;
  const pct = total === 0 ? 100 : Math.round((avail / total) * 100);
  const status = pct === 100 ? 'READY' : pct > 0 ? 'PARTIALLY READY' : 'NOT READY';
  const tone = pct === 100 ? 'green' : pct > 0 ? 'amber' : 'red';
  return { items, total, avail, pct, status, tone };
}

function computeStats() {
  const d = state.data || {};
  const today = todayYMD();
  const plus = n => {
    const dt = new Date();
    dt.setDate(dt.getDate() + n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  };
  const chemicals = d.chemicals || [];
  const consumables = d.consumables || [];
  const instruments = d.instruments || [];
  const experiments = d.experiments || [];

  const expired = chemicals.filter(c => dateOnly(c.expiry_date) && dateOnly(c.expiry_date) < today).length;
  const expSoon = chemicals.filter(c => {
    const e = dateOnly(c.expiry_date);
    if (!e || e < today) return false;
    const days = daysFromToday(e);
    return days !== null && days <= 60;
  }).length;
  const lowStock = chemicals.filter(c => (Number(c.minimum_stock) > 0 && Number(c.quantity) <= Number(c.minimum_stock)) && Number(c.quantity) > 0).length
    + consumables.filter(c => (Number(c.minimum_stock) > 0 && Number(c.quantity) <= Number(c.minimum_stock)) && Number(c.quantity) > 0).length;
  const calLimit = plus(30);
  const calDue = instruments.filter(i => i.calibration_required === 'Yes' && dateOnly(i.next_calibration_date) && dateOnly(i.next_calibration_date) <= calLimit).length;
  const underMaint = instruments.filter(i => i.status === 'Under Maintenance').length;
  const warLimit = plus(60);
  const warranty = instruments.filter(i => dateOnly(i.warranty_end) && dateOnly(i.warranty_end) <= warLimit).length;

  let ready = 0, partial = 0, notReady = 0;
  experiments.forEach(e => {
    const r = readinessFor(e.id);
    if (r.pct === 100) ready++;
    else if (r.pct > 0) partial++;
    else notReady++;
  });

  return {
    totalInstruments: instruments.length,
    totalChemicals: chemicals.length,
    totalConsumables: consumables.length,
    totalTechnology: (d.technology || []).length,
    totalExperiments: experiments.length,
    totalProcurement: (d.procurement || []).length,
    totalMaintenance: (d.maintenance || []).length,
    totalDocuments: (d.documents || []).length,
    expired, expSoon, lowStock, calDue, underMaint, warranty,
    ready, partial, notReady
  };
}

/* ---------------- API ---------------- */

async function apiPost(payload, timeoutMs = 25000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(state.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal
    });
    const text = await resp.text();
    try { return JSON.parse(text); }
    catch (e) { return { success: false, error: 'Unexpected response from server' }; }
  } catch (err) {
    return { success: false, error: err && err.name === 'AbortError' ? 'Request timed out' : ('Network error: ' + (err && err.message ? err.message : 'failed')) };
  } finally {
    clearTimeout(timer);
  }
}

async function syncNow(opts = {}) {
  if (!state.url) { return false; }
  if (state.syncing) return false;
  state.syncing = true;
  updateSyncStatus();
  try {
    const sep = state.url.indexOf('?') >= 0 ? '&' : '?';
    const pull = async (action) => {
      const resp = await fetch(state.url + sep + 'action=' + action + '&t=' + Date.now(), { cache: 'no-store', redirect: 'follow' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const text = await resp.text();
      let json;
      try { json = JSON.parse(text); } catch (e) { throw new Error('The URL did not return JSON. Check the Web App URL.'); }
      return json;
    };
    let json = await pull('mobilePull');
    let legacy = false;
    // Older deployed script without mobilePull: fall back to the standard pull action (read-only)
    if (json && typeof json.error === 'string' && /unknown action.*mobilepull/i.test(json.error)) {
      legacy = true;
      json = await pull('pull');
    }
    if (json && json.error) throw new Error(json.error);
    if (!json || typeof json !== 'object' || !Array.isArray(json.instruments)) throw new Error('Unexpected data from the sheet.');
    state.legacyMode = legacy;
    state.data = normalizeData(json);
    state.syncedAt = new Date().toISOString();
    state.bootError = null;
    saveCache();
    renderMain();
    if (opts.toast) toast('Data updated', 'success');
    return true;
  } catch (err) {
    console.warn('Sync failed:', err);
    state.bootError = err.message || 'Could not reach the sheet';
    if (!state.data) {
      renderMain();
    } else {
      toast('Could not refresh — showing saved data', 'error');
    }
    return false;
  } finally {
    state.syncing = false;
    updateSyncStatus();
  }
}

/* ---------------- Shell & navigation ---------------- */

function updateSyncStatus() {
  const s = el('sync-status');
  if (!s) return;
  if (state.syncing) s.textContent = 'Syncing…';
  else if (state.syncedAt) s.textContent = 'Updated ' + timeAgo(state.syncedAt);
  else if (state.data) s.textContent = 'Saved data';
  else s.textContent = 'Not synced yet';
  const rbtn = el('btn-refresh');
  if (rbtn) rbtn.classList.toggle('busy', state.syncing);
  const iconWrap = rbtn && rbtn.querySelector('.ic');
  if (iconWrap) iconWrap.classList.toggle('spin', state.syncing);
  const ab = el('btn-account');
  if (ab) ab.classList.toggle('editor', isEditor());
}

function showSetup() {
  el('setup-screen').classList.remove('hidden');
  el('app').classList.add('hidden');
  const input = el('setup-url');
  if (input) input.value = state.url || '';
  const offline = el('setup-offline-btn');
  if (offline) offline.classList.toggle('hidden', !state.data);
  el('setup-error').classList.add('hidden');
  updateSyncStatus();
}

function hideSetup() {
  el('setup-screen').classList.add('hidden');
  el('app').classList.remove('hidden');
}

function renderMain() {
  updateSyncStatus();
  const main = el('main');
  // bottom nav active
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === state.tab));

  if (!state.data) {
    if (state.bootError) {
      main.innerHTML = `
        <div class="empty" style="padding-top:70px;">
          <div class="empty-ic">${icon('alert', 24)}</div>
          <h3>Could not load data</h3>
          <p>${esc(state.bootError)}</p>
          <div class="btn-row" style="margin-top:16px;">
            <button class="btn btn-outline" onclick="M.openSyncSetup()">Change URL</button>
            <button class="btn btn-primary" onclick="M.refresh(true)">${icon('refresh', 16)} Retry</button>
          </div>
        </div>`;
    } else {
      main.innerHTML = `<div class="loading">${icon('refresh', 28, 'spin')}<div>Loading data from your Google Sheet…</div></div>`;
    }
    return;
  }

  switch (state.tab) {
    case 'home': viewHome(); break;
    case 'assets': viewAssets(); break;
    case 'experiments': viewExperiments(); break;
    case 'search': viewSearch(); break;
    case 'more': viewMore(); break;
    default: viewHome();
  }
}

/* ============================================================
   VIEW: Home
   ============================================================ */
function viewHome() {
  const main = el('main');
  const s = computeStats();
  const d = state.data;
  const totalExp = s.totalExperiments || 0;
  const pctOf = n => totalExp ? Math.round((n / totalExp) * 100) : 0;
  const readyPct = pctOf(s.ready), partialPct = pctOf(s.partial), notReadyPct = pctOf(s.notReady);

  const statCards = [
    { value: s.totalInstruments, label: 'Instruments', icon: 'microscope', tone: 'blue', go: `M.openAssets('instruments')` },
    { value: s.totalChemicals, label: 'Chemicals', icon: 'flask', tone: 'teal', go: `M.openAssets('chemicals')` },
    { value: s.totalConsumables, label: 'Consumables', icon: 'package', tone: 'amber', go: `M.openAssets('consumables')` },
    { value: s.totalTechnology, label: 'Technology', icon: 'monitor', tone: 'violet', go: `M.openAssets('technology')` }
  ];

  const attention = [
    { label: 'Expired Chemicals', value: s.expired, icon: 'alert', tone: 'red' },
    { label: 'Chemicals Expiring Soon', value: s.expSoon, icon: 'clock', tone: 'amber' },
    { label: 'Low Stock Items', value: s.lowStock, icon: 'package', tone: 'amber' },
    { label: 'Due for Calibration', value: s.calDue, icon: 'activity', tone: 'amber' },
    { label: 'Under Maintenance', value: s.underMaint, icon: 'wrench', tone: 'blue' },
    { label: 'Warranty Expiring Soon', value: s.warranty, icon: 'shield', tone: 'amber' }
  ];

  const hasAny = d.instruments.length || d.chemicals.length || d.consumables.length || d.technology.length || d.experiments.length;
  if (!hasAny) {
    main.innerHTML = `
      <div class="page-head"><h1>Dashboard</h1><p>Department of Zoology (PG-SF)</p></div>
      <div class="empty" style="padding-top:40px;">
        <div class="empty-ic">${icon('database', 24)}</div>
        <h3>Welcome to Department Resource Management</h3>
        <p>The Google Sheet connected to this app has no records yet. Add records from the desktop app or pull the page to refresh.</p>
        <div class="btn-row" style="margin-top:16px;">
          <button class="btn btn-outline" onclick="M.go('more');M.setMoreView('settings')">Sync settings</button>
          <button class="btn btn-primary" onclick="M.refresh(true)">${icon('refresh', 16)} Refresh</button>
        </div>
      </div>`;
    return;
  }

  // recently added across modules
  const recent = [];
  [['instruments', 'instruments'], ['chemicals', 'chemicals'], ['technology', 'technology'], ['experiments', 'experiments']].forEach(([mod]) => {
    list(mod).forEach(r => {
      const t = new Date(r.created_date).getTime();
      if (!isNaN(t)) recent.push({ module: mod, id: r.id, name: r.name || '-', created: t });
    });
  });
  recent.sort((a, b) => b.created - a.created);
  const recentTop = recent.slice(0, 5);

  main.innerHTML = `
    <div class="page-head"><h1>Dashboard</h1><p>Overview of department resources and inventory</p></div>

    <div class="stat-grid">
      ${statCards.map(c => `
        <button class="stat-card tone-${c.tone}" onclick="${c.go}">
          <span class="stat-icon">${icon(c.icon, 20)}</span>
          <span>
            <span class="stat-value">${c.value}</span>
            <span class="stat-label" style="display:block;">${c.label}</span>
          </span>
        </button>`).join('')}
      <button class="stat-card tone-green wide" onclick="M.go('experiments')">
        <span class="stat-icon">${icon('clipboard', 20)}</span>
        <span style="flex:1;">
          <span class="stat-value">${s.totalExperiments}</span>
          <span class="stat-label" style="display:block;">Experiments</span>
        </span>
        <span class="badge green">${s.ready} ready</span>
        <span class="chev">${icon('right', 17)}</span>
      </button>
    </div>

    <section class="card">
      <div class="section-title">${icon('alert', 14)} Attention Required</div>
      ${attention.map(a => `
        <div class="res-row">
          <span class="res-icon tone-${a.tone}">${icon(a.icon, 14)}</span>
          <span class="res-label">${a.label}</span>
          <span class="badge ${a.tone}">${a.value}</span>
        </div>`).join('')}
    </section>

    <section class="card">
      <div class="section-title">${icon('activity', 14)} Experiment Readiness</div>
      <div class="stacked">
        <span class="green" style="width:${readyPct}%"></span>
        <span class="amber" style="width:${partialPct}%"></span>
        <span class="red" style="width:${notReadyPct}%"></span>
      </div>
      <div class="legend-row"><span class="legend-dot green"></span><span class="legend-label">Fully Ready</span><span class="legend-count">${s.ready}</span><span class="legend-pct">${readyPct}%</span></div>
      <div class="legend-row"><span class="legend-dot amber"></span><span class="legend-label">Partially Ready</span><span class="legend-count">${s.partial}</span><span class="legend-pct">${partialPct}%</span></div>
      <div class="legend-row"><span class="legend-dot red"></span><span class="legend-label">Not Ready</span><span class="legend-count">${s.notReady}</span><span class="legend-pct">${notReadyPct}%</span></div>
    </section>

    ${recentTop.length ? `
    <section class="card">
      <div class="section-title">${icon('clock', 14)} Recently Added</div>
      ${recentTop.map(r => {
        const m = MODULES[r.module];
        return `<button class="res-row" style="width:100%;text-align:left;" onclick="M.openDetail('${r.module}', ${r.id})">
          <span class="res-icon tone-${m.tone}">${icon(m.icon, 14)}</span>
          <span class="res-label">${esc(r.name)}<small>${m.one} · ${timeAgo(new Date(r.created).toISOString())}</small></span>
          <span class="chev">${icon('right', 16)}</span>
        </button>`;
      }).join('')}
    </section>` : ''}
  `;
}

/* ============================================================
   VIEW: Assets
   ============================================================ */
const ASSET_TYPES = ['instruments', 'chemicals', 'consumables', 'technology'];

function assetFilters(type) {
  if (type === 'chemicals' || type === 'consumables') return ['All', 'Available', 'Low Stock', 'Expiring Soon', 'Expired', 'Exhausted'];
  return ['All', 'Operational', 'Under Maintenance', 'Non-functional', 'Retired', 'Missing', 'Out of Service'];
}

function assetSearchFields(type, r) {
  if (type === 'instruments') return [r.name, r.instrument_id, r.serial_number, r.manufacturer, r.model, r.laboratory, r.responsible_staff, r.type];
  if (type === 'chemicals') return [r.name, r.chemical_id, r.cas_number, r.formula, r.manufacturer, r.catalogue_number, r.batch_number, r.storage_location, r.vendor, r.responsible_staff];
  if (type === 'consumables') return [r.name, r.item_id, r.category, r.manufacturer, r.storage_location, r.vendor];
  return [r.name, r.asset_id, r.asset_type, r.serial_number, r.location, r.assigned_to, r.manufacturer, r.model];
}

function assetSubtitle(type, r) {
  if (type === 'instruments') return [r.type, [r.manufacturer, r.model].filter(Boolean).join(' '), r.laboratory].filter(Boolean).join(' · ');
  if (type === 'chemicals') {
    const q = amount(r.quantity, r.unit);
    return [q, r.storage_location, r.cas_number ? 'CAS ' + r.cas_number : ''].filter(Boolean).join(' · ');
  }
  if (type === 'consumables') return [amount(r.quantity, r.unit), r.category, r.storage_location].filter(Boolean).join(' · ');
  return [r.asset_type, r.location, r.assigned_to].filter(Boolean).join(' · ');
}

function viewAssets() {
  const main = el('main');
  const type = state.assetType;
  const m = MODULES[type];
  const filters = assetFilters(type);
  if (!filters.includes(state.assetFilter)) state.assetFilter = 'All';

  main.innerHTML = `
    <div class="page-head"><h1>Assets</h1><p>Instruments, chemicals, consumables &amp; technology</p></div>
    <div class="segmented" role="tablist">
      ${ASSET_TYPES.map(t => `<button class="seg-btn ${t === type ? 'active' : ''}" onclick="M.setAssetType('${t}')">${MODULES[t].label}</button>`).join('')}
    </div>
    <div class="searchwrap">
      <span class="search-ic">${icon('search', 17)}</span>
      <input class="search-input" id="asset-search" type="search" placeholder="Search ${m.label.toLowerCase()}…" value="${esc(state.assetSearch)}" oninput="M.onAssetSearch(this.value)">
      <button class="search-clear ${state.assetSearch ? '' : 'hidden'}" id="asset-clear" onclick="M.clearAssetSearch()" aria-label="Clear">${icon('x', 16)}</button>
    </div>
    <div class="chips">
      ${filters.map(f => `<button class="chip ${state.assetFilter === f ? 'active' : ''}" onclick="M.setAssetFilter('${f.replace(/'/g, "\\'")}')">${f}</button>`).join('')}
    </div>
    <div class="list-count" id="asset-count"></div>
    <div class="list" id="asset-list"></div>
    ${isEditor() ? `<button class="fab" onclick="M.openEdit('${type}')" aria-label="Add ${m.one}">${icon('plus', 24)}</button>` : ''}
  `;
  updateAssetList();
}

function updateAssetList() {
  const type = state.assetType;
  const wrap = el('asset-list');
  const countEl = el('asset-count');
  if (!wrap) return;
  const q = state.assetSearch.trim().toLowerCase();
  let rows = list(type).slice();
  if (q) {
    rows = rows.filter(r => assetSearchFields(type, r).some(v => v && String(v).toLowerCase().includes(q)));
  }
  if (state.assetFilter && state.assetFilter !== 'All') {
    rows = rows.filter(r => recordStatus(type, r).label === state.assetFilter);
  }
  rows.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base' }));
  const total = list(type).length;
  const m = MODULES[type];
  const unitWord = (n) => n === 1 ? m.one.toLowerCase() : m.label.toLowerCase();
  if (countEl) countEl.textContent = rows.length === total ? `${total} ${unitWord(total)}` : `${rows.length} of ${total} ${m.label.toLowerCase()}`;

  if (rows.length === 0) {
    wrap.innerHTML = total === 0
      ? `<div class="empty"><div class="empty-ic">${icon(m.icon, 24)}</div><h3>No ${m.label.toLowerCase()} yet</h3><p>${isEditor() ? 'Tap the + button to add the first record.' : 'Records added on the desktop app appear here after a refresh.'}</p></div>`
      : `<div class="empty"><div class="empty-ic">${icon('search', 24)}</div><h3>No matches</h3><p>Try a different search or filter.</p></div>`;
    return;
  }

  wrap.innerHTML = rows.map(r => {
    const st = recordStatus(type, r);
    return `<button class="list-card" onclick="M.openDetail('${type}', ${Number(r.id)})">
      <span class="list-icon tone-${m.tone}">${icon(m.icon, 18)}</span>
      <span class="list-body">
        <span class="list-title">${esc(r.name || '-')}</span>
        <span class="list-sub">${esc(assetSubtitle(type, r) || '-')}</span>
      </span>
      <span class="list-right">
        ${st.label ? `<span class="badge ${st.tone}">${esc(st.label)}</span>` : ''}
        <span class="chev">${icon('right', 17)}</span>
      </span>
    </button>`;
  }).join('');
}

/* ============================================================
   VIEW: Experiments
   ============================================================ */
function viewExperiments() {
  const main = el('main');
  const exps = list('experiments').slice().sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  main.innerHTML = `
    <div class="page-head head-row">
      <div><h1>Experiments</h1><p>${exps.length} experiment${exps.length === 1 ? '' : 's'} · readiness from current stock</p></div>
    </div>
    ${state.legacyMode ? `<div class="note" style="margin-top:0;margin-bottom:12px;">${icon('alert', 14)} The deployed Apps Script is an older version, so experiment requirement data is not available yet. Paste the updated <b>Code.gs</b> into Apps Script and redeploy it as a new version to see accurate readiness and enable editing.</div>` : ''}
    ${exps.length === 0 ? `<div class="empty"><div class="empty-ic">${icon('clipboard', 24)}</div><h3>No experiments</h3><p>Experiments created on the desktop app appear here.</p></div>` : `
    <div class="list">
      ${exps.map(e => {
        const r = readinessFor(e.id);
        return `<button class="list-card" style="align-items:flex-start;" onclick="M.openDetail('experiments', ${Number(e.id)})">
          <span class="list-icon tone-green">${icon('clipboard', 18)}</span>
          <span class="list-body">
            <span class="list-title">${esc(e.name || '-')}</span>
            <span class="list-sub">${esc([e.experiment_id, e.subject, e.semester].filter(Boolean).join(' · ') || '-')}</span>
            <span class="readiness-bar"><span class="${r.tone}" style="width:${r.pct}%"></span></span>
          </span>
          <span class="list-right"><span class="badge ${r.tone}">${r.pct}%</span></span>
        </button>`;
      }).join('')}
    </div>`}
    ${isEditor() && exps.length >= 0 ? `<button class="fab" onclick="M.openEdit('experiments')" aria-label="Add Experiment">${icon('plus', 24)}</button>` : ''}
  `;
}

/* ============================================================
   VIEW: Search
   ============================================================ */
function runSearch(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) return [];
  const out = [];
  const hit = (...vals) => vals.some(v => v !== null && v !== undefined && String(v).toLowerCase().includes(q));
  const add = (module, r, title, sub) => out.push({ module, id: r.id, title: title || r.name || '-', sub: sub || '' });

  list('instruments').forEach(r => { if (hit(r.name, r.instrument_id, r.serial_number, r.manufacturer, r.model, r.laboratory, r.responsible_staff, r.vendor)) add('instruments', r, r.name, [r.manufacturer, r.model].filter(Boolean).join(' · ') || r.laboratory); });
  list('chemicals').forEach(r => { if (hit(r.name, r.chemical_id, r.cas_number, r.formula, r.manufacturer, r.batch_number, r.storage_location, r.vendor)) add('chemicals', r, r.name, [r.cas_number ? 'CAS ' + r.cas_number : '', r.formula].filter(Boolean).join(' · ')); });
  list('consumables').forEach(r => { if (hit(r.name, r.item_id, r.category, r.manufacturer, r.vendor, r.storage_location)) add('consumables', r, r.name, [r.category, r.storage_location].filter(Boolean).join(' · ')); });
  list('technology').forEach(r => { if (hit(r.name, r.asset_id, r.asset_type, r.serial_number, r.assigned_to, r.location, r.manufacturer, r.model)) add('technology', r, r.name, [r.asset_type, r.location, r.assigned_to].filter(Boolean).join(' · ')); });
  list('experiments').forEach(r => { if (hit(r.name, r.experiment_id, r.subject, r.programme, r.semester, r.unit, r.description)) add('experiments', r, r.name, [r.subject, r.semester].filter(Boolean).join(' · ')); });
  list('procurement').forEach(r => { if (hit(r.item_name, r.purchase_id, r.vendor, r.invoice_number, r.purchase_order_number)) add('procurement', r, r.item_name || r.purchase_id, [r.vendor, r.purchase_date ? fmtDate(r.purchase_date) : ''].filter(Boolean).join(' · ')); });
  list('maintenance').forEach(r => { if (hit(r.service_provider, r.description, r.technician, r.maintenance_type, r.certificate_number)) add('maintenance', r, r.description || r.service_provider || 'Maintenance record', [r.service_provider, r.maintenance_date ? fmtDate(r.maintenance_date) : ''].filter(Boolean).join(' · ')); });
  list('documents').forEach(r => { if (hit(r.name, r.category, r.original_name, r.remarks)) add('documents', r, r.name || r.original_name, r.category || ''); });

  return out;
}

function viewSearch() {
  const main = el('main');
  main.innerHTML = `
    <div class="page-head"><h1>Search</h1><p>Search across all modules</p></div>
    <div class="searchwrap">
      <span class="search-ic">${icon('search', 17)}</span>
      <input class="search-input" id="global-search" type="search" placeholder="Name, CAS, serial, vendor, location…" value="${esc(state.search)}" oninput="M.onSearch(this.value)">
      <button class="search-clear ${state.search ? '' : 'hidden'}" id="search-clear" onclick="M.clearSearch()" aria-label="Clear">${icon('x', 16)}</button>
    </div>
    <div id="search-results"></div>
  `;
  updateSearchResults();
}

function updateSearchResults() {
  const wrap = el('search-results');
  if (!wrap) return;
  const q = state.search.trim();
  if (q.length < 2) {
    wrap.innerHTML = `
      <div class="empty" style="padding-top:34px;">
        <div class="empty-ic">${icon('search', 24)}</div>
        <h3>Search the department</h3>
        <p>Find instruments, chemicals, consumables, technology, experiments, purchases, maintenance records and documents.</p>
      </div>`;
    return;
  }
  const res = runSearch(q);
  if (res.length === 0) {
    wrap.innerHTML = `<div class="empty"><div class="empty-ic">${icon('search', 24)}</div><h3>No results for “${esc(q)}”</h3><p>Check the spelling or try a CAS number, serial number or vendor name.</p></div>`;
    return;
  }
  const grouped = {};
  res.forEach(r => { (grouped[r.module] = grouped[r.module] || []).push(r); });
  wrap.innerHTML = `<div class="list-count">${res.length} result${res.length === 1 ? '' : 's'}</div>` + Object.keys(grouped).map(mod => {
    const m = MODULES[mod];
    return `
      <div class="section-title" style="margin-top:12px;">${m.label} <span class="badge">${grouped[mod].length}</span></div>
      <div class="list" style="margin-bottom:10px;">
        ${grouped[mod].slice(0, 25).map(r => `
          <button class="list-card" onclick="M.openFromSearch('${r.module}', ${Number(r.id)})">
            <span class="list-icon tone-${m.tone}">${icon(m.icon, 18)}</span>
            <span class="list-body"><span class="list-title">${esc(r.title)}</span><span class="list-sub">${esc(r.sub || m.one)}</span></span>
            <span class="list-right"><span class="chev">${icon('right', 17)}</span></span>
          </button>`).join('')}
      </div>`;
  }).join('');
}

/* ============================================================
   VIEW: More (profile, records, settings)
   ============================================================ */
function viewMore() {
  const main = el('main');
  if (state.moreView === 'procurement' || state.moreView === 'maintenance' || state.moreView === 'documents') {
    return viewRecordModule(state.moreView);
  }
  if (state.moreView === 'settings') {
    return viewSettings();
  }

  const s = computeStats();
  const profile = state.auth
    ? `<div class="card profile-card">
         <div class="profile-avatar">${esc((state.auth.display_name || 'J')[0].toUpperCase())}</div>
         <div class="profile-info">
           <div class="profile-name">${esc(state.auth.display_name || state.auth.username)}</div>
           <div class="profile-role">Editor access · can add, edit &amp; delete</div>
         </div>
         <button class="btn btn-outline btn-sm" onclick="M.signOut()">${icon('logout', 15)} Sign out</button>
       </div>`
    : `<div class="card profile-card">
         <div class="profile-avatar readonly">${icon('lock', 20)}</div>
         <div class="profile-info">
           <div class="profile-name">Read-only mode</div>
           <div class="profile-role">Sign in with the JM account to edit records</div>
         </div>
         <button class="btn btn-primary btn-sm" onclick="M.openLogin()">Sign in</button>
       </div>`;

  main.innerHTML = `
    <div class="page-head"><h1>More</h1><p>Records, editor access &amp; app settings</p></div>
    ${profile}

    <div class="section-title" style="margin: 14px 2px 8px;">Records</div>
    <div class="menu">
      <button class="menu-row" onclick="M.setMoreView('procurement')">
        <span class="res-icon tone-blue">${icon('cart', 16)}</span>
        <span class="menu-label">Procurement<small>Purchase records</small></span>
        <span class="badge">${s.totalProcurement}</span>
        <span class="chev">${icon('right', 17)}</span>
      </button>
      <button class="menu-row" onclick="M.setMoreView('maintenance')">
        <span class="res-icon tone-amber">${icon('wrench', 16)}</span>
        <span class="menu-label">Maintenance &amp; Calibration<small>Service and calibration records</small></span>
        <span class="badge">${s.totalMaintenance}</span>
        <span class="chev">${icon('right', 17)}</span>
      </button>
      <button class="menu-row" onclick="M.setMoreView('documents')">
        <span class="res-icon tone-gray">${icon('file', 16)}</span>
        <span class="menu-label">Documents<small>Metadata of uploaded documents</small></span>
        <span class="badge">${s.totalDocuments}</span>
        <span class="chev">${icon('right', 17)}</span>
      </button>
    </div>

    <div class="section-title" style="margin: 14px 2px 8px;">App</div>
    <div class="menu">
      <button class="menu-row" onclick="M.setMoreView('settings')">
        <span class="res-icon tone-gray">${icon('sliders', 16)}</span>
        <span class="menu-label">Sync &amp; Settings<small>Sheet URL, refresh, cache, about</small></span>
        <span class="chev">${icon('right', 17)}</span>
      </button>
    </div>

    <div class="note" style="margin-top:14px;">
      Department of Zoology (PG-SF) · PSG College of Arts &amp; Science<br>
      Department Resource Manager — Mobile v${APP_VERSION}
    </div>
  `;
}

function viewRecordModule(module) {
  const main = el('main');
  const m = MODULES[module];
  let rows = list(module).slice();
  if (module === 'procurement') rows.sort((a, b) => String(b.purchase_date || '').localeCompare(String(a.purchase_date || '')));
  if (module === 'maintenance') rows.sort((a, b) => String(b.maintenance_date || b.calibration_date || '').localeCompare(String(a.maintenance_date || a.calibration_date || '')));
  if (module === 'documents') rows.sort((a, b) => String(b.upload_date || '').localeCompare(String(a.upload_date || '')));

  let cards = '';
  if (rows.length === 0) {
    cards = `<div class="empty"><div class="empty-ic">${icon(m.icon, 24)}</div><h3>No ${m.label.toLowerCase()}</h3><p>${module === 'documents' ? 'Documents uploaded in the desktop app are listed here (metadata only).' : 'Records added in the desktop app appear here after a refresh.'}</p></div>`;
  } else if (module === 'procurement') {
    cards = `<div class="list">${rows.map(r => {
      const st = recordStatus('procurement', r);
      return `<button class="list-card" onclick="M.openDetail('procurement', ${Number(r.id)})">
        <span class="list-icon tone-blue">${icon('cart', 18)}</span>
        <span class="list-body">
          <span class="list-title">${esc(r.item_name || r.purchase_id || 'Purchase record')}</span>
          <span class="list-sub">${esc([r.vendor, r.purchase_date ? fmtDate(r.purchase_date) : '', r.total_price !== '' ? money(r.total_price) : ''].filter(Boolean).join(' · ') || '-')}</span>
        </span>
        <span class="list-right"><span class="badge ${st.tone}">${esc(st.label)}</span><span class="chev">${icon('right', 17)}</span></span>
      </button>`;
    }).join('')}</div>`;
  } else if (module === 'maintenance') {
    cards = `<div class="list">${rows.map(r => {
      const title = r.description || r.service_provider || 'Maintenance record';
      const date = r.record_type === 'Calibration' ? (r.calibration_date || r.maintenance_date) : (r.maintenance_date || r.calibration_date);
      const st = recordStatus('maintenance', r);
      return `<button class="list-card" onclick="M.openDetail('maintenance', ${Number(r.id)})">
        <span class="list-icon tone-amber">${icon(r.record_type === 'Calibration' ? 'activity' : 'wrench', 18)}</span>
        <span class="list-body">
          <span class="list-title">${esc(title)}</span>
          <span class="list-sub">${esc([r.record_type || 'Maintenance', date ? fmtDate(date) : '', r.service_provider].filter(Boolean).join(' · ') || '-')}</span>
        </span>
        <span class="list-right"><span class="badge ${st.tone}">${esc(st.label)}</span><span class="chev">${icon('right', 17)}</span></span>
      </button>`;
    }).join('')}</div>`;
  } else {
    cards = `<div class="list">${rows.map(r => `
      <button class="list-card" onclick="M.openDetail('documents', ${Number(r.id)})">
        <span class="list-icon tone-gray">${icon('file', 18)}</span>
        <span class="list-body">
          <span class="list-title">${esc(r.name || r.original_name || 'Document')}</span>
          <span class="list-sub">${esc([r.category, r.linked_type ? r.linked_type + ' #' + r.linked_id : 'Unlinked', r.upload_date ? fmtDate(r.upload_date) : ''].filter(Boolean).join(' · '))}</span>
        </span>
        <span class="list-right"><span class="chev">${icon('right', 17)}</span></span>
      </button>`).join('')}</div>
      <div class="note">Documents are stored on the department computer. The mobile app shows their details only.</div>`;
  }

  main.innerHTML = `
    <button class="back-link" onclick="M.setMoreView(null)">${icon('left', 16)} More</button>
    <div class="page-head"><h1>${m.label}</h1><p>${rows.length} record${rows.length === 1 ? '' : 's'}</p></div>
    ${cards}
    ${isEditor() && module !== 'documents' ? `<button class="fab" onclick="M.openEdit('${module}')" aria-label="Add ${m.one}">${icon('plus', 24)}</button>` : ''}
  `;
}

function viewSettings() {
  const main = el('main');
  main.innerHTML = `
    <button class="back-link" onclick="M.setMoreView(null)">${icon('left', 16)} More</button>
    <div class="page-head"><h1>Sync &amp; Settings</h1><p>Data source and app preferences</p></div>

    <div class="card">
      <div class="section-title">${icon('database', 14)} Google Sheets connection</div>
      <div class="field">
        <label for="settings-url">Apps Script Web App URL</label>
        <input id="settings-url" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(state.url)}">
      </div>
      <button class="btn btn-primary btn-block" onclick="M.saveUrlFromSettings()">${icon('check', 16)} Save &amp; Sync</button>
      <div class="note" style="margin-top:12px;">
        Last synced: ${state.syncedAt ? esc(new Date(state.syncedAt).toLocaleString()) : 'never'}<br>
        The URL is stored only on this device — it is never committed to the repository.
      </div>
      ${state.legacyMode ? `<div class="note" style="border-color:var(--amber);color:var(--amber);">${icon('alert', 14)} Connected to an older deployment of the script. Paste the updated Code.gs in Apps Script and redeploy a new version to enable editing and experiment requirements.</div>` : ''}
    </div>

    <div class="card">
      <div class="section-title">${icon('refresh', 14)} Data</div>
      <div class="btn-row" style="margin-top:0;">
        <button class="btn btn-outline" onclick="M.refresh(true)">${icon('refresh', 16)} Refresh now</button>
        <button class="btn btn-danger-soft" onclick="M.clearCache()">${icon('trash', 16)} Clear saved data</button>
      </div>
    </div>

    <div class="card">
      <div class="section-title">${icon('lock', 14)} Editor access</div>
      ${state.auth
        ? `<div class="kv" style="padding-top:0;"><span class="kv-label">Signed in as</span><span class="kv-value">${esc(state.auth.username)} (editor)</span></div>
           <button class="btn btn-outline btn-block" style="margin-top:10px;" onclick="M.signOut()">${icon('logout', 16)} Sign out</button>`
        : `<p class="note" style="margin-top:0;">Editing is restricted to the JM account. Sign in on this device to add, edit or delete records.</p>
           <button class="btn btn-primary btn-block" style="margin-top:10px;" onclick="M.openLogin()">${icon('lock', 16)} Sign in as JM</button>`}
    </div>

    <div class="card">
      <div class="section-title">${icon('info', 14)} About</div>
      <div class="about-list">
        <div class="about-item">
          <div class="about-ver">Department Resource Manager — Mobile v${APP_VERSION}</div>
          <div class="about-desc">Department of Zoology (PG-SF), PSG College of Arts &amp; Science. Data is read from the department's Google Sheet through an Apps Script Web App. Documents show metadata only; files stay on the department computer.</div>
        </div>
        <div class="about-item">
          <div class="about-ver">Editing</div>
          <div class="about-desc">Sign in with the JM account to add, edit or delete single records. Changes are saved directly to the Google Sheet; use “Pull” on the desktop app to fetch them.</div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   DETAIL SHEETS
   ============================================================ */
function openSheet(title, html) {
  el('sheet-title').textContent = title;
  el('sheet-body').innerHTML = html;
  el('sheet-body').scrollTop = 0;
  el('sheet-overlay').classList.remove('hidden');
}
function closeSheet() {
  el('sheet-overlay').classList.add('hidden');
  el('sheet-body').innerHTML = '';
}

function kv(label, value) {
  if (value === '' || value === null || value === undefined || value === '—') return '';
  return `<div class="kv"><span class="kv-label">${esc(label)}</span><span class="kv-value">${value}</span></div>`;
}
function kvText(label, value) {
  if (value === '' || value === null || value === undefined) return '';
  return kv(label, esc(String(value)));
}
function kvMoney(label, value) {
  if (value === '' || value === null || value === undefined) return '';
  return kv(label, esc(money(value)));
}
function kvDate(label, value) {
  if (!value) return '';
  return kv(label, esc(fmtDate(value)));
}

function editorActions(module, id) {
  if (!isEditor()) return '';
  if (module === 'documents') return '';
  return `<div class="btn-row">
    <button class="btn btn-primary" onclick="M.openEdit('${module}', ${Number(id)})">${icon('edit', 16)} Edit</button>
    <button class="btn btn-danger-soft" onclick="M.deleteRecord('${module}', ${Number(id)})">${icon('trash', 16)} Delete</button>
  </div>`;
}

function openDetail(module, id) {
  const r = findRecord(module, id);
  if (!r) { toast('Record not found', 'error'); return; }

  if (module === 'instruments') return openInstrumentDetail(r);
  if (module === 'chemicals') return openChemicalDetail(r);
  if (module === 'consumables') return openConsumableDetail(r);
  if (module === 'technology') return openTechDetail(r);
  if (module === 'experiments') return openExperimentDetail(r);
  if (module === 'procurement') return openProcurementDetail(r);
  if (module === 'maintenance') return openMaintenanceDetail(r);
  if (module === 'documents') return openDocumentDetail(r);
}

function relatedExperiments(module, id) {
  const d = state.data;
  const relKey = module === 'instruments' ? 'experiment_instruments' : module === 'chemicals' ? 'experiment_chemicals' : 'experiment_consumables';
  const idKey = module === 'instruments' ? 'instrument_id' : module === 'chemicals' ? 'chemical_id' : 'consumable_id';
  const rels = (d[relKey] || []).filter(x => String(x[idKey]) === String(id));
  const expIds = [...new Set(rels.map(x => String(x.experiment_id)))];
  return expIds.map(eid => (d.experiments || []).find(e => String(e.id) === eid)).filter(Boolean);
}

function relatedExperimentsHtml(module, id) {
  const exps = relatedExperiments(module, id);
  if (exps.length === 0) return `<div class="card"><div class="section-title">${icon('clipboard', 14)} Used in Experiments</div><div class="res-meta">Not linked to any experiment.</div></div>`;
  return `<div class="card">
    <div class="section-title">${icon('clipboard', 14)} Used in Experiments (${exps.length})</div>
    ${exps.map(e => {
      const rd = readinessFor(e.id);
      return `<button class="res-row" style="width:100%;text-align:left;" onclick="M.openDetail('experiments', ${Number(e.id)})">
        <span class="legend-dot ${rd.tone}"></span>
        <span class="res-label">${esc(e.name)}</span>
        <span class="badge ${rd.tone}">${rd.pct}%</span>
        <span class="chev">${icon('right', 15)}</span>
      </button>`;
    }).join('')}
  </div>`;
}

function openInstrumentDetail(r) {
  const st = recordStatus('instruments', r);
  let rows = '';
  rows += kvText('Instrument ID', r.instrument_id);
  rows += kvText('Type', r.type);
  rows += kvText('Manufacturer', r.manufacturer);
  rows += kvText('Model', r.model);
  rows += kvText('Serial Number', r.serial_number);
  rows += kvText('Catalogue Number', r.catalogue_number);
  rows += kvText('Laboratory / Room', r.laboratory);
  rows += kvText('Responsible Staff', r.responsible_staff);
  rows += kvDate('Purchase Date', r.purchase_date);
  rows += kvMoney('Purchase Price', r.purchase_price);
  rows += kvText('Vendor', r.vendor);
  rows += kvText('PO Number', r.purchase_order_number);
  rows += kvDate('Warranty Start', r.warranty_start);
  rows += kvDate('Warranty End', r.warranty_end);
  rows += kvDate('AMC/CMC Start', r.amc_start);
  rows += kvDate('AMC/CMC End', r.amc_end);
  rows += kvText('Calibration Required', r.calibration_required);
  rows += kvDate('Last Calibration', r.last_calibration_date);
  rows += kvDate('Next Calibration', r.next_calibration_date);
  rows += kvText('Condition', r.condition_rating);

  openSheet(r.name || 'Instrument', `
    <div class="detail-badges">
      <span class="badge ${st.tone}">${esc(st.label)}</span>
      ${r.type ? `<span class="badge">${esc(r.type)}</span>` : ''}
      ${r.laboratory ? `<span class="badge">${esc(r.laboratory)}</span>` : ''}
    </div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${relatedExperimentsHtml('instruments', r.id)}
    ${editorActions('instruments', r.id)}
  `);
}

function openChemicalDetail(r) {
  const st = chemicalStatus(r);
  let rows = '';
  rows += kvText('Chemical ID', r.chemical_id);
  rows += kvText('CAS Number', r.cas_number);
  rows += kvText('Formula', r.formula);
  rows += kvText('Molecular Weight', r.molecular_weight);
  rows += kvText('Grade', r.grade);
  rows += kvText('Manufacturer', r.manufacturer);
  rows += kvText('Catalogue Number', r.catalogue_number);
  rows += kvText('Batch Number', r.batch_number);
  rows += kvText('Quantity', amount(r.quantity, r.unit));
  if (Number(r.minimum_stock) > 0) rows += kvText('Minimum Stock', amount(r.minimum_stock, r.unit));
  rows += kvText('Storage Location', r.storage_location);
  rows += kvDate('Purchase Date', r.purchase_date);
  rows += kvDate('Expiry Date', r.expiry_date);
  rows += kvText('Vendor', r.vendor);
  rows += kvMoney('Purchase Price', r.purchase_price);
  rows += kvText('Responsible Staff', r.responsible_staff);
  rows += kvText('Hazard Classification', r.hazard_classification);

  openSheet(r.name || 'Chemical', `
    <div class="detail-badges">
      <span class="badge ${st.tone}">${esc(st.label)}</span>
      ${r.cas_number ? `<span class="badge">CAS ${esc(r.cas_number)}</span>` : ''}
    </div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${relatedExperimentsHtml('chemicals', r.id)}
    ${editorActions('chemicals', r.id)}
  `);
}

function openConsumableDetail(r) {
  const st = consumableStatus(r);
  let rows = '';
  rows += kvText('Item ID', r.item_id);
  rows += kvText('Category', r.category);
  rows += kvText('Manufacturer', r.manufacturer);
  rows += kvText('Quantity', amount(r.quantity, r.unit));
  rows += kvText('Minimum Stock', amount(r.minimum_stock, r.unit));
  rows += kvText('Storage Location', r.storage_location);
  rows += kvDate('Purchase Date', r.purchase_date);
  rows += kvDate('Expiry Date', r.expiry_date);
  rows += kvText('Vendor', r.vendor);
  rows += kvMoney('Purchase Price', r.purchase_price);
  rows += kvText('Batch Number', r.batch_number);

  openSheet(r.name || 'Consumable', `
    <div class="detail-badges">
      <span class="badge ${st.tone}">${esc(st.label)}</span>
      ${r.category ? `<span class="badge">${esc(r.category)}</span>` : ''}
    </div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${relatedExperimentsHtml('consumables', r.id)}
    ${editorActions('consumables', r.id)}
  `);
}

function openTechDetail(r) {
  const st = recordStatus('technology', r);
  let rows = '';
  rows += kvText('Asset ID', r.asset_id);
  rows += kvText('Asset Type', r.asset_type);
  rows += kvText('Manufacturer', r.manufacturer);
  rows += kvText('Model', r.model);
  rows += kvText('Serial Number', r.serial_number);
  rows += kvText('Specifications', r.specifications);
  rows += kvText('Location', r.location);
  rows += kvText('Assigned To', r.assigned_to);
  rows += kvDate('Purchase Date', r.purchase_date);
  rows += kvMoney('Purchase Price', r.purchase_price);
  rows += kvText('Vendor', r.vendor);
  rows += kvDate('Warranty End', r.warranty_end);
  rows += kvDate('AMC End', r.amc_end);
  rows += kvText('Condition', r.condition_rating);
  rows += kvText('Operating System', r.operating_system);
  rows += kvText('RAM', r.ram);
  rows += kvText('Storage', r.storage_size);
  rows += kvText('Processor', r.processor);
  rows += kvText('GPU', r.gpu);
  rows += kvText('IP Address', r.ip_address);
  rows += kvText('MAC Address', r.mac_address);

  openSheet(r.name || 'Technology Asset', `
    <div class="detail-badges">
      <span class="badge ${st.tone}">${esc(st.label)}</span>
      ${r.asset_type ? `<span class="badge">${esc(r.asset_type)}</span>` : ''}
    </div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${editorActions('technology', r.id)}
  `);
}

function openExperimentDetail(r) {
  const rd = readinessFor(r.id);
  const groups = ['instrument', 'chemical', 'consumable'];
  const groupTitles = { instrument: 'Instruments', chemical: 'Chemicals', consumable: 'Consumables' };
  let rows = '';
  rows += kvText('Experiment ID', r.experiment_id);
  rows += kvText('Subject', r.subject);
  rows += kvText('Programme', r.programme);
  rows += kvText('Semester', r.semester);
  rows += kvText('Unit', r.unit);
  rows += kvText('Students / Batch', r.students_per_batch);

  const reqHtml = groups.map(g => {
    const items = rd.items.filter(i => i.type === g);
    if (items.length === 0) return '';
    return `<div class="section-title" style="margin-top:12px;">${groupTitles[g]} (${items.length})</div>
      ${items.map(i => `<div class="exp-item">
        <span class="exp-dot ${i.ok ? 'ok' : 'miss'}"></span>
        <span class="exp-item-body"><div class="exp-name">${esc(i.name)}</div><div class="exp-detail">${esc(i.detail)}</div></span>
      </div>`).join('')}`;
  }).join('');

  openSheet(r.name || 'Experiment', `
    <div class="detail-badges">
      <span class="badge ${rd.tone}">${rd.status} · ${rd.pct}%</span>
    </div>
    <div class="card">
      <div class="section-title">${icon('activity', 14)} Experiment Readiness</div>
      <div class="readiness-bar" style="margin-top:0;"><span class="${rd.tone}" style="width:${rd.pct}%"></span></div>
      <div class="res-meta" style="margin-top:8px;">${rd.avail} of ${rd.total} requirements available${rd.total === 0 ? ' · no requirements recorded' : ''}</div>
    </div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.description ? `<div class="card"><div class="section-title">Description</div><div style="font-size:13px;line-height:1.55;">${esc(r.description)}</div></div>` : ''}
    ${reqHtml ? `<div class="card">${reqHtml}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${editorActions('experiments', r.id)}
  `);
}

function openProcurementDetail(r) {
  const st = recordStatus('procurement', r);
  let rows = '';
  rows += kvText('Purchase ID', r.purchase_id);
  rows += kvDate('Purchase Date', r.purchase_date);
  rows += kvText('Vendor', r.vendor);
  rows += kvText('PO Number', r.purchase_order_number);
  rows += kvText('Invoice Number', r.invoice_number);
  rows += kvText('Item', r.item_name);
  rows += kvText('Category', r.category);
  rows += kvText('Quantity', r.quantity);
  rows += kvMoney('Unit Price', r.unit_price);
  rows += kvMoney('Total Price', r.total_price);
  rows += kvText('Funding Source', r.funding_source);

  openSheet(r.item_name || r.purchase_id || 'Purchase Record', `
    <div class="detail-badges"><span class="badge ${st.tone}">${esc(st.label)}</span>${r.category ? `<span class="badge">${esc(r.category)}</span>` : ''}</div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${editorActions('procurement', r.id)}
  `);
}

function openMaintenanceDetail(r) {
  const st = recordStatus('maintenance', r);
  let rows = '';
  rows += kvText('Record Type', r.record_type);
  rows += kvText('Asset Type', r.asset_type);
  rows += kvText('Asset ID', r.asset_id);
  rows += kvDate('Maintenance Date', r.maintenance_date);
  rows += kvText('Maintenance Type', r.maintenance_type);
  rows += kvText('Service Provider', r.service_provider);
  rows += kvText('Technician', r.technician);
  rows += kvMoney('Cost', r.cost);
  rows += kvDate('Next Service Date', r.next_service_date);
  rows += kvDate('Calibration Date', r.calibration_date);
  rows += kvText('Calibration Provider', r.calibration_provider);
  rows += kvText('Certificate Number', r.certificate_number);
  rows += kvDate('Next Calibration', r.next_calibration_date);
  rows += kvText('Calibration Result', r.calibration_result);

  openSheet(r.description || r.service_provider || 'Maintenance Record', `
    <div class="detail-badges"><span class="badge ${st.tone}">${esc(st.label)}</span>${r.record_type ? `<span class="badge">${esc(r.record_type)}</span>` : ''}</div>
    ${r.description ? `<div class="card"><div class="section-title">Description</div><div style="font-size:13px;line-height:1.55;">${esc(r.description)}</div></div>` : ''}
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    ${editorActions('maintenance', r.id)}
  `);
}

function openDocumentDetail(r) {
  let rows = '';
  rows += kvText('Category', r.category);
  rows += kvText('Original File Name', r.original_name);
  rows += kvText('Linked To', r.linked_type ? r.linked_type + ' #' + r.linked_id : '');
  rows += kvText('File Size', r.file_size ? (r.file_size > 1048576 ? (r.file_size / 1048576).toFixed(1) + ' MB' : Math.round(r.file_size / 1024) + ' KB') : '');
  rows += kvDate('Uploaded', r.upload_date);

  openSheet(r.name || r.original_name || 'Document', `
    <div class="detail-badges"><span class="badge">${esc(r.category || 'Other')}</span></div>
    ${rows ? `<div class="card kv-card">${rows}</div>` : ''}
    ${r.remarks ? `<div class="card"><div class="section-title">Remarks</div><div style="font-size:13px;line-height:1.55;">${esc(r.remarks)}</div></div>` : ''}
    <div class="note">${icon('info', 14)} The document file itself is stored on the department computer and cannot be opened from the mobile app.</div>
  `);
}

/* ============================================================
   EDIT FORMS (JM only)
   ============================================================ */
const FORM_CONFIG = {
  instruments: [
    { title: 'Identification', fields: [
      { key: 'instrument_id', label: 'Instrument ID' },
      { key: 'name', label: 'Name', required: true },
      { key: 'type', label: 'Type' },
      { key: 'manufacturer', label: 'Manufacturer' },
      { key: 'model', label: 'Model' },
      { key: 'serial_number', label: 'Serial Number' },
      { key: 'catalogue_number', label: 'Catalogue Number' },
      { key: 'laboratory', label: 'Laboratory / Room', type: 'select', options: ['', 'DST-FIST', 'F104B'] },
      { key: 'responsible_staff', label: 'Responsible Staff' }
    ] },
    { title: 'Purchase & Warranty', fields: [
      { key: 'purchase_date', label: 'Purchase Date', type: 'date' },
      { key: 'purchase_price', label: 'Purchase Price (₹)', type: 'number' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'purchase_order_number', label: 'PO Number' },
      { key: 'warranty_start', label: 'Warranty Start', type: 'date' },
      { key: 'warranty_end', label: 'Warranty End', type: 'date' },
      { key: 'amc_start', label: 'AMC/CMC Start', type: 'date' },
      { key: 'amc_end', label: 'AMC/CMC End', type: 'date' }
    ] },
    { title: 'Calibration & Status', fields: [
      { key: 'calibration_required', label: 'Calibration Required', type: 'select', options: ['No', 'Yes'] },
      { key: 'last_calibration_date', label: 'Last Calibration', type: 'date' },
      { key: 'next_calibration_date', label: 'Next Calibration', type: 'date' },
      { key: 'status', label: 'Status', type: 'select', options: ['Operational', 'Under Maintenance', 'Non-functional', 'Retired', 'Missing', 'Out of Service'] },
      { key: 'condition_rating', label: 'Condition', type: 'select', options: ['Excellent', 'Good', 'Fair', 'Poor'] }
    ] },
    { title: 'Notes', fields: [
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  chemicals: [
    { title: 'Identification', fields: [
      { key: 'chemical_id', label: 'Chemical ID' },
      { key: 'name', label: 'Name', required: true },
      { key: 'cas_number', label: 'CAS Number' },
      { key: 'formula', label: 'Formula' },
      { key: 'molecular_weight', label: 'Molecular Weight' },
      { key: 'grade', label: 'Grade' },
      { key: 'manufacturer', label: 'Manufacturer' },
      { key: 'catalogue_number', label: 'Catalogue Number' }
    ] },
    { title: 'Stock & Storage', fields: [
      { key: 'batch_number', label: 'Batch Number' },
      { key: 'quantity', label: 'Quantity', type: 'number', required: true },
      { key: 'unit', label: 'Unit', placeholder: 'g, ml, capsules' },
      { key: 'minimum_stock', label: 'Minimum Stock Level', type: 'number' },
      { key: 'storage_location', label: 'Storage Location' }
    ] },
    { title: 'Purchase', fields: [
      { key: 'purchase_date', label: 'Purchase Date', type: 'date' },
      { key: 'expiry_date', label: 'Expiry Date', type: 'date' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'purchase_price', label: 'Price per Unit (₹)', type: 'number' }
    ] },
    { title: 'Safety & Responsibility', fields: [
      { key: 'responsible_staff', label: 'Responsible Staff' },
      { key: 'hazard_classification', label: 'Hazard Classification' },
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  consumables: [
    { title: 'Identification', fields: [
      { key: 'item_id', label: 'Item ID' },
      { key: 'name', label: 'Name', required: true },
      { key: 'category', label: 'Category' },
      { key: 'manufacturer', label: 'Manufacturer' }
    ] },
    { title: 'Stock & Storage', fields: [
      { key: 'quantity', label: 'Quantity', type: 'number', required: true },
      { key: 'unit', label: 'Unit', placeholder: 'pieces, boxes' },
      { key: 'minimum_stock', label: 'Minimum Stock', type: 'number' },
      { key: 'storage_location', label: 'Storage Location' }
    ] },
    { title: 'Purchase', fields: [
      { key: 'purchase_date', label: 'Purchase Date', type: 'date' },
      { key: 'expiry_date', label: 'Expiry Date', type: 'date' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'purchase_price', label: 'Purchase Price (₹)', type: 'number' },
      { key: 'batch_number', label: 'Batch Number' }
    ] },
    { title: 'Notes', fields: [
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  technology: [
    { title: 'Identification', fields: [
      { key: 'asset_id', label: 'Asset ID' },
      { key: 'name', label: 'Name', required: true },
      { key: 'asset_type', label: 'Asset Type' },
      { key: 'manufacturer', label: 'Manufacturer' },
      { key: 'model', label: 'Model' },
      { key: 'serial_number', label: 'Serial Number' },
      { key: 'specifications', label: 'Specifications' },
      { key: 'location', label: 'Location' },
      { key: 'assigned_to', label: 'Assigned To' }
    ] },
    { title: 'Purchase & Warranty', fields: [
      { key: 'purchase_date', label: 'Purchase Date', type: 'date' },
      { key: 'purchase_price', label: 'Purchase Price (₹)', type: 'number' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'warranty_end', label: 'Warranty End', type: 'date' },
      { key: 'amc_end', label: 'AMC End', type: 'date' }
    ] },
    { title: 'Status', fields: [
      { key: 'status', label: 'Status', type: 'select', options: ['Operational', 'Under Maintenance', 'Non-functional', 'Retired', 'Missing', 'Out of Service'] },
      { key: 'condition_rating', label: 'Condition', type: 'select', options: ['Excellent', 'Good', 'Fair', 'Poor'] }
    ] },
    { title: 'Computer Details', fields: [
      { key: 'operating_system', label: 'Operating System' },
      { key: 'ram', label: 'RAM' },
      { key: 'storage_size', label: 'Storage' },
      { key: 'processor', label: 'Processor' },
      { key: 'gpu', label: 'GPU' },
      { key: 'ip_address', label: 'IP Address' },
      { key: 'mac_address', label: 'MAC Address' }
    ] },
    { title: 'Notes', fields: [
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  experiments: [
    { title: 'Experiment Details', fields: [
      { key: 'experiment_id', label: 'Experiment ID' },
      { key: 'name', label: 'Name', required: true },
      { key: 'subject', label: 'Subject' },
      { key: 'programme', label: 'Programme' },
      { key: 'semester', label: 'Semester' },
      { key: 'unit', label: 'Unit' },
      { key: 'students_per_batch', label: 'Students / Batch', type: 'number' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  procurement: [
    { title: 'Purchase Details', fields: [
      { key: 'purchase_id', label: 'Purchase ID' },
      { key: 'purchase_date', label: 'Purchase Date', type: 'date' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'purchase_order_number', label: 'Purchase Order Number' },
      { key: 'invoice_number', label: 'Invoice Number' },
      { key: 'item_name', label: 'Item', required: true },
      { key: 'category', label: 'Category' },
      { key: 'quantity', label: 'Quantity', type: 'number' },
      { key: 'unit_price', label: 'Unit Price (₹)', type: 'number' },
      { key: 'total_price', label: 'Total Price (₹)', type: 'number' },
      { key: 'funding_source', label: 'Funding Source' },
      { key: 'purchase_status', label: 'Purchase Status', type: 'select', options: ['Ordered', 'Pending', 'In Progress', 'Received', 'Completed', 'Cancelled'] },
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ],
  maintenance: [
    { title: 'Maintenance', fields: [
      { key: 'record_type', label: 'Record Type', type: 'select', options: ['Maintenance', 'Calibration'] },
      { key: 'asset_type', label: 'Asset Type', type: 'select', options: ['Instrument', 'Technology'] },
      { key: 'asset_id', label: 'Asset ID (internal)', type: 'number' },
      { key: 'maintenance_date', label: 'Maintenance Date', type: 'date' },
      { key: 'maintenance_type', label: 'Maintenance Type' },
      { key: 'service_provider', label: 'Service Provider' },
      { key: 'technician', label: 'Technician' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'cost', label: 'Cost (₹)', type: 'number' },
      { key: 'next_service_date', label: 'Next Service Date', type: 'date' },
      { key: 'status', label: 'Status', type: 'select', options: ['Completed', 'Pending', 'In Progress', 'Cancelled'] }
    ] },
    { title: 'Calibration', fields: [
      { key: 'calibration_date', label: 'Calibration Date', type: 'date' },
      { key: 'calibration_provider', label: 'Calibration Provider' },
      { key: 'certificate_number', label: 'Certificate Number' },
      { key: 'next_calibration_date', label: 'Next Calibration Date', type: 'date' },
      { key: 'calibration_result', label: 'Calibration Result', type: 'select', options: ['', 'Pass', 'Fail'] },
      { key: 'remarks', label: 'Remarks', type: 'textarea' }
    ] }
  ]
};

function fieldHtml(f, value) {
  const req = f.required ? ' <span class="req">*</span>' : '';
  let control = '';
  if (f.type === 'textarea') {
    control = `<textarea id="ff_${f.key}" name="${f.key}" placeholder="${esc(f.placeholder || '')}">${esc(value)}</textarea>`;
  } else if (f.type === 'select') {
    const opts = (f.options || []).slice();
    if (value !== '' && value !== null && value !== undefined && !opts.includes(String(value))) opts.push(String(value));
    control = `<select id="ff_${f.key}" name="${f.key}">${opts.map(o => `<option value="${esc(o)}" ${String(value) === String(o) ? 'selected' : ''}>${esc(o === '' ? '—' : o)}</option>`).join('')}</select>`;
  } else {
    const type = f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text';
    const step = f.type === 'number' ? ' step="any"' : '';
    const val = f.type === 'date' ? dateOnly(value) : (value === null || value === undefined ? '' : value);
    const im = f.type === 'number' ? ' inputmode="decimal"' : '';
    control = `<input id="ff_${f.key}" name="${f.key}" type="${type}"${step}${im} value="${esc(val)}" placeholder="${esc(f.placeholder || '')}">`;
  }
  return `<div class="field"><label for="ff_${f.key}">${esc(f.label)}${req}</label>${control}</div>`;
}

function openEdit(module, id) {
  if (!isEditor()) { openLogin(); return; }
  const cfg = FORM_CONFIG[module];
  if (!cfg) { toast('Editing is not available for this module', 'error'); return; }
  const record = id ? findRecord(module, id) : null;
  const m = MODULES[module];
  const title = record ? `Edit ${m.one}` : `Add ${m.one}`;

  const body = `
    <form id="edit-form" onsubmit="M.submitForm(event, '${module}', ${record ? Number(record.id) : 'null'})">
      <div class="form-error" id="form-error"></div>
      ${cfg.map(sec => `
        <div class="form-section">${esc(sec.title)}</div>
        ${sec.fields.map(f => fieldHtml(f, record ? record[f.key] : '')).join('')}
      `).join('')}
      <div class="btn-row" style="margin-top:16px;">
        <button type="button" class="btn btn-outline" onclick="M.closeSheet()">Cancel</button>
        <button type="submit" class="btn btn-primary" id="form-save-btn">${icon('check', 16)} Save</button>
      </div>
      <div class="note" style="margin-bottom:4px;">Saved directly to the Google Sheet as ${esc(state.auth.username)}.</div>
    </form>
  `;
  openSheet(title, body);
}

async function submitForm(event, module, id) {
  event.preventDefault();
  const form = event.target;
  const errEl = el('form-error');
  errEl.classList.remove('show');
  const cfg = FORM_CONFIG[module];
  const out = {};
  let missing = null;
  cfg.forEach(sec => sec.fields.forEach(f => {
    const input = form.elements[f.key];
    let v = input ? input.value : '';
    if (f.type === 'number') {
      v = v === '' ? '' : Number(v);
      if (v !== '' && isNaN(v)) { missing = f.label + ' must be a number'; }
    } else {
      v = String(v).trim();
    }
    if (f.required && (v === '' || v === null)) missing = f.label + ' is required';
    out[f.key] = v;
  }));
  if (missing) {
    errEl.textContent = missing;
    errEl.classList.add('show');
    errEl.scrollIntoView({ block: 'center' });
    return;
  }
  if (id) out.id = id;

  const btn = el('form-save-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = icon('refresh', 16, 'spin') + ' Saving…'; }

  const res = await apiPost({
    action: 'mobileSave',
    username: state.auth.username,
    password: state.auth.password,
    module: module,
    record: out
  });

  if (res && res.success) {
    applyRecord(module, res.record || out);
    closeSheet();
    renderMain();
    toast(id ? 'Saved changes' : 'Record added', 'success');
  } else {
    if (btn) { btn.disabled = false; btn.innerHTML = icon('check', 16) + ' Save'; }
    errEl.textContent = (res && res.error) ? res.error : 'Could not save. Try again.';
    errEl.classList.add('show');
    errEl.scrollIntoView({ block: 'center' });
  }
}

function applyRecord(module, record) {
  if (!state.data) return;
  const rows = state.data[module] || (state.data[module] = []);
  const recordId = record.id;
  const idx = rows.findIndex(r => String(r.id) === String(recordId));
  const clean = {};
  Object.keys(record).forEach(k => { clean[k] = record[k] === null || record[k] === undefined ? '' : record[k]; });
  if (idx >= 0) rows[idx] = clean;
  else rows.push(clean);
  saveCache();
}

async function deleteRecord(module, id) {
  if (!isEditor()) { openLogin(); return; }
  const r = findRecord(module, id);
  if (!r) return;
  const label = r.name || r.item_name || r.description || 'this record';
  const ok = await confirmDialog('Delete record?', `“${label}” will be removed from the Google Sheet. This cannot be undone.`, 'Delete');
  if (!ok) return;
  const res = await apiPost({
    action: 'mobileDelete',
    username: state.auth.username,
    password: state.auth.password,
    module: module,
    id: id
  });
  if (res && res.success) {
    state.data[module] = list(module).filter(x => String(x.id) !== String(id));
    // clean local experiment links that referenced the deleted chemical / instrument / consumable
    if (module === 'chemicals' || module === 'instruments' || module === 'consumables') {
      const relKey = module === 'instruments' ? 'experiment_instruments' : module === 'chemicals' ? 'experiment_chemicals' : 'experiment_consumables';
      const idKey = module === 'instruments' ? 'instrument_id' : module === 'chemicals' ? 'chemical_id' : 'consumable_id';
      state.data[relKey] = (state.data[relKey] || []).filter(x => String(x[idKey]) !== String(id));
    }
    saveCache();
    closeSheet();
    renderMain();
    toast('Record deleted', 'success');
  } else {
    toast((res && res.error) || 'Could not delete', 'error');
  }
}

/* ============================================================
   AUTH
   ============================================================ */
function openLogin() {
  openSheet('Editor Sign In', `
    <form onsubmit="M.submitLogin(event)">
      <div class="form-error" id="login-error"></div>
      <p class="note" style="margin-top:0;margin-bottom:12px;">${icon('lock', 14)} Editing is restricted to the JM account. Sign in to add, edit or delete records from this device.</p>
      <div class="field">
        <label for="login-username">Username</label>
        <input id="login-username" autocomplete="username" autocapitalize="characters" spellcheck="false" value="JM" required>
      </div>
      <div class="field">
        <label for="login-password">Password</label>
        <input id="login-password" type="password" autocomplete="current-password" required>
      </div>
      <button type="submit" class="btn btn-primary btn-block" id="login-submit">${icon('lock', 16)} Sign In</button>
      <button type="button" class="btn btn-outline btn-block" style="margin-top:8px;" onclick="M.closeSheet()">Cancel</button>
    </form>
  `);
}

async function submitLogin(event) {
  event.preventDefault();
  const username = el('login-username').value.trim();
  const password = el('login-password').value;
  const errEl = el('login-error');
  errEl.classList.remove('show');
  const btn = el('login-submit');
  btn.disabled = true;
  btn.innerHTML = icon('refresh', 16, 'spin') + ' Signing in…';

  const res = await apiPost({ action: 'auth', username: username, password: password });

  if (res && res.success) {
    if (!res.canEdit) {
      errEl.textContent = 'Only the JM account can edit from the mobile app.';
      errEl.classList.add('show');
      btn.disabled = false;
      btn.innerHTML = icon('lock', 16) + ' Sign In';
      return;
    }
    state.auth = { username: res.user.username, password: password, display_name: res.user.display_name || res.user.username };
    try { sessionStorage.setItem(AUTH_KEY, JSON.stringify(state.auth)); } catch (e) { /* ignore */ }
    closeSheet();
    renderMain();
    toast('Signed in as ' + state.auth.username + ' — editing enabled', 'success');
  } else {
    errEl.textContent = (res && res.error) || 'Sign in failed';
    errEl.classList.add('show');
    btn.disabled = false;
    btn.innerHTML = icon('lock', 16) + ' Sign In';
  }
}

async function signOut() {
  state.auth = null;
  try { sessionStorage.removeItem(AUTH_KEY); } catch (e) { /* ignore */ }
  closeSheet();
  renderMain();
  toast('Signed out', 'info');
}

/* ============================================================
   ACTIONS (M.*)
   ============================================================ */
const M = {
  go(tab) {
    state.tab = tab;
    if (tab !== 'more') state.moreView = null;
    closeSheet();
    renderMain();
    el('main').scrollTop = 0;
  },
  refresh(withToast) {
    if (!state.url) { showSetup(); return; }
    syncNow({ toast: !!withToast }).then(ok => {
      if (!ok && withToast && state.data) toast('Could not refresh — showing saved data', 'error');
      if (!ok && withToast && !state.data) toast('Could not reach the sheet', 'error');
    });
  },
  accountAction() {
    if (isEditor()) {
      state.tab = 'more';
      state.moreView = null;
      renderMain();
    } else {
      openLogin();
    }
  },
  openAssets(type) {
    state.tab = 'assets';
    state.assetType = type;
    state.assetSearch = '';
    state.assetFilter = 'All';
    state.moreView = null;
    renderMain();
    el('main').scrollTop = 0;
  },
  setAssetType(type) {
    state.assetType = type;
    state.assetFilter = 'All';
    state.assetSearch = '';
    viewAssets();
  },
  onAssetSearch(value) {
    state.assetSearch = value;
    const clearBtn = el('asset-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !value);
    updateAssetList();
  },
  clearAssetSearch() {
    state.assetSearch = '';
    viewAssets();
    const input = el('asset-search');
    if (input) input.focus();
  },
  setAssetFilter(filter) {
    state.assetFilter = filter;
    viewAssets();
  },
  onSearch(value) {
    state.search = value;
    const clearBtn = el('search-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !value);
    updateSearchResults();
  },
  clearSearch() {
    state.search = '';
    viewSearch();
    const input = el('global-search');
    if (input) input.focus();
  },
  openFromSearch(module, id) {
    M.openDetail(module, id);
  },
  openDetail(module, id) {
    openDetail(module, id);
  },
  closeSheet() {
    closeSheet();
  },
  openEdit(module, id) {
    openEdit(module, id === undefined ? null : id);
  },
  submitForm(event, module, id) {
    submitForm(event, module, id);
  },
  deleteRecord(module, id) {
    deleteRecord(module, id);
  },
  openLogin() {
    openLogin();
  },
  submitLogin(event) {
    submitLogin(event);
  },
  signOut() {
    signOut();
  },
  setMoreView(view) {
    state.tab = 'more';
    state.moreView = view;
    renderMain();
    el('main').scrollTop = 0;
  },
  async saveUrlFromSettings() {
    const input = el('settings-url');
    const url = (input ? input.value : '').trim();
    if (!/^https?:\/\//i.test(url)) { toast('Enter a valid https:// Web App URL', 'error'); return; }
    state.url = url;
    try { localStorage.setItem(STORAGE_URL, url); } catch (e) { /* ignore */ }
    toast('URL saved — syncing…', 'info');
    const ok = await syncNow({ toast: false });
    if (ok) toast('Connected and updated', 'success');
    else if (state.data) toast('Saved, but could not refresh', 'error');
  },
  async submitSetup() {
    const input = el('setup-url');
    const url = (input ? input.value : '').trim();
    const errEl = el('setup-error');
    errEl.classList.add('hidden');
    if (!/^https?:\/\//i.test(url)) {
      errEl.textContent = 'Paste the full https://script.google.com/macros/s/…/exec URL.';
      errEl.classList.remove('hidden');
      return;
    }
    state.url = url;
    try { localStorage.setItem(STORAGE_URL, url); } catch (e) { /* ignore */ }
    hideSetup();
    renderMain();
    const ok = await syncNow({});
    if (ok) {
      state.tab = 'home';
      renderMain();
      toast('Connected to the Google Sheet', 'success');
    } else if (!state.data) {
      toast('Could not connect — check the URL and try again', 'error');
    }
  },
  continueOffline() {
    if (!state.data) { showSetup(); return; }
    hideSetup();
    renderMain();
  },
  openSyncSetup() {
    state.bootError = null;
    renderMain();
    showSetup();
  },
  async clearCache() {
    const ok = await confirmDialog('Clear saved data?', 'The cached copy on this device will be removed. Your Google Sheet is not affected. The app will re-download data if a sync URL is set.', 'Clear');
    if (!ok) return;
    try { localStorage.removeItem(CACHE_KEY); } catch (e) { /* ignore */ }
    state.data = null;
    state.syncedAt = null;
    if (state.url) {
      renderMain();
      const done = await syncNow({});
      if (!done && !state.data) renderMain();
    } else {
      showSetup();
    }
    toast('Saved data cleared', 'info');
  }
};
window.M = M;

/* ============================================================
   BOOT
   ============================================================ */
function injectStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(node => {
    node.innerHTML = icon(node.dataset.icon, parseInt(node.dataset.iconSize || '20', 10));
  });
}

function boot() {
  injectStaticIcons();

  try { state.url = localStorage.getItem(STORAGE_URL) || ''; } catch (e) { state.url = ''; }
  try {
    const a = sessionStorage.getItem(AUTH_KEY);
    if (a) {
      const parsed = JSON.parse(a);
      if (parsed && parsed.username === 'JM' && parsed.password) state.auth = parsed;
    }
  } catch (e) { /* ignore */ }
  loadCache();

  // confirm overlay background tap
  el('confirm-overlay').addEventListener('click', (e) => {
    if (e.target === el('confirm-overlay')) {
      el('confirm-overlay').classList.add('hidden');
    }
  });

  if (!state.url && !state.data) {
    showSetup();
    return;
  }
  if (!state.url && state.data) {
    // No URL but cached snapshot exists: show saved data and let the user set the URL from Settings
    hideSetup();
    renderMain();
    return;
  }
  if (!state.data) {
    hideSetup();
    renderMain();
    syncNow({});
  } else {
    hideSetup();
    renderMain();
    // background refresh when opened
    if (!navigator.onLine) {
      // stay with cache
    } else {
      syncNow({});
    }
  }

  // refresh when app comes back to foreground after 5 minutes
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.url) {
      const last = state.syncedAt ? new Date(state.syncedAt).getTime() : 0;
      if (Date.now() - last > 5 * 60 * 1000) syncNow({});
    }
  });

  // PWA service worker
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline support unavailable */ });
    });
  }
}

document.addEventListener('DOMContentLoaded', boot);
