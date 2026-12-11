const APP_VERSION = '0.26.1';
const META_ID_RE = /^(dep|card|cx|inst|bank|cat)-/;
const PERSON_COLORS = { ele: '#7aa2f7', ela: '#f28fb1' };
function avatarStyle(person) { const c = PERSON_COLORS[person] || '#a3a3a3'; return `background:${c}26;color:${c}`; }
function usageColor(percent) { return percent >= 100 ? '#ff6b6b' : percent >= 80 ? '#f2c14e' : '#5fd38d'; }
const peopleNames = { ele: 'Felipe Simon', ela: 'Kauanny Ramos' };

const icons = {
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4.3L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.5 4.3L20 15.5"/><path d="M20 20v-4.5h-4.5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="11" r="1.8"/><circle cx="10" cy="6.8" r="1.8"/><circle cx="14" cy="6.8" r="1.8"/><circle cx="17.5" cy="11" r="1.8"/><path d="M8 17c0-2.6 2-4.5 4-4.5s4 1.9 4 4.5c0 1.8-1.5 2.5-4 2.5s-4-.7-4-2.5Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7V5.5A2.5 2.5 0 0 0 17.5 3H5a3 3 0 0 0 0 6h15v9.5a2.5 2.5 0 0 1-2.5 2.5H5a3 3 0 0 1-3-3V6"/><path d="M16 14h.01"/></svg>',
  trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 9.5h18"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>',
  chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="18" r="2" fill="currentColor"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.1 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.7c0 5.5-8.8 10.3-8.8 10.3S3.2 14.2 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 21h10"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 17-1-5 2-5h12l2 5-1 5"/><path d="M4 12h16M7 17h.01M17 17h.01M6 7l1-3h10l1 3"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3.4 13.4a2 2 0 0 1-.6-1.4V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.4Z"/><circle cx="7.5" cy="7.5" r="1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.4 3.4 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z"/><path d="M5 17a3 3 0 0 1 3-3h10"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13l18-8-6 15-3-6-9-1Z"/><path d="M12 14l9-9"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
  shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4l-5 3 2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 0 1-8 0Z"/></svg>',
  gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/></svg>',
  health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
  moto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M5 17l2.5-5H15l-2 5M15 12l2-4h-3M17 8l2 9M9.5 12.5h4v3h-4z"/></svg>',
  bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v2.5M16 18v2.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>',
  candy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M7.7 10.2L3 7.5v9l4.7-2.7M16.3 10.2L21 7.5v9l-4.7-2.7M10 10.5l4 3"/></svg>',
  router: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="13.5" width="18" height="6" rx="2"/><path d="M7 16.5h.01M11 16.5h.01M7 13.5V9M17 13.5V9M9.5 6.5a3.5 3.5 0 0 1 5 0M11 8.3a1.4 1.4 0 0 1 2 0"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3.5-5-3.5-5-1.5S10.5 8 12 8Zm0 0c1.5-3.5 5-3.5 5-1.5S13.5 8 12 8Z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3ZM19 16l.6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z"/></svg>'
};

const categoryMeta = {
  moradia: { label: 'Moradia', icon: 'home', color: '#262626', accent: '#7aa2f7' },
  internet: { label: 'Internet Celular', icon: 'router', color: '#232323', accent: '#34d3b0' },
  mercado: { label: 'Mercado', icon: 'cart', color: '#202020', accent: '#7bd88f' },
  delivery: { label: 'Delivery', icon: 'bag', color: '#222222', accent: '#f5a76b' },
  transporte: { label: 'Transporte (trabalho)', icon: 'bus', color: '#2d2d2d', accent: '#b8a1f5' },
  locomocao: { label: 'Locomoção', icon: 'car', color: '#2a2a2a', accent: '#5cc8d7' },
  lazer: { label: 'Lazer', icon: 'coffee', color: '#242424', accent: '#f2c14e' },
  pessoal: { label: 'Pessoal', icon: 'heart', color: '#292929', accent: '#f28fb1' },
  animal: { label: 'Animal de Estimação', icon: 'paw', color: '#262626', accent: '#e8a87c' },
  fatura: { label: 'Fatura do cartão', icon: 'wallet', color: '#262626', accent: '#8fb4eb' },
  besteirinhas: { label: 'Besteirinhas', icon: 'candy', color: '#262626', accent: '#f08fd0' },
  outros: { label: 'Outros', icon: 'tag', color: '#202020', accent: '#a3a3a3' },
  ajuste: { label: 'Ajuste', icon: 'sliders', color: '#262626', accent: '#9aa5b1' }
};

const monthNames = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const shortMonths = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
let today = new Date();
let state = emptyState();
let activePerson = null;
let transactionDraftType = 'variavel';
let activeView = 'overview';
let selectedMonth = readPrefMonth() || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
let activeFilter = 'todos';
const TX_SORTS = [['recentes', 'Mais recentes'], ['antigos', 'Mais antigos'], ['maior', 'Maior valor'], ['menor', 'Menor valor'], ['categoria', 'Categoria (A-Z)'], ['descricao', 'Nome (A-Z)'], ['pessoa', 'Responsável']];
let txSort = (() => { try { const v = localStorage.getItem('casal-financas-sort'); return TX_SORTS.some((item) => item[0] === v) ? v : 'recentes'; } catch { return 'recentes'; } })();
let editingTransactionId = null;

const PREF_KEY = 'casal-financas-prefs';
const ID_RE = /^[A-Za-z0-9_.~:@+-]{1,200}$/;
const COLLECTIONS = ['incomes', 'transactions', 'payments', 'goals'];

let sb = null;
try { sb = window.supabase.createClient(window.CASAL_CONFIG.url, window.CASAL_CONFIG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }); } catch { sb = null; }

let guest = false;
let wsId = null; let wsMembers = [];
let solo = false; // conta própria (cadastro): orçamento privado em user_records
let loginMode = 'login'; // login | register
let loginNotice = '';
function soloLike() { return guest || solo; }
function recordsTable() { return solo ? 'user_records' : 'records'; }
let gate = 'checking'; // checking | login | denied | error | ok
let loginError = '';
let session = null;
let channel = null;
let channelKey = '';
const remote = { incomes: new Map(), transactions: new Map(), payments: new Map(), goals: new Map() };
let remoteLimits = null;
const remoteMeta = new Map();
const overlay = new Map(); // "colecao/id" -> { value }
const chains = new Map();
const cloud = { loaded: false, pending: 0, error: '', stalled: false };
let lastView = new Map();
let renderPending = false;
let loadTimer = null;

function currentMonthKey() { return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`; }
function readPrefMonth() {
  try { const value = JSON.parse(localStorage.getItem(PREF_KEY) || '{}').selectedMonth; return /^\d{4}-\d{2}$/.test(value || '') ? value : null; } catch { return null; }
}
function savePrefMonth() { try { localStorage.setItem(PREF_KEY, JSON.stringify({ selectedMonth })); } catch { /* preferência local opcional */ } }

function emptyState() {
  return { selectedMonth: currentMonthKey(), incomes: [], transactions: [], limits: { ele: 800, ela: 800 }, payments: [], goals: [], deposits: [], cards: [], cardExpenses: [], installments: [], bankItems: [], customCategories: [] };
}
function limitNumber(value, fallback) { return value !== null && value !== undefined && Number.isFinite(Number(value)) ? Number(value) : fallback; }
function viewKey(col, id) { return `${col}/${id}`; }
function cleanRecord(value) { return JSON.parse(JSON.stringify(value)); }

function rebuildState() {
  const next = { selectedMonth };
  for (const col of COLLECTIONS) {
    const merged = new Map(remote[col]);
    for (const [key, entry] of overlay) {
      const [c, id] = key.split('/');
      if (c !== col) continue;
      if (entry.value === null) merged.delete(id); else merged.set(id, entry.value);
    }
    next[col] = [...merged.values()].map((record) => ({ ...record }));
  }
  const lim = overlay.get('meta/limits')?.value || remoteLimits || {};
  next.limits = { ele: limitNumber(lim.ele, 800), ela: limitNumber(lim.ela, 800) };
  const deposits = new Map(remoteMeta);
  for (const [key, entry] of overlay) {
    if (!META_ID_RE.test(key.slice(5)) || !key.startsWith('meta/')) continue;
    const id = key.slice(5);
    if (entry.value === null) deposits.delete(id); else deposits.set(id, entry.value);
  }
  const metaAll = [...deposits.values()].map((record) => ({ ...record }));
  next.deposits = metaAll.filter((record) => record.id.startsWith('dep-'));
  next.cards = metaAll.filter((record) => record.id.startsWith('card-'));
  next.cardExpenses = metaAll.filter((record) => record.id.startsWith('cx-'));
  next.installments = metaAll.filter((record) => record.id.startsWith('inst-'));
  next.bankItems = metaAll.filter((record) => record.id.startsWith('bank-'));
  next.customCategories = metaAll.filter((record) => record.id.startsWith('cat-'));
  state = next;
  syncCustomCategories();
  lastView = snapshotView(state);
}

function snapshotView(source) {
  const view = new Map();
  for (const col of COLLECTIONS) for (const rec of source[col]) view.set(viewKey(col, rec.id), JSON.stringify(rec));
  view.set('meta/limits', JSON.stringify({ ele: source.limits.ele, ela: source.limits.ela }));
  for (const rec of [...(source.deposits || []), ...(source.cards || []), ...(source.cardExpenses || []), ...(source.installments || []), ...(source.bankItems || []), ...(source.customCategories || [])]) view.set(`meta/${rec.id}`, JSON.stringify(rec));
  return view;
}

function queueWrite(key, value) {
  const [collection, id] = key.split('/');
  if (guest) {
    if (collection === 'meta') { if (id === 'limits') remoteLimits = value; else if (value === null) remoteMeta.delete(id); else remoteMeta.set(id, { ...cleanRecord(value), id }); }
    else if (value === null) remote[collection].delete(id); else remote[collection].set(id, { ...cleanRecord(value), id });
    return;
  }
  const entry = { value };
  overlay.set(key, entry);
  cloud.pending += 1; cloud.error = '';
  const task = (chains.get(key) || Promise.resolve()).catch(() => {}).then(async () => {
    const result = value === null
      ? await sb.from(recordsTable()).delete().eq('collection', collection).eq('id', id)
      : (solo
        ? await sb.from('user_records').upsert({ workspace_id: wsId, collection, id, data: cleanRecord(value) }, { onConflict: 'workspace_id,collection,id' })
        : await sb.from('records').upsert({ collection, id, data: cleanRecord(value) }, { onConflict: 'collection,id' }));
    if (result.error) throw result.error;
  });
  chains.set(key, task);
  task.then(() => {
    if (overlay.get(key) !== entry) return;
    overlay.delete(key);
    if (collection === 'meta') {
      if (id === 'limits') remoteLimits = value;
      else if (value === null) remoteMeta.delete(id);
      else remoteMeta.set(id, { ...cleanRecord(value), id });
    }
    else if (value === null) remote[collection].delete(id);
    else remote[collection].set(id, { ...cleanRecord(value), id });
  }).catch(() => {
    if (overlay.get(key) === entry) overlay.delete(key);
    cloud.error = 'Não foi possível salvar. A alteração foi desfeita.';
    rebuildState(); scheduleRender(); showToast(cloud.error);
  }).finally(() => { cloud.pending = Math.max(0, cloud.pending - 1); updateSyncBadge(); });
  updateSyncBadge();
}

function persist() {
  state.selectedMonth = selectedMonth;
  savePrefMonth();
  if (!sb || gate !== 'ok') return;
  const wanted = snapshotView(state);
  const byKey = new Map();
  for (const col of COLLECTIONS) for (const rec of state[col]) byKey.set(viewKey(col, rec.id), rec);
  byKey.set('meta/limits', { ele: state.limits.ele, ela: state.limits.ela });
  for (const rec of [...(state.deposits || []), ...(state.cards || []), ...(state.cardExpenses || []), ...(state.installments || []), ...(state.bankItems || []), ...(state.customCategories || [])]) byKey.set(`meta/${rec.id}`, rec);
  const ops = [];
  for (const [key, json] of wanted) if (lastView.get(key) !== json) { ops.push([key, lastView.has(key) ? 'edit' : 'add']); queueWrite(key, byKey.get(key)); }
  for (const key of lastView.keys()) if (!wanted.has(key)) { ops.push([key, 'delete']); queueWrite(key, null); }
  logChanges(ops, lastView, wanted);
  lastView = wanted;
}

function syncState() {
  if (guest) return { state: 'guest', label: 'Convidado' };
  if (cloud.error) return { state: 'error', label: 'Erro ao salvar' };
  if (cloud.pending > 0) return { state: 'saving', label: 'Salvando…' };
  if (cloud.stalled) return { state: 'offline', label: 'Sem confirmação da nuvem' };
  if (!cloud.loaded) return { state: 'loading', label: 'Carregando…' };
  return { state: 'synced', label: 'Sincronizado' };
}
function updateSyncBadge() {
  const info = syncState();
  document.querySelectorAll('.sync-badge:not([data-person-badge])').forEach((badge) => { badge.dataset.state = info.state; if (badge.classList.contains('status-pill')) { badge.innerHTML = `<span class="ver">v${APP_VERSION}</span>${escapeHtml(info.label)}`; } else { badge.textContent = info.label; } });
}
function cloudReady() { return cloud.loaded; }

function scheduleRender() {
  const el = document.activeElement;
  if (gate === 'ok' && activePerson && el && el.closest && el.closest('#app') && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    if (!renderPending) {
      renderPending = true;
      document.addEventListener('focusout', () => setTimeout(() => { renderPending = false; scheduleRender(); }, 200), { once: true });
    }
    updateSyncBadge();
    return;
  }
  render();
}

async function fetchAllRecords() {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from(recordsTable()).select('collection,id,data').order('collection').order('id').range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  return rows;
}

async function reloadAll() {
  if (guest) return;
  try {
    const rows = await fetchAllRecords();
    const next = { incomes: new Map(), transactions: new Map(), payments: new Map(), goals: new Map() };
    let limits = null;
    const deposits = new Map();
    for (const row of rows) {
      if (row.collection === 'meta') { if (row.id === 'limits') limits = row.data; else if (META_ID_RE.test(row.id)) deposits.set(row.id, { ...row.data, id: row.id }); }
      else if (next[row.collection]) next[row.collection].set(row.id, { ...row.data, id: row.id });
    }
    for (const col of COLLECTIONS) remote[col] = next[col];
    remoteLimits = limits;
    remoteMeta.clear(); for (const [id, rec] of deposits) remoteMeta.set(id, rec);
    cloud.loaded = true; cloud.stalled = false; cloud.error = '';
    await loadPeopleData();
    rebuildState(); scheduleRender(); updateSyncBadge();
  } catch {
    cloud.stalled = true; updateSyncBadge();
  }
}

function onRecordChange(payload) {
  const row = payload.eventType === 'DELETE' ? payload.old : payload.new;
  if (!row || !row.collection) return;
  if (row.collection === 'meta') {
    if (row.id === 'limits') remoteLimits = payload.eventType === 'DELETE' ? null : payload.new.data;
    else if (META_ID_RE.test(row.id)) { if (payload.eventType === 'DELETE') remoteMeta.delete(row.id); else remoteMeta.set(row.id, { ...payload.new.data, id: row.id }); }
  } else if (remote[row.collection]) {
    if (payload.eventType === 'DELETE') remote[row.collection].delete(row.id);
    else remote[row.collection].set(row.id, { ...payload.new.data, id: row.id });
  }
  rebuildState(); scheduleRender(); updateSyncBadge();
}

function startCloud() {
  stopCloud();
  channelKey = `${activePerson}-${Math.random().toString(36).slice(2, 8)}`;
  channel = sb.channel('casal', { config: { presence: { key: channelKey } } });
  if (solo) {
    channel = channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'user_records', filter: `workspace_id=eq.${wsId}` }, onRecordChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'workspace_members', filter: `workspace_id=eq.${wsId}` }, onMemberChange)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'user_log', filter: `workspace_id=eq.${wsId}` }, onLogInsert)
      .on('presence', { event: 'sync' }, () => refreshPeopleView());
  } else {
    channel = channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'records' }, onRecordChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'presence' }, onPresenceChange)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'activity_log' }, onLogInsert)
      .on('presence', { event: 'sync' }, () => refreshPeopleView());
  }
  channel
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') { channel.track({ person: activePerson }).catch(() => {}); reloadAll(); }
      else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') { cloud.stalled = true; updateSyncBadge(); }
    });
  reloadAll();
  clearTimeout(loadTimer);
  loadTimer = setTimeout(() => { if (!cloud.loaded) { cloud.stalled = true; updateSyncBadge(); } }, 10000);
}

function stopCloud() {
  if (channel && sb) { try { sb.removeChannel(channel); } catch { /* ignora */ } }
  channel = null;
  clearTimeout(loadTimer);
}

function resetLocalData() {
  for (const col of COLLECTIONS) remote[col] = new Map();
  remoteLimits = null; remoteMeta.clear(); overlay.clear(); chains.clear();
  cloud.loaded = false; cloud.pending = 0; cloud.error = ''; cloud.stalled = false;
  state = emptyState(); lastView = new Map();
  logEntries = []; presenceDocs = {}; openLogFor = null;
}

function authMessage(error) {
  const text = String(error && error.message || '').toLowerCase();
  if (text.includes('invalid login') || text.includes('invalid credentials')) return 'Senha incorreta. Confira e tente de novo.';
  if (text.includes('already registered') || text.includes('already been registered')) return 'Este e-mail já tem conta. Use Entrar.';
  if (text.includes('at least') || text.includes('weak password')) return 'Senha fraca. Use pelo menos 8 caracteres.';
  if (text.includes('signups not allowed') || text.includes('signup is disabled') || text.includes('signups are disabled')) return 'O cadastro está desativado no banco de dados.';
  if (text.includes('not confirmed')) return 'Confirme o e-mail antes de entrar (veja sua caixa de entrada).';
  if (text.includes('invalid') && text.includes('email')) return 'E-mail inválido.';
  if (text.includes('rate') || text.includes('too many')) return 'Muitas tentativas. Espere um pouco e tente de novo.';
  if (text.includes('fetch') || text.includes('network')) return 'Erro no banco de dados. Tente de novo em instantes.';
  return 'Não foi possível entrar. Tente de novo.';
}

const ACCOUNT_KEY = 'casal-financas-account';
let savedAccount = null;
try {
  const raw = localStorage.getItem(ACCOUNT_KEY);
  const parsed = raw ? JSON.parse(raw) : null;
  if (parsed && typeof parsed.email === 'string' && parsed.email) savedAccount = { email: parsed.email, person: Object.hasOwn(peopleNames, parsed.person) ? parsed.person : null };
  localStorage.removeItem('casal-financas-profile');
} catch { /* opcional */ }

function saveAccount(email, person) {
  savedAccount = { email, person: Object.hasOwn(peopleNames, person) ? person : null };
  try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(savedAccount)); } catch { /* opcional */ }
}
function forgetAccount() {
  savedAccount = null;
  try { localStorage.removeItem(ACCOUNT_KEY); } catch { /* opcional */ }
}

function renderLogin() {
  const register = loginMode === 'register';
  const account = register ? null : savedAccount;
  const chip = account ? `<div class="profile-option" style="cursor:default"><span class="profile-avatar" ${account.person ? `style="${avatarStyle(account.person)}"` : ''}>${account.person ? personInitials(account.person) : escapeHtml(account.email[0].toUpperCase())}</span><span class="profile-option-copy"><strong>${escapeHtml(account.person ? personLabel(account.person) : account.email)}</strong><small>${escapeHtml(account.email)}</small></span></div>` : '';
  const emailField = account
    ? `<input class="visually-hidden" type="text" name="username" autocomplete="username" value="${escapeHtml(account.email)}" tabindex="-1" aria-hidden="true" readonly />`
    : `<div class="field"><label for="login-email">E-mail</label><input id="login-email" name="username" type="email" autocomplete="username" inputmode="email" autocapitalize="none" autocorrect="off" required /></div>`;
  const confirmField = register ? `<div class="field"><label for="login-password2">Repetir a senha</label><input id="login-password2" name="password2" type="password" autocomplete="new-password" minlength="8" required /></div>` : '';
  document.querySelector('#app').innerHTML = `<main class="profile-screen"><section class="profile-panel" aria-labelledby="login-title">
    <h1 id="login-title">${register ? 'Criar conta' : (account ? 'Digite a senha' : 'Entrar')}</h1><p style="margin:0 0 18px"><span class="version-chip">v${APP_VERSION}</span></p>
    ${chip}
    <form id="login-form" class="login-form">
      ${emailField}
      <div class="field"><label for="login-password">Senha</label><input id="login-password" name="password" type="password" autocomplete="${register ? 'new-password' : 'current-password'}" ${register ? 'minlength="8"' : ''} required /></div>
      ${confirmField}
      <p class="form-error" id="login-error" role="alert"></p>
      <p class="form-ok" id="login-notice" role="status"></p>
      <button class="form-submit" type="submit" id="login-submit">${register ? 'Cadastrar' : 'Entrar'}</button>
    </form>
    ${account ? '<button class="link-button login-switch" type="button" id="login-switch">Não sou eu · trocar conta</button>' : ''}
    <div class="login-divider"><span>ou</span></div>
    <div class="login-alt">
      <button class="secondary-button" type="button" id="login-mode">${register ? 'Já tenho conta · Entrar' : 'Criar conta'}</button>
      <button class="secondary-button login-guest" type="button" id="login-guest">Entrar como convidado</button>
    </div>
  </section></main>`;
  document.querySelector('#login-error').textContent = loginError;
  document.querySelector('#login-notice').textContent = loginNotice;
  document.querySelector('#login-switch')?.addEventListener('click', () => { forgetAccount(); loginError = ''; loginNotice = ''; render(); });
  document.querySelector('#login-mode').addEventListener('click', () => { loginMode = register ? 'login' : 'register'; loginError = ''; loginNotice = ''; render(); });
  document.querySelector('#login-guest').addEventListener('click', () => enterGuest());
  const loginForm = document.querySelector('#login-form');
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = loginForm.querySelector('#login-submit');
    const email = account ? account.email : String(loginForm.querySelector('#login-email').value || '').trim().toLowerCase();
    const password = loginForm.querySelector('#login-password').value;
    loginError = ''; loginNotice = '';
    if (register) {
      if (password.length < 8) { loginError = 'Use uma senha com pelo menos 8 caracteres.'; render(); return; }
      if (password !== loginForm.querySelector('#login-password2').value) { loginError = 'As senhas não são iguais.'; render(); return; }
    }
    button.disabled = true;
    try {
      if (register) {
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session) { loginMode = 'login'; loginNotice = 'Conta criada. Confirme o e-mail que enviamos e depois entre.'; gate = 'login'; render(); return; }
        session = data.session; loginMode = 'login'; gate = 'checking'; render(); await enterApp();
        return;
      }
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      session = data.session; gate = 'checking'; render(); await enterApp();
    } catch (error) {
      loginError = authMessage(error); gate = 'login'; render();
    }
  });
}

// Modo convidado: um orçamento de exemplo, só na memória deste aparelho. Nada vai para o banco de dados.
function seedGuestData() {
  const month = currentMonthKey();
  const day = (n) => `${month}-${String(n).padStart(2, '0')}`;
  const put = (col, rec) => remote[col].set(rec.id, rec);
  put('incomes', { id: 'g-i1', description: 'Salário', amount: 3200, date: day(5), person: 'ele', kind: 'salary', salaryPeriod: 'dia5' });
  put('incomes', { id: 'g-i2', description: 'Salário', amount: 2800, date: day(5), person: 'ela', kind: 'salary', salaryPeriod: 'dia5' });
  put('transactions', { id: 'g-t1', description: 'Aluguel', amount: 1200, category: 'moradia', person: 'compartilhado', date: day(6), type: 'fixa' });
  put('transactions', { id: 'g-t2', description: 'Mercado', amount: 312.4, category: 'mercado', person: 'compartilhado', date: day(8), type: 'variavel' });
  put('transactions', { id: 'g-t3', description: 'Jantar', amount: 96, category: 'lazer', person: 'compartilhado', date: day(9), type: 'variavel' });
  put('transactions', { id: 'g-t4', description: 'Lanche', amount: 32.5, category: 'delivery', person: 'ela', date: day(10), type: 'variavel' });
  remoteMeta.set('card-g1', { id: 'card-g1', bank: 'nubank', last4: '1234', owner: 'compartilhado', limit: 1500 });
  remoteMeta.set('cx-g1', { id: 'cx-g1', cardId: 'card-g1', description: 'Streaming', amount: 39.9, date: day(7), category: 'lazer' });
}

function enterGuest() {
  resetLocalData();
  guest = true; session = null; activePerson = 'ele'; gate = 'ok'; cloud.loaded = true; activeView = 'overview';
  seedGuestData(); rebuildState(); render();
  showToast('Modo convidado: tudo aqui é só para testar e nada é salvo.');
}

async function enterApp() {
  try {
    const { data, error } = await sb.rpc('my_person');
    if (error) throw error;
    solo = !data;
    activePerson = data || 'ele';
    if (solo) {
      const mail = (session && session.user && session.user.email) || '';
      const base = mail.split('@')[0] || 'Eu';
      const made = await sb.rpc('get_or_create_workspace', { p_name: base.charAt(0).toUpperCase() + base.slice(1) });
      if (made.error || !made.data) throw (made.error || new Error('sem orçamento'));
      wsId = made.data;
      const mem = await sb.from('workspace_members').select('person,name,email,last_enter,last_seen');
      if (mem.error) throw mem.error;
      setMembers(mem.data);
      const mine = wsMembers.find((m) => m.email && mail && m.email.toLowerCase() === mail.toLowerCase());
      if (mine) activePerson = mine.person;
    }
    gate = 'ok';
    if (session && session.user && session.user.email) saveAccount(session.user.email, solo ? null : data);
    rebuildState(); render(); startCloud(); registerEntry();
  } catch {
    gate = 'error'; render();
  }
}

async function signOutApp() {
  if (guest) { guest = false; resetLocalData(); activePerson = null; gate = 'login'; loginError = ''; render(); return; }
  if (cloud.pending > 0) { showToast('Espere terminar de salvar antes de sair.'); return; }
  await logEvent('Saiu do app');
  stopCloud();
  try { await sb.auth.signOut(); } catch { /* sessão local limpa abaixo */ }
  session = null; activePerson = null; solo = false; wsId = null; wsMembers = []; resetLocalData(); gate = 'login'; loginError = ''; loginMode = 'login'; loginNotice = ''; render();
}

async function boot() {
  render();
  if (!sb) { gate = 'error'; render(); return; }
  try {
    const { data } = await sb.auth.getSession();
    session = data.session;
  } catch { session = null; }
  window.addEventListener('online', () => { if (gate === 'ok') reloadAll(); });
  window.addEventListener('offline', () => { if (gate === 'ok') { cloud.stalled = true; updateSyncBadge(); } });
  document.addEventListener('visibilitychange', () => {
    if (gate !== 'ok') return;
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); touchPresence({ last_seen: new Date(hiddenAt).toISOString() }); }
    else { reloadAll(); if (hiddenAt && Date.now() - hiddenAt > 5 * 60 * 1000) registerEntry(); hiddenAt = 0; }
  });
  if (!session) { gate = 'login'; render(); return; }
  await enterApp();
}

const personNote = 'O login de cada pessoa é criado por quem administra o projeto. Quem não estiver cadastrado não entra.';
let peerList = [];
let presenceDocs = {};
let logEntries = [];
let openLogFor = null;
let hiddenAt = 0;

function logEvent(text) {
  if (guest) { logEntries = [{ at: Date.now(), person: activePerson, text: String(text).slice(0, 200) }, ...logEntries].slice(0, 300); return Promise.resolve(); }
  if (!sb || gate !== 'ok' || !activePerson) return Promise.resolve();
  if (solo) return sb.from('user_log').insert({ workspace_id: wsId, person: activePerson, text: String(text).slice(0, 200) }).then(() => {}, () => {});
  return sb.from('activity_log').insert({ person: activePerson, text: String(text).slice(0, 200) }).then(() => {}, () => {});
}

function touchPresence(fields) {
  if (guest || !sb || gate !== 'ok' || !activePerson) return;
  if (solo) { sb.from('workspace_members').update(fields).eq('person', activePerson).then(() => {}, () => {}); return; }
  sb.from('presence').upsert({ person: activePerson, ...fields }, { onConflict: 'person' }).then(() => {}, () => {});
}

function registerEntry() {
  if (!activePerson) return;
  const now = new Date().toISOString();
  touchPresence({ last_enter: now, last_seen: now });
  logEvent('Entrou no app');
}

async function loadPeopleData() {
  if (solo) {
    const [mem, log] = await Promise.all([
      sb.from('workspace_members').select('person,name,email,last_enter,last_seen'),
      sb.from('user_log').select('at,person,text').order('at', { ascending: false }).limit(300)
    ]);
    if (!mem.error) setMembers(mem.data);
    if (!log.error) logEntries = log.data.map((row) => ({ at: Date.parse(row.at), person: row.person || 'ele', text: row.text }));
    return;
  }
  const [presence, log] = await Promise.all([
    sb.from('presence').select('person,last_enter,last_seen'),
    sb.from('activity_log').select('at,person,text').order('at', { ascending: false }).limit(300)
  ]);
  if (!presence.error) { presenceDocs = {}; presence.data.forEach((row) => { presenceDocs[row.person] = { lastEnter: Date.parse(row.last_enter), lastSeen: Date.parse(row.last_seen) }; }); }
  if (!log.error) logEntries = log.data.map((row) => ({ at: Date.parse(row.at), person: row.person, text: row.text }));
}

function setMembers(rows) {
  wsMembers = (rows || []).map((r) => ({ person: r.person, name: r.name, email: r.email }));
  presenceDocs = {};
  (rows || []).forEach((r) => { presenceDocs[r.person] = { lastEnter: Date.parse(r.last_enter), lastSeen: Date.parse(r.last_seen) }; });
}

function onMemberChange() { loadPeopleData().then(refreshPeopleView, () => {}); }

function onPresenceChange(payload) {
  const row = payload.new;
  if (!row || !row.person) return;
  presenceDocs[row.person] = { lastEnter: Date.parse(row.last_enter), lastSeen: Date.parse(row.last_seen) };
  refreshPeopleView();
}

function onLogInsert(payload) {
  const row = payload.new;
  if (!row) return;
  logEntries = [{ at: Date.parse(row.at), person: row.person || 'ele', text: row.text }, ...logEntries].slice(0, 300);
  refreshPeopleView();
}

function refreshPeopleView() { if (gate === 'ok' && activePerson && (activeView === 'people' || activeView === 'log')) scheduleRender(); }

function isOnline(person) {
  if (person === activePerson) return true;
  if (!channel) return false;
  const stateNow = channel.presenceState();
  return Object.entries(stateNow).some(([key, metas]) => key !== channelKey && metas.some((meta) => meta.person === person));
}

function formatWhen(ms) {
  if (!Number.isFinite(ms)) return '';
  const date = new Date(ms); const now = new Date();
  const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const startOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((startOf(now) - startOf(date)) / 86400000);
  if (days === 0) return `hoje às ${time}`;
  if (days === 1) return `ontem às ${time}`;
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')} às ${time}`;
}

const SKIP_FIELDS = ['id', 'createdBy', 'kind', 'salaryPeriod', 'at'];
const FIELD_LABELS = { description: 'descrição', detail: 'detalhe', amount: 'valor', date: 'data', category: 'categoria', person: 'responsável', type: 'tipo', name: 'nome', caption: 'descrição', saved: 'guardado', target: 'meta', day: 'dia', done: 'pago', bank: 'banco', last4: 'final', limit: 'limite', owner: 'titular', total: 'parcelas', startMonth: 'início', closeDay: 'dia de fechamento', dueDay: 'dia de vencimento', invoiceMonth: 'fatura' };

function describeRecord(col, record) {
  const name = record.description || record.name || '';
  const value = col === 'goals' ? record.saved : record.amount;
  let label = { incomes: 'receita', transactions: 'lançamento', payments: 'pagamento', goals: 'meta' }[col] || 'registro';
  if (col === 'incomes' && record.kind === 'adjustment') label = 'entrada de ajuste';
  if (col === 'transactions' && record.category === 'ajuste') label = 'baixa de ajuste';
  const extra = col === 'transactions' && categoryMeta[record.category] && record.category !== 'ajuste' ? ` · ${categoryMeta[record.category].label}` : '';
  return `${label}${name ? ` “${String(name).slice(0, 40)}”` : ''}${Number.isFinite(Number(value)) ? ` (${money(value)}${extra})` : ''}`;
}

function formatField(field, value) {
  if (value === undefined || value === null || value === '') return '—';
  if (['amount', 'saved', 'target', 'limit'].includes(field)) return money(value);
  if (field === 'bank') return bankLabel(value);
  if (field === 'owner') return personLabel(value);
  if (field === 'category') return (categoryMeta[value] || {}).label || String(value);
  if (field === 'person') return personLabel(value);
  if (field === 'date') return formatDate(value);
  if (field === 'done') return value ? 'sim' : 'não';
  return String(value).slice(0, 30);
}

function diffRecords(oldRec, newRec) {
  const keys = new Set([...Object.keys(oldRec), ...Object.keys(newRec)]);
  const parts = [];
  for (const key of keys) {
    if (SKIP_FIELDS.includes(key)) continue;
    if (JSON.stringify(oldRec[key]) === JSON.stringify(newRec[key])) continue;
    parts.push(`${FIELD_LABELS[key] || key} ${formatField(key, oldRec[key])} → ${formatField(key, newRec[key])}`);
  }
  return parts.join('; ');
}

function describeOp(key, kind, before, after) {
  const [col] = key.split('/');
  const pick = (map) => (map.get(key) ? JSON.parse(map.get(key)) : null);
  if (key === 'meta/limits') {
    const oldLim = pick(before) || {}; const newLim = pick(after) || {};
    const parts = ['ele', 'ela'].filter((who) => oldLim[who] !== newLim[who]).map((who) => `${personLabel(who)} ${money(oldLim[who] ?? 0)} → ${money(newLim[who] ?? 0)}`);
    return `Alterou os limites pessoais${parts.length ? `: ${parts.join('; ')}` : ''}`;
  }
  const cardRef = (cardId) => { const raw = after.get(`meta/${cardId}`) || before.get(`meta/${cardId}`); const c = raw ? JSON.parse(raw) : null; return c ? `${bankLabel(c.bank)} •••• ${c.last4}` : 'cartão'; };
  if (key.startsWith('meta/inst-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    const base = `parcelado “${String(rec.description || '').slice(0, 30)}” no cartão ${cardRef(rec.cardId)} (${money(rec.amount)} por mês, ${rec.total}x)`;
    if (kind === 'edit') {
      const old = pick(before) || {};
      const changes = diffRecords({ ...old, overrides: undefined }, { ...rec, overrides: undefined });
      const oo = old.overrides || {}; const no = rec.overrides || {};
      const parcels = [...new Set([...Object.keys(oo), ...Object.keys(no)])].sort().filter((m) => oo[m] !== no[m]).map((m) => `parcela de ${m.slice(5)}/${m.slice(0, 4)} ${money(oo[m] !== undefined ? oo[m] : rec.amount)} → ${money(no[m] !== undefined ? no[m] : rec.amount)}`).join('; ');
      const all = [changes, parcels].filter(Boolean).join('; ');
      return `Editou ${base}${all ? `: ${all}` : ''}`;
    }
    return `${kind === 'delete' ? 'Removeu' : 'Adicionou'} ${base}`;
  }
  if (key.startsWith('meta/cat-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    return `${kind === 'delete' ? 'Removeu' : kind === 'edit' ? 'Mudou o ícone da' : 'Criou a'} categoria ${String(rec.label || '').slice(0, 30)}`;
  }
  if (key.startsWith('meta/bank-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    if (kind === 'edit') return `Atualizou a conexão bancária ${String(rec.name || '').slice(0, 40)}`;
    return `${kind === 'delete' ? 'Removeu' : 'Conectou'} a conta bancária ${String(rec.name || '').slice(0, 40)}`;
  }
  if (key.startsWith('meta/card-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    if (kind === 'edit') {
      const old = pick(before) || {};
      const changes = diffRecords({ ...old, paid: undefined }, { ...rec, paid: undefined });
      const po = old.paid || {}; const pn = rec.paid || {};
      const pays = [...new Set([...Object.keys(po), ...Object.keys(pn)])].sort().filter((m) => JSON.stringify(po[m]) !== JSON.stringify(pn[m])).map((m) => pn[m] ? `marcou a fatura de ${m.slice(5)}/${m.slice(0, 4)} como paga (${money(pn[m].amount)})` : `desmarcou o pagamento da fatura de ${m.slice(5)}/${m.slice(0, 4)}`).join('; ');
      const all = [changes, pays].filter(Boolean).join('; ');
      return `Editou cartão ${bankLabel(rec.bank)} •••• ${rec.last4}${all ? `: ${all}` : ''}`;
    }
    return `${kind === 'delete' ? 'Removeu' : 'Adicionou'} cartão ${bankLabel(rec.bank)} •••• ${rec.last4}`;
  }
  if (key.startsWith('meta/cx-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    if (kind === 'edit') { const prev = pick(before) || {}; return `Mudou a fatura de “${String(rec.description || '').slice(0, 40)}” (${money(rec.amount)}) no cartão ${cardRef(rec.cardId)}: ${monthTitle(String(prev.invoiceMonth || prev.date || '').slice(0, 7))} → ${monthTitle(String(rec.invoiceMonth || rec.date || '').slice(0, 7))}`; }
    if (rec.kind === 'adjustment') return `${kind === 'delete' ? 'Removeu' : 'Adicionou'} ajuste de fatura no cartão ${cardRef(rec.cardId)}: ${signedMoney(Number(rec.amount))}`;
    return `${kind === 'delete' ? 'Removeu' : 'Adicionou'} gasto no cartão ${cardRef(rec.cardId)}: “${String(rec.description || '').slice(0, 40)}” (${money(rec.amount)})`;
  }
  if (key.startsWith('meta/dep-')) {
    const rec = pick(kind === 'delete' ? before : after) || {};
    const where = { reserva: ['da Reserva', 'na Reserva'], meta: ['da Meta', 'na Meta'] }[rec.bucket] || ['do Investimento', 'no Investimento'];
    if (rec.kind === 'rendimento') return kind === 'delete' ? `Removeu rendimento de ${money(rec.amount)} ${where[0]}` : `Adicionou rendimento de ${money(rec.amount)} ${where[1]}`;
    if (rec.kind === 'ajuste') return kind === 'delete' ? `Removeu ajuste de ${signedMoney(Number(rec.amount))} ${where[0]}` : `Ajustou o valor atual ${where[0]}: ${signedMoney(Number(rec.amount))}`;
    return kind === 'delete' ? `Removeu ${money(rec.amount)} ${where[0]}` : `Adicionou ${money(rec.amount)} ${where[1]}`;
  }
  const record = pick(kind === 'delete' ? before : after) || {};
  if (kind === 'edit') {
    const changes = diffRecords(pick(before) || {}, record);
    return `Editou ${describeRecord(col, record)}${changes ? `: ${changes}` : ''}`;
  }
  return `${kind === 'add' ? 'Adicionou' : 'Removeu'} ${describeRecord(col, record)}`;
}

function logChanges(ops, before, after) {
  if (!ops.length) return;
  if (ops.length > 8) {
    const count = (kind) => ops.filter((op) => op[1] === kind).length;
    logEvent(`${ops.length} alterações de uma vez: ${count('add')} novas, ${count('edit')} editadas, ${count('delete')} removidas`);
    return;
  }
  for (const [key, kind] of ops) logEvent(describeOp(key, kind, before, after));
}

function renderPeople() {
  const shown = solo ? wsMembers.map((m) => m.person) : ['ele', 'ela'];
  const cards = shown.map((person) => {
    const online = isOnline(person);
    const doc = presenceDocs[person] || {};
    const status = online ? (person === 'ela' ? 'Conectada' : 'Conectado') : 'Offline';
    const when = online ? (person === activePerson ? 'você está aqui agora' : 'usando o app agora') : (Number.isFinite(doc.lastEnter) ? `última vez que entrou: ${formatWhen(doc.lastEnter)}` : 'ainda não entrou');
    const entries = logEntries.filter((entry) => entry.person === person).slice(0, 30);
    const logHtml = openLogFor === person ? `<div class="log-list" aria-label="Registro de ${escapeHtml(personLabel(person))}">${entries.length ? entries.map((entry) => `<div class="log-item"><span class="log-when">${escapeHtml(formatWhen(entry.at))}</span><span class="log-text">${escapeHtml(entry.text)}</span></div>`).join('') : '<p class="helper-note">Nenhuma atividade registrada ainda.</p>'}</div>` : '';
    const own = person === activePerson ? `<button class="secondary-button" data-people-password>Trocar senha</button><button class="secondary-button" data-people-signout>Sair</button>` : '';
    return `<section class="panel people-card"><div class="person-top"><span class="avatar" style="${avatarStyle(person)}">${personInitials(person)}</span><div class="people-name"><p class="person-name">${personLabel(person)}${person === activePerson ? ' (você)' : ''}</p><p class="person-desc">${escapeHtml(when)}</p></div><span class="sync-badge" data-person-badge data-state="${online ? 'online' : 'offline-person'}">${status}</span></div>
      <div class="modal-actions people-actions"><button class="secondary-button" data-people-log="${person}" aria-expanded="${openLogFor === person}">${openLogFor === person ? 'Ocultar registro' : 'Ver registro'}</button><button class="secondary-button" data-people-share="${person}">${icons.upload} Compartilhar</button>${own}</div>${logHtml}</section>`;
  }).join('');
  const bank = (!solo && !guest) ? renderBankPanel() : '';
  const add = solo && wsMembers.length < 2 && activePerson === 'ele' ? `<button class="form-submit" type="button" data-add-person>Adicionar pessoa</button>` : '';
  return `<section class="view"><div class="month-row"><div><h1>Pessoas</h1></div></div>${cards}${bank}${add}</section>`;
}

let selectedCardId = null;

const BANKS = {
  nubank: { label: 'Nubank', c1: '#8a05be', c2: '#5b0a86', fg: '#ffffff' },
  itau: { label: 'Itaú', c1: '#ff7a00', c2: '#d45a00', fg: '#ffffff' },
  bradesco: { label: 'Bradesco', c1: '#e0143c', c2: '#a50d2b', fg: '#ffffff' },
  santander: { label: 'Santander', c1: '#ec0000', c2: '#b30000', fg: '#ffffff' },
  bb: { label: 'Banco do Brasil', c1: '#fcdf1c', c2: '#e0b800', fg: '#0b2a6b' },
  caixa: { label: 'Caixa', c1: '#0a7ac2', c2: '#06568a', fg: '#ffffff' },
  inter: { label: 'Inter', c1: '#ff8a1a', c2: '#e05a00', fg: '#ffffff' },
  c6: { label: 'C6 Bank', c1: '#3a3a3a', c2: '#161616', fg: '#ffffff' },
  picpay: { label: 'PicPay', c1: '#21c25e', c2: '#0f8f3f', fg: '#ffffff' },
  mercadopago: { label: 'Mercado Pago', c1: '#1ab0ee', c2: '#0a7fb8', fg: '#ffffff' },
  xp: { label: 'XP', c1: '#2b2b2b', c2: '#0d0d0d', fg: '#f2c14e' },
  btg: { label: 'BTG Pactual', c1: '#10305a', c2: '#071a33', fg: '#ffffff' },
  neon: { label: 'Neon', c1: '#18d6d6', c2: '#0a9b9b', fg: '#06292b' },
  outro: { label: 'Outro banco', c1: '#5a5a5a', c2: '#2e2e2e', fg: '#ffffff' }
};
function bankOf(key) { return BANKS[key] || BANKS.outro; }
function bankLabel(key) { return bankOf(key).label; }

function monthIndex(key) { const [year, month] = String(key).split('-').map(Number); return year * 12 + month - 1; }
function monthKeyFromIndex(index) { return `${Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')}`; }
function instAmountIn(inst, key) { const o = inst.overrides && inst.overrides[key]; return Number.isFinite(Number(o)) && o !== null && o !== undefined && Number(o) > 0 ? Number(o) : Number(inst.amount); }
function instRemainingTotal(inst) { let sum = 0; const from = monthIndex(inst.startMonth) + installmentElapsed(inst); const to = monthIndex(inst.startMonth) + Number(inst.total) - 1; for (let i = from; i <= to; i += 1) sum += instAmountIn(inst, monthKeyFromIndex(i)); return sum; }
function installmentActiveIn(inst, key) { const diff = monthIndex(key) - monthIndex(inst.startMonth); return diff >= 0 && diff < Number(inst.total); }
function installmentElapsed(inst) { const diff = monthIndex(currentMonthKey()) - monthIndex(inst.startMonth); return Math.max(0, Math.min(Number(inst.total), diff || 0)); }
function installmentRemaining(inst) { return Number(inst.total) - installmentElapsed(inst); }
function cardLimit(card) { const value = Number(card && card.limit); return Number.isFinite(value) && value > 0 ? value : 0; }
function cardInstallments(cardId) { return (state.installments || []).filter((inst) => inst.cardId === cardId && Number(inst.total) > 0 && Number(inst.amount) > 0 && /^\d{4}-\d{2}$/.test(inst.startMonth)); }

// Em qual fatura (mês do pagamento) cai um gasto: escolha manual > ajuste (data do ajuste) > regra de fechamento/vencimento do cartão > mês da compra.
function invoiceMonthOf(exp) {
  if (/^\d{4}-\d{2}$/.test(String(exp.invoiceMonth || ''))) return exp.invoiceMonth;
  const month = String(exp.date).slice(0, 7);
  if (exp.kind === 'adjustment') return month;
  const card = (state.cards || []).find((item) => item.id === exp.cardId);
  const close = Number(card && card.closeDay); const due = Number(card && card.dueDay);
  if (!close || !due) return month;
  const day = Number(String(exp.date).slice(8, 10));
  let shift = day > close ? 1 : 0;
  if (due <= close) shift += 1;
  return monthKeyFromIndex(monthIndex(month) + shift);
}
function parseDay(value) { const text = String(value == null ? '' : value).trim(); if (!text) return 0; const n = Number(text); return Number.isInteger(n) && n >= 1 && n <= 31 ? n : NaN; }

// Fatura do mês = gastos avulsos do mês + parcelas que caem naquele mês (+ ajustes).
function cardTotal(cardId, monthKey) {
  const single = (state.cardExpenses || []).filter((exp) => exp.cardId === cardId && invoiceMonthOf(exp) === monthKey).reduce((sum, exp) => sum + Number(exp.amount), 0);
  const parcels = cardInstallments(cardId).filter((inst) => installmentActiveIn(inst, monthKey)).reduce((sum, inst) => sum + instAmountIn(inst, monthKey), 0);
  return toCents(single + parcels);
}

// Limite usado = tudo o que ainda vai ser cobrado: parcelas restantes + gastos do mês atual em diante.
function cardUsed(cardId, ignoreInstId = null) {
  const current = currentMonthKey();
  const single = (state.cardExpenses || []).filter((exp) => exp.cardId === cardId && invoiceMonthOf(exp) >= current).reduce((sum, exp) => sum + Number(exp.amount), 0);
  const parcels = cardInstallments(cardId).filter((inst) => inst.id !== ignoreInstId).reduce((sum, inst) => sum + instRemainingTotal(inst), 0);
  return toCents(single + parcels);
}

function limitProblem(card, extra, ignoreInstId = null) {
  const limit = cardLimit(card);
  if (!limit) return '';
  const used = cardUsed(card.id, ignoreInstId);
  if (used + extra > limit + 0.001) return `Passa do limite: o cartão tem ${money(limit)}, ${money(used)} já comprometidos e ${money(Math.max(0, limit - used))} disponíveis. Isso soma ${money(extra)}.`;
  return '';
}

function renderCards() {
  const cards = state.cards || [];
  const selected = cards.find((card) => card.id === selectedCardId) || cards[0] || null;
  const monthExpenses = selected ? (state.cardExpenses || []).filter((exp) => exp.cardId === selected.id && invoiceMonthOf(exp) === selectedMonth).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))) : [];
  const allInvoices = toCents(cards.reduce((sum, card) => sum + cardTotal(card.id, selectedMonth), 0));
  const tiles = cards.map((card) => {
    const bank = bankOf(card.bank);
    const limit = cardLimit(card); const used = cardUsed(card.id); const over = limit && used > limit;
    const limitLine = limit ? `<span class="bank-limit"><small>Limite ${money(limit)} · usado ${money(used)} · disponível ${money(Math.max(0, limit - used))}</small><span class="bank-limit-bar"><i style="width:${Math.min(100, Math.round(used / limit * 100))}%${over ? ';background:#ff4d4d' : ''}"></i></span></span>` : '<span class="bank-limit"><small>Sem limite definido</small></span>';
    return `<button class="bank-card${selected && selected.id === card.id ? ' selected' : ''}" type="button" data-card-select="${escapeHtml(card.id)}" style="--c1:${bank.c1};--c2:${bank.c2};--fg:${bank.fg}" aria-label="Cartão ${escapeHtml(bank.label)} final ${escapeHtml(card.last4)}">
      <span class="bank-card-top"><strong class="bank-name">${escapeHtml(bank.label)}</strong><span class="bank-chip"></span></span>
      <span class="bank-number">•••• •••• •••• ${escapeHtml(String(card.last4).slice(0, 4))}</span>
      ${limitLine}
      <span class="bank-card-bottom"><span><small>Titular</small><b>${escapeHtml(personLabel(card.owner) === 'Casal' ? 'Casal' : personLabel(card.owner).split(' ')[0])}</b></span><span class="bank-invoice"><small>Fatura de ${monthTitle(selectedMonth)}</small><b>${money(cardTotal(card.id, selectedMonth))}</b></span></span>
    </button>`;
  }).join('');
  const parcelRows = selected ? cardInstallments(selected.id).filter((inst) => installmentActiveIn(inst, selectedMonth)).map((inst) => `<div class="transaction-item">${iconFor('outros')}<div class="transaction-main"><div class="transaction-title"><span>${escapeHtml(inst.description)}</span></div><div class="transaction-meta"><span>Parcela ${monthIndex(selectedMonth) - monthIndex(inst.startMonth) + 1} de ${inst.total}</span><span>•</span><span>${inst.overrides && inst.overrides[selectedMonth] ? 'valor ajustado' : 'parcelado'}</span></div></div><button class="link-button" data-parcel-edit="${escapeHtml(inst.id)}">alterar valor</button><span class="transaction-amount amount-out">${money(instAmountIn(inst, selectedMonth))}</span></div>`).join('') : '';
  const expenseRows = parcelRows + monthExpenses.map((exp) => `<div class="transaction-item">${iconFor(exp.category)}<div class="transaction-main"><div class="transaction-title"><span>${escapeHtml(exp.description)}</span></div><div class="transaction-meta"><span>${exp.kind === 'adjustment' ? 'Ajuste de fatura' : escapeHtml((categoryMeta[exp.category] || categoryMeta.outros).label)}</span><span>•</span><span>${exp.kind === 'adjustment' ? 'ajustado em ' : 'compra em '}${formatDate(exp.date)}</span>${exp.createdBy ? `<span>•</span><span>${escapeHtml(personLabel(exp.createdBy).split(' ')[0])}</span>` : ''}</div></div><span class="transaction-amount ${Number(exp.amount) < 0 ? 'amount-in' : 'amount-out'}">${exp.kind === 'adjustment' ? signedMoney(Number(exp.amount)) : money(exp.amount)}</span>${exp.kind === 'adjustment' ? '' : `<button class="transaction-delete" data-cardexp-move="${escapeHtml(exp.id)}" aria-label="Mudar a fatura deste gasto">${icons.calendar}</button>`}<button class="transaction-delete" data-cardexp-delete="${escapeHtml(exp.id)}" aria-label="Remover gasto do cartão">${icons.trash}</button></div>`).join('');
  let installmentPanel = '';
  if (selected) {
    const list = cardInstallments(selected.id);
    const rows = list.map((inst) => {
      const remaining = installmentRemaining(inst);
      const end = monthKeyFromIndex(monthIndex(inst.startMonth) + Number(inst.total) - 1);
      return `<div class="salary-row"><div><strong>${escapeHtml(inst.description)}</strong><small>${money(inst.amount)} por mês · ${remaining ? `${remaining} ${remaining === 1 ? 'parcela restante' : 'parcelas restantes'} · termina em ${monthTitle(end)}` : 'quitado'}${remaining ? ` · ${money(instRemainingTotal(inst))} a pagar` : ''}</small></div><button class="link-button" data-inst-edit="${escapeHtml(inst.id)}">editar</button><button class="link-button" data-inst-delete="${escapeHtml(inst.id)}">remover</button></div>`;
    }).join('');
    const startIdx = monthIndex(currentMonthKey());
    const upcoming = [];
    for (let i = 0; i < 24; i += 1) { const key = monthKeyFromIndex(startIdx + i); const sum = toCents(list.filter((inst) => installmentActiveIn(inst, key)).reduce((total, inst) => total + instAmountIn(inst, key), 0)); if (sum > 0) upcoming.push([key, sum]); }
    const projection = upcoming.length ? `<p class="panel-kicker" style="margin:14px 0 6px">Quanto vem das parcelas em cada mês</p>${upcoming.map(([key, sum]) => `<div class="recon-row"><span>${monthTitle(key)}</span><span class="recon-value amount-out">${money(sum)}</span></div>`).join('')}` : '';
    installmentPanel = `<section class="form-card" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Parcelados no ${escapeHtml(bankLabel(selected.bank))} •••• ${escapeHtml(selected.last4)}</h2></div>${icons.plus}</div>
      <div class="salary-list">${rows || '<p class="helper-note">Nenhum parcelado neste cartão.</p>'}</div>${projection}
      <form id="inst-form" style="margin-top:14px">
        <div class="field"><label for="inst-description">O que está parcelado?</label><input id="inst-description" name="description" maxlength="120" placeholder="Ex.: celular, geladeira" required /></div>
        <div class="form-row"><div class="field"><label for="inst-amount">Valor por mês</label><input id="inst-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0,00" required /></div><div class="field"><label for="inst-count">Parcelas restantes</label><input id="inst-count" name="count" type="number" min="1" max="120" step="1" inputmode="numeric" placeholder="6" required /></div></div>
        <button class="form-submit" type="submit">Adicionar parcelado</button>
        <button class="secondary-button" type="button" data-inst-plan style="margin-top:8px;width:100%">Parcelas com valores diferentes</button>
      </form></section>`;
  }
  const detail = selected ? `<section class="form-card" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Gasto no ${escapeHtml(bankLabel(selected.bank))} •••• ${escapeHtml(selected.last4)}</h2></div>${icons.plus}</div>
      <form id="cardexp-form">
        <div class="field"><label for="cx-description">O que foi?</label><input id="cx-description" name="description" maxlength="120" placeholder="Ex.: mercado, assinatura" required /></div>
        <div class="form-row"><div class="field"><label for="cx-amount">Valor</label><input id="cx-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0,00" required /></div><div class="field"><label for="cx-date">Data</label><input id="cx-date" name="date" type="date" value="${defaultDateForMonth()}" required /></div></div>
        <div class="field"><label for="cx-invoice">Fatura que paga (opcional)</label><input id="cx-invoice" name="invoiceMonth" type="month" /></div>
        <div class="field"><label for="cx-category">Categoria</label><select id="cx-category" name="category">${categoryChoices().map(([key, meta]) => `<option value="${key}" ${key === 'outros' ? 'selected' : ''}>${meta.label}</option>`).join('')}</select></div>
        <div class="field" data-newcat><label for="cx-new-category">Nome da nova categoria (opcional)</label><input id="cx-new-category" name="newCategory" maxlength="30" placeholder="Ex.: Presentes" autocomplete="off" /><input type="hidden" name="newCategoryIcon" value="" />${iconPickerHtml()}</div>
        <button class="form-submit" type="submit">Adicionar gasto no cartão</button>
      </form></section>
    ${installmentPanel}
    <section class="panel" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Fatura de ${monthTitle(selectedMonth)}</h2><p class="panel-kicker">${escapeHtml(bankLabel(selected.bank))} •••• ${escapeHtml(selected.last4)} · ${money(cardTotal(selected.id, selectedMonth))}</p></div><span><button class="link-button" data-card-edit="${escapeHtml(selected.id)}">editar cartão</button> <button class="link-button" data-card-delete="${escapeHtml(selected.id)}">remover</button></span></div><button class="soft-button" type="button" data-invoice-adjust="${escapeHtml(selected.id)}" style="margin:4px 0 10px">${icons.sliders} Alterar valor da fatura</button><div class="transaction-list">${expenseRows || '<p class="helper-note">Nada na fatura deste mês.</p>'}</div></section>` : '';
  return `<div class="view">${renderMonthHeader('Cartões')}
    <section class="metric-grid">
      ${metricCard('Faturas do mês', allInvoices, 'soma de todos os cartões', 'wallet', '#ff6b6b', true)}
      ${metricCard('Cartões', cards.length, 'cadastrados', 'target', '#7aa2f7', true).replace(/R\$\s?[\d.,]+/, String(cards.length))}
    </section>
    <div class="bank-grid">${tiles || '<p class="helper-note">Nenhum cartão ainda. Adicione o primeiro abaixo.</p>'}</div>
    ${detail}
    <section class="form-card"><div class="panel-heading"><div><h2 class="panel-title">Adicionar cartão</h2></div>${icons.plus}</div>
      <form id="card-form">
        <div class="form-row"><div class="field"><label for="card-bank">Banco</label><select id="card-bank" name="bank">${Object.entries(BANKS).map(([key, bank]) => `<option value="${key}">${bank.label}</option>`).join('')}</select></div><div class="field"><label for="card-last4">Últimos 4 dígitos</label><input id="card-last4" name="last4" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="1234" required /></div></div>
        <div class="form-row"><div class="field"><label for="card-limit">Limite do cartão (opcional)</label><input id="card-limit" name="limit" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Ex.: 500,00" /></div><div class="field"><label for="card-owner">Titular</label><select id="card-owner" name="owner">${['compartilhado', 'ele', 'ela'].map((key) => `<option value="${key}" ${key === activePerson ? 'selected' : ''}>${personLabel(key)}</option>`).join('')}</select></div></div>
        <div class="form-row"><div class="field"><label for="card-close">Fatura fecha no dia</label><input id="card-close" name="closeDay" type="number" min="1" max="31" step="1" inputmode="numeric" placeholder="Ex.: 28" value="" /></div><div class="field"><label for="card-due">Fatura vence no dia</label><input id="card-due" name="dueDay" type="number" min="1" max="31" step="1" inputmode="numeric" placeholder="Ex.: 5" value="" /></div></div>
        <button class="form-submit" type="submit">Adicionar cartão</button>
      </form></section></div>`;
}

function parseLimit(value) {
  const text = String(value ?? '').trim();
  if (!text) return 0;
  const number = Math.round(Number(text) * 100) / 100;
  return Number.isFinite(number) && number >= 0 && number <= 1000000000 ? number : NaN;
}

function addCard(formData) {
  if (!activePerson) return;
  const bank = formData.get('bank'); const last4 = String(formData.get('last4') || '').trim(); const owner = formData.get('owner'); const limit = parseLimit(formData.get('limit')); const closeDay = parseDay(formData.get('closeDay')); const dueDay = parseDay(formData.get('dueDay'));
  if (!Object.hasOwn(BANKS, bank) || !/^\d{4}$/.test(last4) || !['compartilhado', 'ele', 'ela'].includes(owner) || Number.isNaN(limit) || Number.isNaN(closeDay) || Number.isNaN(dueDay) || (closeDay && !dueDay) || (dueDay && !closeDay)) { showToast('Confira o banco, os 4 últimos dígitos, o limite e os dias de fechamento e vencimento (os dois juntos).'); return; }
  const card = { id: newRecordId('card'), bank, last4, owner, limit, closeDay, dueDay, createdBy: activePerson };
  state.cards = [...(state.cards || []), card]; selectedCardId = card.id;
  persist(); render(); showToast(`Cartão ${bankLabel(bank)} •••• ${last4} adicionado.`);
}

function openCardModal(cardId) {
  const card = (state.cards || []).find((item) => item.id === cardId);
  if (!card || !activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="cardedit-title">
    <div class="modal-head"><div><h2 class="modal-title" id="cardedit-title">Editar cartão</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="cardedit-form">
      <div class="form-row"><div class="field"><label for="ce-bank">Banco</label><select id="ce-bank" name="bank">${Object.entries(BANKS).map(([key, bank]) => `<option value="${key}" ${key === card.bank ? 'selected' : ''}>${bank.label}</option>`).join('')}</select></div><div class="field"><label for="ce-last4">Últimos 4 dígitos</label><input id="ce-last4" name="last4" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" value="${escapeHtml(card.last4)}" required /></div></div>
      <div class="form-row"><div class="field"><label for="ce-limit">Limite (R$)</label><input id="ce-limit" name="limit" type="number" min="0" step="0.01" inputmode="decimal" value="${cardLimit(card) || ''}" placeholder="sem limite" /></div><div class="field"><label for="ce-owner">Titular</label><select id="ce-owner" name="owner">${['compartilhado', 'ele', 'ela'].map((key) => `<option value="${key}" ${key === card.owner ? 'selected' : ''}>${personLabel(key)}</option>`).join('')}</select></div></div>
      <div class="form-row"><div class="field"><label for="ce-close">Fatura fecha no dia</label><input id="ce-close" name="closeDay" type="number" min="1" max="31" step="1" inputmode="numeric" placeholder="Ex.: 28" value="${card.closeDay || ''}" /></div><div class="field"><label for="ce-due">Fatura vence no dia</label><input id="ce-due" name="dueDay" type="number" min="1" max="31" step="1" inputmode="numeric" placeholder="Ex.: 5" value="${card.dueDay || ''}" /></div></div>
      <p class="helper-note" id="ce-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#cardedit-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const bank = form.get('bank'); const last4 = String(form.get('last4') || '').trim(); const owner = form.get('owner'); const limit = parseLimit(form.get('limit')); const closeDay = parseDay(form.get('closeDay')); const dueDay = parseDay(form.get('dueDay'));
    const error = backdrop.querySelector('#ce-error');
    if (!Object.hasOwn(BANKS, bank) || !/^\d{4}$/.test(last4) || !['compartilhado', 'ele', 'ela'].includes(owner) || Number.isNaN(limit) || Number.isNaN(closeDay) || Number.isNaN(dueDay) || (closeDay && !dueDay) || (dueDay && !closeDay)) { error.textContent = 'Confira o banco, os 4 últimos dígitos, o limite e os dias (fechamento e vencimento juntos).'; return; }
    const used = cardUsed(card.id);
    if (limit && used > limit + 0.001) { error.textContent = `O limite não pode ser menor que o já comprometido (${money(used)}).`; return; }
    state.cards = state.cards.map((item) => (item.id === card.id ? { ...item, bank, last4, owner, limit, closeDay, dueDay } : item));
    persist(); render(); close(); showToast('Cartão atualizado.');
  });
}

function addCardExpense(formData) {
  if (!activePerson) return;
  const card = (state.cards || []).find((item) => item.id === (selectedCardId || (state.cards[0] || {}).id));
  if (!card) return;
  const description = String(formData.get('description') || '').trim().slice(0, 120);
  const amount = Math.round(Number(formData.get('amount')) * 100) / 100;
  const date = formData.get('date'); const category = formData.get('category');
  if (!description || !Number.isFinite(amount) || amount <= 0 || amount > 100000000 || !isValidRecordDate(date) || !Object.hasOwn(categoryMeta, category) || category === 'ajuste') { showToast('Confira a descrição, o valor e a data.'); return; }
  const manual = String(formData.get('invoiceMonth') || '');
  if (manual && !/^\d{4}-\d{2}$/.test(manual)) { showToast('Confira o mês da fatura.'); return; }
  const record = { id: newRecordId('cx'), cardId: card.id, description, amount, date, category, createdBy: activePerson };
  if (manual) record.invoiceMonth = manual;
  const targetMonth = invoiceMonthOf(record);
  if (targetMonth >= currentMonthKey()) { const problem = limitProblem(card, amount); if (problem) { showToast(problem); return; } }
  record.category = resolveCategory(category, formData.get('newCategory'), formData.get('newCategoryIcon'));
  state.cardExpenses = [...(state.cardExpenses || []), record];
  selectedMonth = targetMonth; selectedCardId = card.id;
  persist(); render(); showToast(`${money(amount)} na fatura ${bankLabel(card.bank)} •••• ${card.last4} de ${monthTitle(selectedMonth)}: ${money(cardTotal(card.id, selectedMonth))}.`);
}

function selectedCard() { return (state.cards || []).find((item) => item.id === (selectedCardId || (state.cards[0] || {}).id)); }

function addInstallment(formData) {
  const card = selectedCard();
  if (!activePerson || !card) return;
  const description = String(formData.get('description') || '').trim().slice(0, 120);
  const amount = Math.round(Number(formData.get('amount')) * 100) / 100;
  const count = Math.round(Number(formData.get('count')));
  if (!description || !Number.isFinite(amount) || amount <= 0 || amount > 100000000 || !Number.isInteger(count) || count < 1 || count > 120) { showToast('Confira a descrição, o valor por mês e as parcelas.'); return; }
  const problem = limitProblem(card, amount * count);
  if (problem) { showToast(`${count} parcelas de ${money(amount)} somam ${money(amount * count)}. ${problem}`); return; }
  state.installments = [...(state.installments || []), { id: newRecordId('inst'), cardId: card.id, description, amount, startMonth: currentMonthKey(), total: count, createdBy: activePerson }];
  persist(); render(); showToast(`Parcelado adicionado: ${count} × ${money(amount)}.`);
}

function openInstallmentPlanModal() {
  const card = selectedCard();
  if (!card || !activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="plan-title">
    <div class="modal-head"><div><h2 class="modal-title" id="plan-title">Parcelado com valores diferentes</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="plan-form">
      <div class="field"><label for="plan-description">O que está parcelado?</label><input id="plan-description" maxlength="120" placeholder="Ex.: celular, geladeira" required /></div>
      <div class="form-row"><div class="field"><label for="plan-total">Valor total</label><input id="plan-total" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0,00" required /></div><div class="field"><label for="plan-count">Parcelas</label><input id="plan-count" type="number" min="1" max="60" step="1" inputmode="numeric" placeholder="6" required /></div></div>
      <div class="field"><label for="plan-start">Primeira parcela em</label><input id="plan-start" type="month" value="${currentMonthKey()}" required /></div>
      <div id="plan-rows"></div>
      <p class="helper-note" id="plan-sum" role="status"></p>
      <p class="form-error" id="plan-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Adicionar parcelado</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const q = (id) => backdrop.querySelector(id);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  const cents = (v) => Math.round(Number(v) * 100);
  const inputs = () => [...backdrop.querySelectorAll('.plan-parcel')];
  const sumNow = () => inputs().reduce((acc, el) => acc + (Number.isFinite(cents(el.value)) ? cents(el.value) : 0), 0);
  const updateSum = () => {
    const total = cents(q('#plan-total').value);
    if (!inputs().length || !Number.isFinite(total) || total <= 0) { q('#plan-sum').textContent = ''; return true; }
    const diff = total - sumNow();
    q('#plan-sum').textContent = diff === 0 ? `Soma das parcelas: ${money(total / 100)} ✓` : `Soma das parcelas: ${money(sumNow() / 100)} · ${diff > 0 ? 'faltam' : 'sobram'} ${money(Math.abs(diff) / 100)}`;
    return diff === 0;
  };
  const split = () => {
    const total = cents(q('#plan-total').value); const count = Math.round(Number(q('#plan-count').value));
    if (!Number.isFinite(total) || total <= 0 || !Number.isInteger(count) || count < 1 || count > 60) { q('#plan-rows').innerHTML = ''; updateSum(); return; }
    const base = Math.floor(total / count); const extra = total - base * count;
    const start = /^\d{4}-\d{2}$/.test(q('#plan-start').value) ? q('#plan-start').value : currentMonthKey();
    q('#plan-rows').innerHTML = Array.from({ length: count }, (_, i) => `<div class="field"><label for="plan-p${i}">Parcela ${i + 1} de ${count} · ${monthTitle(monthKeyFromIndex(monthIndex(start) + i))}</label><input class="plan-parcel" id="plan-p${i}" type="number" min="0.01" step="0.01" inputmode="decimal" value="${((base + (i < extra ? 1 : 0)) / 100).toFixed(2)}" required /></div>`).join('');
    inputs().forEach((el) => el.addEventListener('input', updateSum));
    updateSum();
  };
  ['#plan-total', '#plan-count', '#plan-start'].forEach((id) => q(id).addEventListener('input', split));
  q('#plan-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const error = q('#plan-error');
    const description = q('#plan-description').value.trim().slice(0, 120);
    const total = cents(q('#plan-total').value); const count = inputs().length;
    const start = q('#plan-start').value;
    if (!description || !Number.isFinite(total) || total <= 0 || !count || !/^\d{4}-\d{2}$/.test(start)) { error.textContent = 'Confira a descrição, o valor total, as parcelas e o mês.'; return; }
    const values = inputs().map((el) => cents(el.value));
    if (values.some((v) => !Number.isFinite(v) || v <= 0)) { error.textContent = 'Todas as parcelas precisam ter valor maior que zero.'; return; }
    if (!updateSum()) { error.textContent = 'A soma das parcelas precisa ser igual ao valor total.'; return; }
    const startIdx = monthIndex(start);
    const dec = { id: newRecordId('inst'), cardId: card.id, description, amount: values[0] / 100, startMonth: start, total: count, createdBy: activePerson };
    const overrides = {};
    values.forEach((v, i) => { if (v !== values[0]) overrides[monthKeyFromIndex(startIdx + i)] = v / 100; });
    if (Object.keys(overrides).length) dec.overrides = overrides;
    const problem = limitProblem(card, instRemainingTotal(dec));
    if (problem) { error.textContent = problem; return; }
    state.installments = [...(state.installments || []), dec];
    persist(); render(); close(); showToast(`Parcelado adicionado: ${count} parcelas, total ${money(total / 100)}.`);
  });
  q('#plan-description').focus();
}

function openParcelModal(instId) {
  const inst = (state.installments || []).find((item) => item.id === instId);
  if (!inst || !activePerson || !installmentActiveIn(inst, selectedMonth)) return;
  const n = monthIndex(selectedMonth) - monthIndex(inst.startMonth) + 1;
  const current = instAmountIn(inst, selectedMonth);
  const adjusted = !!(inst.overrides && inst.overrides[selectedMonth]);
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="parcel-title">
    <div class="modal-head"><div><h2 class="modal-title" id="parcel-title">Parcela ${n} de ${inst.total}</h2><p class="panel-kicker">${escapeHtml(inst.description)} · ${monthTitle(selectedMonth)}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="parcel-form">
      <div class="field"><label for="parcel-amount">Valor desta parcela</label><input id="parcel-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" value="${current.toFixed(2)}" required /></div>
      <p class="helper-note" id="parcel-error" role="alert"></p>
      <div class="modal-actions">${adjusted ? '<button class="secondary-button" type="button" id="parcel-reset">Voltar ao valor normal</button>' : ''}<button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  const save = (value) => {
    state.installments = state.installments.map((item) => {
      if (item.id !== inst.id) return item;
      const overrides = { ...(item.overrides || {}) };
      if (value === null || value === Number(item.amount)) delete overrides[selectedMonth]; else overrides[selectedMonth] = value;
      const next = { ...item, overrides };
      if (!Object.keys(overrides).length) delete next.overrides;
      return next;
    });
    persist(); render(); close(); showToast('Parcela atualizada.');
  };
  const reset = backdrop.querySelector('#parcel-reset');
  if (reset) reset.addEventListener('click', () => save(null));
  backdrop.querySelector('#parcel-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Math.round(Number(new FormData(event.target).get('amount')) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0 || amount > 100000000) { backdrop.querySelector('#parcel-error').textContent = 'Informe um valor válido.'; return; }
    save(amount);
  });
  backdrop.querySelector('#parcel-amount').focus();
}

function openInstallmentModal(instId) {
  const inst = (state.installments || []).find((item) => item.id === instId);
  const card = inst && (state.cards || []).find((item) => item.id === inst.cardId);
  if (!inst || !card || !activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="instedit-title">
    <div class="modal-head"><div><h2 class="modal-title" id="instedit-title">Editar parcelado</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="instedit-form">
      <div class="field"><label for="ie-description">Descrição</label><input id="ie-description" name="description" maxlength="120" value="${escapeHtml(inst.description)}" required /></div>
      <div class="form-row"><div class="field"><label for="ie-amount">Valor por mês</label><input id="ie-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" value="${Number(inst.amount).toFixed(2)}" required /></div><div class="field"><label for="ie-count">Parcelas restantes</label><input id="ie-count" name="count" type="number" min="1" max="120" step="1" inputmode="numeric" value="${Math.max(1, installmentRemaining(inst))}" required /></div></div>
      <p class="helper-note" id="ie-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#instedit-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const description = String(form.get('description') || '').trim().slice(0, 120);
    const amount = Math.round(Number(form.get('amount')) * 100) / 100;
    const count = Math.round(Number(form.get('count')));
    const error = backdrop.querySelector('#ie-error');
    if (!description || !Number.isFinite(amount) || amount <= 0 || amount > 100000000 || !Number.isInteger(count) || count < 1 || count > 120) { error.textContent = 'Confira a descrição, o valor por mês e as parcelas.'; return; }
    const problem = limitProblem(card, amount * count, inst.id);
    if (problem) { error.textContent = `${count} parcelas de ${money(amount)} somam ${money(amount * count)}. ${problem}`; return; }
    const elapsed = installmentElapsed(inst);
    if (elapsed === 0) {
      state.installments = state.installments.map((item) => (item.id === inst.id ? { ...item, description, amount, total: count } : item));
    } else if (amount === Number(inst.amount)) {
      state.installments = state.installments.map((item) => (item.id === inst.id ? { ...item, description, total: elapsed + count } : item));
    } else {
      const fresh = { id: newRecordId('inst'), cardId: card.id, description, amount, startMonth: currentMonthKey(), total: count, createdBy: activePerson };
      state.installments = [...state.installments.map((item) => (item.id === inst.id ? { ...item, total: elapsed } : item)), fresh];
    }
    persist(); render(); close(); showToast('Parcelado atualizado.');
  });
}

function deleteInstallment(id) {
  const inst = (state.installments || []).find((item) => item.id === id);
  if (!inst) return;
  askConfirm(`Remover o parcelado “${inst.description}”?`, 'Remover', () => { state.installments = state.installments.filter((item) => item.id !== id); persist(); render(); showToast('Parcelado removido.'); }, 'Ele some de todas as faturas, inclusive das já passadas.');
}

function applyInvoiceAdjustment(card, target) {
  if (!activePerson || !Number.isFinite(target)) return false;
  const diff = Math.round((target - cardTotal(card.id, selectedMonth)) * 100) / 100;
  if (diff === 0) { showToast('A fatura já está com esse valor.'); return true; }
  state.cardExpenses = [...(state.cardExpenses || []), { id: newRecordId('cx'), cardId: card.id, description: 'Ajuste da fatura', amount: diff, date: defaultDateForMonth(), invoiceMonth: selectedMonth, category: 'ajuste', kind: 'adjustment', createdBy: activePerson }];
  persist(); render();
  showToast(`Ajuste de ${signedMoney(diff)} na fatura ${bankLabel(card.bank)} •••• ${card.last4}.`);
  return true;
}

function openInvoiceModal(cardId) {
  const card = (state.cards || []).find((item) => item.id === cardId);
  if (!card || !activePerson) return;
  const current = cardTotal(card.id, selectedMonth);
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="invoice-title">
    <div class="modal-head"><div><h2 class="modal-title" id="invoice-title">Alterar valor da fatura</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="invoice-form">
      <div class="field"><label for="invoice-value">Quanto é a fatura de verdade?</label><input id="invoice-value" name="value" type="number" inputmode="decimal" step="0.01" value="${current.toFixed(2)}" required /></div>
      <p class="helper-note" id="invoice-preview"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Ajustar</button></div>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  const input = backdrop.querySelector('#invoice-value');
  const preview = backdrop.querySelector('#invoice-preview');
  const update = () => {
    const diff = Math.round((Number(input.value) - current) * 100) / 100;
    preview.textContent = !Number.isFinite(diff) || input.value === '' ? '' : diff === 0 ? 'Sem diferença.' : `Diferença de ${signedMoney(diff)}: entra como ajuste de fatura, com a data do ajuste.`;
  };
  input.addEventListener('input', update); update();
  backdrop.querySelector('#invoice-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (applyInvoiceAdjustment(card, Number(input.value))) close();
  });
  input.focus(); input.select();
}

function openMoveInvoiceModal(id) {
  const exp = (state.cardExpenses || []).find((item) => item.id === id);
  if (!exp || !activePerson) return;
  const current = invoiceMonthOf(exp);
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="mv-title">
    <div class="modal-head"><div><h2 class="modal-title" id="mv-title">Em que fatura paga?</h2><p class="panel-kicker">${escapeHtml(exp.description)} · ${money(exp.amount)} · compra em ${formatDate(exp.date)}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="mv-form">
      <div class="field"><label for="mv-month">Mês da fatura (quando vence)</label><input id="mv-month" name="month" type="month" value="${current}" required /></div>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#mv-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const month = String(new FormData(event.target).get('month') || '');
    if (!/^\d{4}-\d{2}$/.test(month)) return;
    if (month === current) { close(); return; }
    const card = (state.cards || []).find((item) => item.id === exp.cardId);
    if (card && month >= current && current < currentMonthKey()) { const problem = limitProblem(card, Number(exp.amount)); if (problem) { showToast(problem); return; } }
    state.cardExpenses = state.cardExpenses.map((item) => (item.id === id ? { ...item, invoiceMonth: month } : item));
    selectedMonth = month;
    persist(); render(); close(); showToast(`Movido para a fatura de ${monthTitle(month)}.`);
  });
}

function deleteCardExpense(id) {
  const exp = (state.cardExpenses || []).find((item) => item.id === id);
  if (!exp) return;
  askConfirm(`Remover ${money(exp.amount)} (${exp.description})?`, 'Remover', () => { state.cardExpenses = state.cardExpenses.filter((item) => item.id !== id); persist(); render(); showToast('Gasto removido da fatura.'); });
}

function deleteCard(id) {
  const card = (state.cards || []).find((item) => item.id === id);
  if (!card) return;
  const count = (state.cardExpenses || []).filter((exp) => exp.cardId === id).length + (state.installments || []).filter((inst) => inst.cardId === id).length;
  askConfirm(`Remover o cartão ${bankLabel(card.bank)} •••• ${card.last4}?`, 'Remover cartão', () => {
    state.cards = state.cards.filter((item) => item.id !== id);
    state.cardExpenses = state.cardExpenses.filter((exp) => exp.cardId !== id);
    state.installments = (state.installments || []).filter((inst) => inst.cardId !== id);
    if (selectedCardId === id) selectedCardId = null;
    persist(); render(); showToast('Cartão removido.');
  }, count ? `Os ${count} lançamento(s) deste cartão (gastos e parcelados) também serão removidos.` : '');
}

let logFilter = 'todos';

function renderLog() {
  const entries = logEntries.filter((entry) => logFilter === 'todos' || entry.person === logFilter);
  const chips = [['todos', 'Tudo'], ['ele', personLabel('ele').split(' ')[0]], ['ela', personLabel('ela').split(' ')[0]]].map(([key, label]) => `<button class="filter-chip ${logFilter === key ? 'active' : ''}" data-log-filter="${key}">${label}</button>`).join('');
  const tone = (text) => /^Removeu/.test(text) ? 'bad' : /^Adicionou/.test(text) ? 'good' : /^(Editou|Alterou|Trocou|Importou|\d+ alterações)/.test(text) ? 'warn' : 'muted';
  const rows = entries.map((entry) => `<div class="log-entry" data-tone="${tone(entry.text)}"><span class="avatar" style="${avatarStyle(entry.person)}">${personInitials(entry.person)}</span><div class="log-entry-main"><p class="log-entry-text">${escapeHtml(entry.text)}</p><p class="log-entry-meta">${escapeHtml(personLabel(entry.person))} · ${escapeHtml(formatWhen(entry.at))}</p></div></div>`).join('');
  return `<section class="view"><div class="month-row"><div><p class="eyebrow">tudo o que foi feito, e por quem</p><h1>Log</h1></div></div>
    <div class="transaction-toolbar"><div class="filter-row">${chips}</div></div>
    <section class="panel log-panel">${rows || '<p class="helper-note">Nenhuma ação registrada ainda.</p>'}</section></section>`;
}

function siteLink() { return `${location.origin}${location.pathname}`; }

function openShareModal(person) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="share-title">
    <div class="modal-head"><div><h2 class="modal-title" id="share-title"></h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <div class="field"><label for="share-link">Link do orçamento</label><input id="share-link" readonly /></div>
    <p class="helper-note"></p>
    <div class="modal-actions"><button class="secondary-button" type="button" data-copy>Copiar link</button><button class="form-submit" type="button" data-native-share>Enviar link</button></div>
  </section>`;
  backdrop.querySelector('#share-title').textContent = `Compartilhar com ${personLabel(person)}`;
  backdrop.querySelector('#share-link').value = siteLink();
  backdrop.querySelector('.helper-note').textContent = `Abra o link e entre com o e-mail e a senha de ${personLabel(person)}. ${personNote}`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('[data-copy]').addEventListener('click', async () => {
    const input = backdrop.querySelector('#share-link');
    try { await navigator.clipboard.writeText(input.value); showToast('Link copiado.'); } catch { input.focus(); input.select(); showToast('Selecione o link e copie.'); }
  });
  const nativeButton = backdrop.querySelector('[data-native-share]');
  if (!navigator.share) nativeButton.hidden = true;
  nativeButton.addEventListener('click', () => { navigator.share({ title: 'Finanças', text: 'Finanças: abra o link e entre com seu e-mail e senha.', url: siteLink() }).catch(() => {}); });
}

// ---------- Contas bancárias (Open Finance via Meu Pluggy) ----------
function renderBankPanel() {
  const items = state.bankItems || [];
  const blocks = ['ele', 'ela'].map((person) => {
    const mine = person === activePerson;
    const own = items.filter((item) => (item.connectedBy === 'ela' ? 'ela' : 'ele') === person);
    const rows = own.map((item) => `<div class="payment-row"><div class="payment-info"><strong>${escapeHtml(item.name || 'Banco')}</strong><span>conectado</span></div><button class="link-button" data-bank-sync="${escapeHtml(item.id)}">Ver e atualizar</button>${mine ? `<button class="link-button" data-bank-remove="${escapeHtml(item.id)}">remover</button>` : ''}</div>`).join('');
    const buttons = mine ? `<div class="modal-actions people-actions"><button class="form-submit" type="button" data-bank-connect>Conectar meu banco</button><button class="secondary-button" type="button" data-bank-existing>Já conectei no Pluggy</button></div>` : (own.length ? '' : '<p class="person-desc">nenhuma conta conectada ainda</p>');
    return `<div class="bank-person"><p class="panel-kicker">Contas de ${escapeHtml(personLabel(person).split(' ')[0])}${mine ? ' (você)' : ''}</p>${rows ? `<div class="payment-list">${rows}</div>` : ''}${buttons}</div>`;
  }).join('');
  return `<section class="panel people-card"><div class="panel-heading"><div><h2 class="panel-title">Contas bancárias</h2></div></div>${blocks}</section>`;
}

async function callPluggy(body) {
  const res = await sb.functions.invoke('pluggy', { body });
  if (res.error) {
    let detail = '';
    try { const ctx = res.error.context; if (ctx && typeof ctx.json === 'function') { const j = await ctx.json(); detail = j && j.error ? String(j.error) : ''; if (!detail && ctx.status === 404) detail = 'função não encontrada'; if (!detail && ctx.status) detail = `erro ${ctx.status}`; } } catch { /* sem detalhe */ }
    const failure = new Error(detail || (res.error.name === 'FunctionsFetchError' ? 'função não encontrada ou sem conexão' : 'erro desconhecido'));
    throw failure;
  }
  if (res.data && res.data.error) throw new Error(res.data.error);
  return res.data;
}

function loadPluggyScript() {
  if (window.PluggyConnect) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = 'https://cdn.pluggy.ai/pluggy-connect/v2.7.0/pluggy-connect.js';
    el.onload = () => resolve(); el.onerror = () => reject(new Error('script'));
    document.head.appendChild(el);
  });
}

async function connectBank() {
  if (!activePerson || solo || guest) return;
  showToast('Abrindo a conexão...');
  try {
    const { accessToken } = await callPluggy({ action: 'token' });
    await loadPluggyScript();
    const widget = new window.PluggyConnect({
      connectToken: accessToken,
      includeSandbox: false,
      onSuccess: (data) => { const item = data && data.item; if (item && item.id) addBankItem(item.id, (item.connector && item.connector.name) || 'Banco'); },
      onError: () => showToast('Não foi possível conectar agora.')
    });
    await widget.init();
  } catch (failure) {
    showToast(`Não foi possível conectar: ${failure.message}`);
  }
}

function addBankItem(itemId, name) {
  if ((state.bankItems || []).some((item) => item.itemId === itemId)) { const found = state.bankItems.find((item) => item.itemId === itemId); openBankReview(found.id); return; }
  const item = { id: newRecordId('bank'), itemId, name: String(name || 'Banco').slice(0, 60), connectedBy: activePerson, ignored: [] };
  state.bankItems = [...(state.bankItems || []), item];
  persist(); render(); showToast(`${item.name} salvo em Contas de ${personLabel(activePerson).split(' ')[0]}.`); openBankReview(item.id);
}

function removeBankItem(id) {
  const item = (state.bankItems || []).find((x) => x.id === id);
  if (!item) return;
  askConfirm(`Remover a conexão “${item.name}” do app? Os lançamentos já importados continuam.`, 'Remover', () => { state.bankItems = state.bankItems.filter((x) => x.id !== id); persist(); render(); showToast('Conexão removida.'); });
}

function openBankExistingModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="bx-title">
    <div class="modal-head"><div><h2 class="modal-title" id="bx-title">Item já conectado</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="bx-form">
      <div class="field"><label for="bx-name">Nome do banco</label><input id="bx-name" maxlength="60" placeholder="Ex.: Nubank" required /></div>
      <div class="field"><label for="bx-id">ID do item (do painel da Pluggy)</label><input id="bx-id" maxlength="40" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" autocomplete="off" required /></div>
      <p class="form-error" id="bx-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Adicionar</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#bx-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = backdrop.querySelector('#bx-id').value.trim(); const name = backdrop.querySelector('#bx-name').value.trim();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) { backdrop.querySelector('#bx-error').textContent = 'O ID do item tem 36 caracteres, como 123e4567-e89b-12d3-a456-426614174000.'; return; }
    close(); addBankItem(id, name);
  });
}

const BANK_CATEGORY_RULES = [
  [/mercado|supermerc|atacad|assai|carrefour|hortifruti|padaria/i, 'mercado'],
  [/ifood|rappi|delivery|restaur|lanchon|pizz|burger|lanche/i, 'delivery'],
  [/uber|99 ?pop|posto|combust|ipiranga|shell|estaciona|pedagio/i, 'locomocao'],
  [/netflix|spotify|cinema|disney|prime video|hbo|steam|bar /i, 'lazer'],
  [/pet|racao|veterin/i, 'animal'],
  [/vivo|claro|tim |oi |internet|telefon/i, 'internet'],
  [/aluguel|condominio|energia|enel|cpfl|sabesp|agua|luz/i, 'moradia']
];
function guessBankCategory(text) { const hit = BANK_CATEGORY_RULES.find(([re]) => re.test(text)); return hit ? hit[1] : 'outros'; }
function isCardBillPayment(t) { return /pagamento (de )?fatura|pgto fatura|fatura (do )?cart|pagamento cart|credit card payment/i.test(`${t.description || ''} ${t.category || ''}`); }

async function openBankReview(bankId) {
  const bank = (state.bankItems || []).find((x) => x.id === bankId);
  if (!bank || !activePerson) return;
  showToast('Buscando lançamentos do banco...');
  let data;
  try { data = await callPluggy({ action: 'sync', itemId: bank.itemId, days: 45 }); } catch (failure) { showToast(`Conexão salva, mas não foi possível buscar: ${failure.message}`); return; }
  const known = new Set([...state.transactions, ...state.incomes].map((x) => x.pluggyId).filter(Boolean));
  const ignored = new Set(bank.ignored || []);
  const pending = (data.transactions || []).filter((t) => t && t.id && !known.has(t.id) && !ignored.has(t.id) && /^\d{4}-\d{2}-\d{2}/.test(String(t.date)) && Number.isFinite(Number(t.amount)) && Number(t.amount) !== 0);
  const billPayments = pending.filter(isCardBillPayment).length;
  const list = pending.filter((t) => !isCardBillPayment(t)).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 150).map((t) => {
    const income = t.type === 'CREDIT'; const amount = Math.round(Math.abs(Number(t.amount)) * 100) / 100; const date = String(t.date).slice(0, 10);
    const dup = (income ? state.incomes : state.transactions).some((x) => Math.abs(Number(x.amount) - amount) < 0.005 && Math.abs(Date.parse(x.date) - Date.parse(date)) <= 86400000);
    return { id: t.id, income, amount, date, description: String(t.description || 'Lançamento').slice(0, 120), category: guessBankCategory(t.description || ''), dup };
  });
  const owner = bank.connectedBy === 'ela' ? 'ela' : 'ele';
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const accountsHtml = (data.accounts || []).filter((a) => a && a.type === 'BANK').map((a) => `<div class="recon-row"><span>${escapeHtml(String(a.name || 'Conta').slice(0, 40))}</span><span class="recon-value">${Number.isFinite(Number(a.balance)) ? money(Number(a.balance)) : ''}</span></div>`).join('');
  const catOptions = categoryChoices().map(([key, meta]) => `<option value="${key}">${escapeHtml(meta.label)}</option>`).join('');
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="br-title">
    <div class="modal-head"><div><h2 class="modal-title" id="br-title">${escapeHtml(bank.name)}</h2><p class="panel-kicker">${list.length ? `${list.length} para revisar${billPayments ? ` · ${billPayments} pagamento(s) de fatura ignorado(s)` : ''}` : 'Nada novo para revisar'}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    ${accountsHtml}
    ${list.length ? `<div class="field"><label for="br-person">Responsável pelos gastos</label><select id="br-person"><option value="${owner}">${escapeHtml(personLabel(owner))}</option><option value="${owner === 'ele' ? 'ela' : 'ele'}">${escapeHtml(personLabel(owner === 'ele' ? 'ela' : 'ele'))}</option><option value="compartilhado">Casal</option></select></div>
    <div class="bank-review">${list.map((row, i) => `<div class="bank-row" data-i="${i}"><label class="bank-check"><input type="checkbox" class="br-on" ${row.dup ? '' : (row.income ? '' : 'checked')} /><span><strong>${escapeHtml(row.description)}</strong><small>${formatDate(row.date)}${row.dup ? ' · parece já lançado' : ''}${row.income ? ' · entrada' : ''}</small></span></label><span class="${row.income ? 'amount-in' : 'amount-out'}">${money(row.amount)}</span>${row.income ? '' : `<select class="br-cat" aria-label="Categoria">${catOptions.replace(`value="${row.category}"`, `value="${row.category}" selected`)}</select>`}</div>`).join('')}</div>` : ''}
    <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Fechar</button>${list.length ? '<button class="secondary-button" type="button" id="br-ignore">Ignorar não marcados</button><button class="form-submit" type="button" id="br-import">Importar marcados</button>' : ''}</div></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  if (!list.length) return;
  const rowsOf = () => [...backdrop.querySelectorAll('.bank-row')].map((el) => ({ el, row: list[Number(el.dataset.i)], on: el.querySelector('.br-on').checked }));
  backdrop.querySelector('#br-ignore').addEventListener('click', () => {
    const ids = rowsOf().filter((r) => !r.on).map((r) => r.row.id);
    if (!ids.length) { showToast('Nada desmarcado.'); return; }
    state.bankItems = state.bankItems.map((x) => (x.id === bank.id ? { ...x, ignored: [...(x.ignored || []), ...ids].slice(-1000) } : x));
    persist(); render(); close(); showToast(`${ids.length} ignorado(s).`);
  });
  backdrop.querySelector('#br-import').addEventListener('click', () => {
    const person = backdrop.querySelector('#br-person').value;
    const chosen = rowsOf().filter((r) => r.on);
    if (!chosen.length) { showToast('Marque pelo menos um.'); return; }
    let spent = 0; let earned = 0;
    for (const { el, row } of chosen) {
      if (row.income) {
        state.incomes.push({ id: newRecordId('income'), description: row.description, amount: row.amount, date: row.date, person, createdBy: activePerson, kind: 'extra', pluggyId: row.id });
        earned += row.amount;
      } else {
        const category = el.querySelector('.br-cat').value;
        state.transactions.push({ id: newRecordId('tx'), description: row.description, amount: row.amount, category: Object.hasOwn(categoryMeta, category) ? category : 'outros', person: category === 'pessoal' ? activePerson : person, date: row.date, type: category === 'pessoal' ? 'pessoal' : 'variavel', createdBy: activePerson, pluggyId: row.id });
        spent += row.amount;
      }
    }
    persist(); render(); close();
    showToast(`Importado: ${chosen.length} lançamento(s)${spent ? ` · gastos ${money(spent)}` : ''}${earned ? ` · entradas ${money(earned)}` : ''}.`);
  });
}

function openAddPersonModal() {
  let mode = 'register';
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const draw = () => {
    backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="add-title">
    <div class="modal-head"><div><h2 class="modal-title" id="add-title">Adicionar pessoa</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <div class="modal-actions"><button class="${mode === 'register' ? 'form-submit' : 'secondary-button'}" type="button" data-add-mode="register">Cadastrar</button><button class="${mode === 'login' ? 'form-submit' : 'secondary-button'}" type="button" data-add-mode="login">Entrar</button></div>
    <form id="add-form">
      <div class="field"><label for="add-name">Nome</label><input id="add-name" type="text" maxlength="60" autocomplete="off" required /></div>
      <div class="field"><label for="add-email">E-mail</label><input id="add-email" type="email" autocomplete="off" required /></div>
      <div class="field"><label for="add-pass">Senha</label><input id="add-pass" type="password" minlength="8" autocomplete="new-password" required /></div>
      ${mode === 'register' ? '<div class="field"><label for="add-pass2">Repita a senha</label><input id="add-pass2" type="password" minlength="8" autocomplete="new-password" required /></div>' : ''}
      <p class="form-error" id="add-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit" id="add-submit">${mode === 'register' ? 'Cadastrar e adicionar' : 'Entrar e adicionar'}</button></div>
    </form></section>`;
    backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => backdrop.remove()));
    backdrop.querySelectorAll('[data-add-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.addMode; draw(); }));
    backdrop.querySelector('#add-form').addEventListener('submit', submit);
  };
  const submit = async (event) => {
    event.preventDefault();
    const q = (id) => backdrop.querySelector(id);
    const error = q('#add-error'); const btn = q('#add-submit');
    const name = q('#add-name').value.trim(); const email = q('#add-email').value.trim(); const pass = q('#add-pass').value;
    if (!name || !email) { error.textContent = 'Preencha nome e e-mail.'; return; }
    if (pass.length < 8) { error.textContent = 'A senha precisa ter pelo menos 8 caracteres.'; return; }
    if (mode === 'register' && pass !== q('#add-pass2').value) { error.textContent = 'As duas senhas não são iguais.'; return; }
    error.textContent = ''; btn.disabled = true;
    let sb2 = null;
    try {
      const inv = await sb.rpc('create_invite');
      if (inv.error || !inv.data) throw inv.error || new Error('convite');
      sb2 = window.supabase.createClient(window.CASAL_CONFIG.url, window.CASAL_CONFIG.key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'casal-parceiro' } });
      let res = mode === 'register' ? await sb2.auth.signUp({ email, password: pass }) : await sb2.auth.signInWithPassword({ email, password: pass });
      if (res.error) { error.textContent = mode === 'register' ? 'Não foi possível cadastrar. Verifique os dados ou use "Entrar" se a conta já existe.' : 'E-mail ou senha incorretos.'; btn.disabled = false; return; }
      if (!res.data || !res.data.session) { error.textContent = 'Conta criada. Confirme o e-mail da pessoa e depois toque em "Entrar" aqui.'; btn.disabled = false; return; }
      const joined = await sb2.rpc('join_workspace', { p_code: inv.data, p_name: name });
      if (joined.error) {
        const m = String(joined.error.message || '');
        error.textContent = m.includes('partner_has_data') ? 'Essa conta já tem um orçamento próprio com lançamentos.' : m.includes('partner_in_couple') ? 'Essa conta já pertence a outro orçamento compartilhado.' : 'Não foi possível adicionar agora. Tente de novo.';
        btn.disabled = false; return;
      }
      try { await sb2.auth.signOut(); } catch { /* sessão não persistida */ }
      await loadPeopleData();
      logEvent(`Adicionou ${name} ao orçamento`);
      backdrop.remove(); render(); showToast('Pessoa adicionada.');
    } catch {
      error.textContent = 'Não foi possível adicionar agora. Tente de novo.'; btn.disabled = false;
    }
  };
  document.body.appendChild(backdrop);
  draw();
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) backdrop.remove(); });
}

function openPasswordModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="password-title">
    <div class="modal-head"><div><h2 class="modal-title" id="password-title">Trocar senha</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="password-form">
      <div class="field"><label for="new-password">Nova senha</label><input id="new-password" name="password" type="password" minlength="8" autocomplete="new-password" required /></div>
      <div class="field"><label for="new-password2">Repita a nova senha</label><input id="new-password2" name="password2" type="password" minlength="8" autocomplete="new-password" required /></div>
      <p class="form-error" id="password-error" role="alert"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar senha</button></div>
    </form></section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#password-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget; const error = backdrop.querySelector('#password-error');
    const first = form.querySelector('#new-password').value; const second = form.querySelector('#new-password2').value;
    if (first.length < 8) { error.textContent = 'A senha precisa ter pelo menos 8 caracteres.'; return; }
    if (first !== second) { error.textContent = 'As duas senhas não são iguais.'; return; }
    const { error: failure } = await sb.auth.updateUser({ password: first });
    if (failure) { error.textContent = 'Não foi possível trocar a senha agora. Tente sair e entrar de novo.'; return; }
    logEvent('Trocou a senha'); close(); showToast('Senha alterada.');
  });
  backdrop.querySelector('#new-password').focus();
}

function renderLoading() {
  document.querySelector('#app').innerHTML = `<main class="loading-screen" role="status" aria-live="polite" aria-label="Verificando conta">
    <div class="loader"><span class="loader-ring"></span><span class="loader-ring loader-ring-2"></span><img src="logo-192.png" alt="" /></div>
    <p class="loader-text">Verificando conta<span class="loader-dots"><i>.</i><i>.</i><i>.</i></span></p></main>`;
}

function renderGate(title, text) {
  document.querySelector('#app').innerHTML = `<main class="profile-screen"><section class="profile-panel" aria-labelledby="gate-title">
    <div class="profile-brand brand"><div class="brand-mark"><img src="logo-64.png" alt="" /></div><p class="brand-name">casal finanças</p></div>
    <h1 id="gate-title">${escapeHtml(title)}</h1><p class="profile-intro">${escapeHtml(text)}</p></section></main>`;
}

function askConfirm(message, yesLabel, onYes, detail = '') {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
    <div class="modal-head"><div><h2 class="modal-title" id="confirm-title"></h2>${detail ? '<p class="panel-kicker confirm-detail"></p>' : ''}</div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="button" data-confirm-yes></button></div>
  </section>`;
  backdrop.querySelector('#confirm-title').textContent = message;
  if (detail) backdrop.querySelector('.confirm-detail').textContent = detail;
  backdrop.querySelector('[data-confirm-yes]').textContent = yesLabel;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('[data-confirm-yes]').addEventListener('click', () => { close(); onYes(); });
}

function text(value, max = 160) { return String(value ?? '').slice(0, max); }
function validNumber(value) { return typeof value === 'number' && Number.isFinite(value); }

const importShapes = {
  incomes: (r) => validNumber(r.amount) && isValidRecordDate(r.date) ? { id: r.id, description: text(r.description, 120), amount: r.amount, date: r.date, ...(['ele', 'ela', 'compartilhado'].includes(r.person) ? { person: r.person } : {}), ...(['ele', 'ela'].includes(r.createdBy) ? { createdBy: r.createdBy } : {}), ...(['salary', 'adjustment'].includes(r.kind) ? { kind: r.kind } : {}), ...(['dia5', 'dia20', 'outro'].includes(r.salaryPeriod) ? { salaryPeriod: r.salaryPeriod } : {}) } : null,
  transactions: (r) => validNumber(r.amount) && isValidRecordDate(r.date) && Object.hasOwn(categoryMeta, r.category) && ['fixo', 'variavel', 'pessoal'].includes(r.type) && ['ele', 'ela', 'compartilhado'].includes(r.person) ? { id: r.id, description: text(r.description, 120), amount: r.amount, category: r.category, person: r.person, date: r.date, type: r.type, ...(['ele', 'ela'].includes(r.createdBy) ? { createdBy: r.createdBy } : {}) } : null,
  payments: (r) => validNumber(r.amount) && Number.isInteger(r.day) && r.day >= 1 && r.day <= 31 ? { id: r.id, description: text(r.description, 120), detail: text(r.detail, 160), amount: r.amount, day: r.day, done: Boolean(r.done) } : null,
  goals: (r) => validNumber(r.saved) && validNumber(r.target) ? { id: r.id, name: text(r.name, 120), caption: text(r.caption, 160), saved: r.saved, target: r.target } : null
};

function planImport(imported) {
  if (!imported || typeof imported !== 'object' || !Array.isArray(imported.transactions) || typeof imported.limits !== 'object') throw new Error('Arquivo incompatível');
  const plan = { add: { incomes: [], transactions: [], payments: [], goals: [] }, same: 0, differs: 0, invalid: 0, limits: null };
  for (const col of COLLECTIONS) {
    const list = Array.isArray(imported[col]) ? imported[col] : [];
    const existing = new Map(state[col].map((record) => [record.id, JSON.stringify(record)]));
    const seen = new Set();
    for (const raw of list) {
      const valid = raw && typeof raw === 'object' && typeof raw.id === 'string' && ID_RE.test(raw.id) && raw.id !== '.' && raw.id !== '..' ? importShapes[col](raw) : null;
      if (!valid || seen.has(valid.id)) { plan.invalid += 1; continue; }
      seen.add(valid.id);
      if (existing.has(valid.id)) { if (existing.get(valid.id) === JSON.stringify(valid)) plan.same += 1; else plan.differs += 1; continue; }
      plan.add[col].push(valid);
    }
  }
  const { ele, ela } = imported.limits || {};
  if (remoteLimits === null && validNumber(ele) && validNumber(ela) && ele >= 0 && ela >= 0) plan.limits = { ele, ela };
  return plan;
}

function offerImport(plan) {
  const total = COLLECTIONS.reduce((sum, col) => sum + plan.add[col].length, 0);
  if (!total && !plan.limits) { showToast(plan.same ? 'Esses dados já estão no orçamento.' : 'Nada novo para importar.'); return; }
  const detail = `${plan.add.incomes.length} receitas, ${plan.add.transactions.length} lançamentos, ${plan.add.payments.length} pagamentos e ${plan.add.goals.length} metas serão adicionados. ${plan.same} já existem iguais, ${plan.differs} existem com outro conteúdo e não serão alterados${plan.invalid ? `, ${plan.invalid} foram ignorados por formato inválido` : ''}. Nada é apagado.`;
  askConfirm('Importar para o orçamento compartilhado?', 'Importar', () => {
    for (const col of COLLECTIONS) state[col].push(...plan.add[col]);
    if (plan.limits) state.limits = plan.limits;
    persist(); logEvent('Importou um backup'); render(); showToast('Dados importados. Aguarde Sincronizado.');
  }, detail);
}

function money(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0);
}

function compactMoney(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(Number(value) || 0);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function monthTitle(key) {
  const [year, month] = key.split('-').map(Number);
  return `${monthNames[month - 1]} de ${year}`;
}

function formatDate(date) {
  const d = new Date(`${date}T12:00:00`);
  return `${String(d.getDate()).padStart(2, '0')} ${shortMonths[d.getMonth()]}`;
}

function monthTransactions() {
  return state.transactions.filter((tx) => tx.date.startsWith(selectedMonth));
}

function monthIncome() {
  return state.incomes.filter((income) => income.date.startsWith(selectedMonth)).reduce((sum, income) => sum + Number(income.amount), 0);
}

// Valores já separados para reserva e investimento no mês: saem do saldo livre.
function monthDeposited() {
  return (state.deposits || []).filter((dep) => String(dep.date).startsWith(selectedMonth) && ['reserva', 'investimento', 'meta'].includes(dep.bucket) && !dep.kind && Number(dep.amount) > 0).reduce((sum, dep) => sum + Number(dep.amount), 0);
}

// Transporte de trabalho não entra nas estatísticas de gastos, mas sai do saldo atual.
const NON_EXPENSE_CATEGORIES = ['transporte'];
function isWorkTransport(tx) { return NON_EXPENSE_CATEGORIES.includes(tx.category); }
function isAdjustmentTx(tx) { return tx.category === 'ajuste'; }
function isBillPayment(tx) { return tx.category === 'fatura'; }
function isAdjustmentIncome(income) { return income.kind === 'adjustment'; }
function countsAsExpense(tx) { return !isWorkTransport(tx) && !isAdjustmentTx(tx) && !isBillPayment(tx); }

const toCents = (value) => Math.round(Number(value) * 100) / 100;

// Todas as contas do mês num lugar só, em centavos, para a tela sempre fechar:
// entrou − gastos − transporte de trabalho − reserva/investimento ± ajustes = livre.
function monthTotals() {
  const sum = (list, pick) => toCents(list.reduce((total, item) => total + Number(pick(item)), 0));
  const incomes = state.incomes.filter((income) => income.date.startsWith(selectedMonth));
  const txs = monthTransactions();
  const income = sum(incomes.filter((item) => !isAdjustmentIncome(item)), (item) => item.amount);
  const adjustUp = sum(incomes.filter(isAdjustmentIncome), (item) => item.amount);
  const adjustDown = sum(txs.filter(isAdjustmentTx), (item) => item.amount);
  const expenses = sum(txs.filter(countsAsExpense), (item) => item.amount);
  const work = sum(txs.filter(isWorkTransport), (item) => item.amount);
  const bills = sum(txs.filter(isBillPayment), (item) => item.amount);
  const deposited = toCents(monthDeposited());
  const adjustments = toCents(adjustUp - adjustDown);
  const available = toCents(income + adjustments - expenses - work - bills - deposited);
  return { income, adjustUp, adjustDown, adjustments, expenses, work, bills, deposited, available };
}

function monthExpenses() { return monthTotals().expenses; }
function monthWorkTransport() { return monthTotals().work; }
function monthAvailable() { return monthTotals().available; }

function isPersonalTransaction(tx) {
  return tx.type === 'pessoal' || tx.category === 'pessoal';
}

function personalTransactions(person = activePerson) {
  // Gastos individuais = tudo o que a pessoa assumiu (qualquer categoria ou tipo), sem transporte de trabalho nem ajustes.
  return monthTransactions().filter((tx) => tx.person === person && countsAsExpense(tx));
}

const ICON_CHOICES = ['tag', 'gift', 'heart', 'paw', 'coffee', 'cart', 'bag', 'car', 'moto', 'bus', 'home', 'phone', 'router', 'candy', 'book', 'plane', 'music', 'shirt', 'gamepad', 'health', 'sparkle', 'wallet', 'target', 'users'];
const ICON_GUESSES = [
  [/presente|gift|aniversario|natal/, 'gift'], [/doce|guloseima|bala|chocolate|sorvete|besteira/, 'candy'], [/pet|racao|bicho|passarinho|cachorro|gato|veterin/, 'paw'],
  [/viagem|passagem|hotel|aviao|ferias|turismo/, 'plane'], [/livro|curso|escola|faculdade|estudo|material/, 'book'],
  [/musica|show|festival|ingresso|spotify/, 'music'], [/roupa|sapato|tenis|moda|vestuario/, 'shirt'],
  [/jogo|game|steam|playstation|xbox/, 'gamepad'], [/saude|remedio|farmacia|medic|dentista|consulta|academia|exame/, 'health'],
  [/cafe|lanche|bar|restaurante|padaria|pizza|comida/, 'coffee'], [/mercado|feira|supermerc/, 'cart'],
  [/moto|scooter|capacete/, 'moto'], [/onibus|busao|metro|trem|passe/, 'bus'], [/carro|uber|gasolina|combust|estaciona/, 'car'], [/casa|aluguel|condominio|reforma|movel/, 'home'],
  [/internet|wifi|roteador|fibra|modem/, 'router'], [/celular|telefone|plano/, 'phone'], [/compra|shopping|loja|presentinho/, 'bag'], [/amor|namor|casal|date|encontro/, 'heart']
];
function guessIcon(label) { const n = normText(label); const hit = ICON_GUESSES.find(([re]) => re.test(n)); return hit ? hit[1] : 'tag'; }
function iconPickerHtml(selected = '') {
  return `<div class="icon-picker" data-iconpicker>${ICON_CHOICES.map((key) => `<button type="button" class="icon-choice${selected === key ? ' active' : ''}" data-icon="${key}" aria-label="Ícone ${key}">${icons[key]}</button>`).join('')}</div>`;
}
const CUSTOM_ACCENTS = ['#f08fd0', '#8fb4eb', '#7bd88f', '#f2c14e', '#5cc8d7', '#b8a1f5', '#e8a87c', '#34d3b0'];
let customCategoryKeys = new Set();
// Categorias criadas pelo casal entram em categoryMeta, então aparecem em todas as listas, gráficos e filtros.
function syncCustomCategories() {
  for (const key of customCategoryKeys) delete categoryMeta[key];
  customCategoryKeys = new Set();
  for (const rec of (state.customCategories || [])) {
    if (!rec || typeof rec.id !== 'string' || !rec.label || Object.hasOwn(categoryMeta, rec.id)) continue;
    let hash = 0; for (const ch of rec.id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    categoryMeta[rec.id] = { label: String(rec.label).slice(0, 30), icon: (rec.icon && Object.hasOwn(icons, rec.icon)) ? rec.icon : guessIcon(rec.label), color: '#222222', accent: CUSTOM_ACCENTS[hash % CUSTOM_ACCENTS.length], custom: true };
    customCategoryKeys.add(rec.id);
  }
}

// Se a categoria escolhida é "Outros" e o nome novo foi preenchido, cria a categoria (ou reaproveita uma com o mesmo nome).
function resolveCategory(category, rawName, rawIcon = '') {
  if (category !== 'outros') return category;
  const label = String(rawName || '').replace(/\s+/g, ' ').trim().slice(0, 30);
  if (!label) return 'outros';
  const wanted = normText(label);
  const existing = Object.keys(categoryMeta).find((key) => !['ajuste', 'fatura'].includes(key) && normText(categoryMeta[key].label) === wanted);
  if (existing) return existing;
  const rec = { id: newRecordId('cat'), label, createdBy: activePerson };
  if (ICON_CHOICES.includes(rawIcon)) rec.icon = rawIcon;
  state.customCategories = [...(state.customCategories || []), rec];
  syncCustomCategories();
  return rec.id;
}

document.addEventListener('click', (event) => {
  const btn = event.target && event.target.closest && event.target.closest('.icon-choice');
  if (!btn || !btn.closest('[data-newcat]')) return;
  const box = btn.closest('[data-newcat]'); const hidden = box.querySelector('input[name="newCategoryIcon"]');
  const was = btn.classList.contains('active');
  box.querySelectorAll('.icon-choice').forEach((b) => b.classList.remove('active'));
  if (!was) btn.classList.add('active');
  if (hidden) hidden.value = was ? '' : btn.dataset.icon;
});

document.addEventListener('change', (event) => {
  const el = event.target;
  if (!el || !el.matches || !el.matches('#category, #cx-category')) return;
  const box = el.closest('form') && el.closest('form').querySelector('[data-newcat]');
  if (box) { box.hidden = el.value !== 'outros'; if (box.hidden) { const input = box.querySelector('input'); if (input) input.value = ''; } }
});

// Categorias para os seletores: "Outros" sempre por último, depois das criadas pelo casal.
function categoryChoices(exclude = ['ajuste', 'fatura'], keep = []) {
  const entries = Object.entries(categoryMeta).filter(([key]) => !exclude.includes(key) || keep.includes(key));
  return [...entries.filter(([key]) => key !== 'outros'), ...entries.filter(([key]) => key === 'outros')];
}

function newRecordId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function personLabel(person) {
  if (solo) { const m = wsMembers.find((x) => x.person === person); return (m && m.name) || (person === 'ela' ? 'Parceiro(a)' : 'Você'); }
  if (guest) return { ele: 'Você', ela: 'Parceiro(a)' }[person] || 'Casal';
  return peopleNames[person] || 'Casal';
}

function personInitials(person) {
  return personLabel(person).split(' ').map((part) => part[0]).join('');
}

function iconFor(category) {
  const meta = categoryMeta[category] || categoryMeta.outros;
  const accent = meta.accent || '#a3a3a3';
  return `<span class="category-icon" style="background:${accent}26;color:${accent}">${icons[meta.icon]}</span>`;
}

function renderShell(content) {
  const tabs = [
    ['overview', icons.overview, 'Visão geral'],
    ['transactions', icons.list, 'Lançamentos'],
    ['personal', icons.heart, 'Pessoal'],
    ['reserves', icons.trend, 'Reservas'],
    ['cards', icons.wallet, 'Cartões'],
    ['advisor', icons.sparkle, 'Fin'],
  ];
  document.querySelector('#app').innerHTML = `
    <div class="app-shell">
      <div class="identity-strip"><span class="identity-person"><span class="avatar" style="${avatarStyle(activePerson)}">${personInitials(activePerson)}</span><span><small>Conta conectada</small><strong>${personLabel(activePerson)}</strong></span></span><span class="identity-side"><span class="sync-badge status-pill" data-state="${syncState().state}" role="status" title="Versão do site e estado da sincronização"><span class="ver">v${APP_VERSION}</span>${syncState().label}</span><button class="icon-button settings-button" data-action="refresh-app" aria-label="Atualizar o app" title="Atualizar o app">${icons.refresh}</button><button class="icon-button settings-button" data-action="settings" aria-label="Configurações">${icons.gear}</button></span></div>
      <main class="page">${emptyNotice()}${content}</main>
      <nav class="tabbar" aria-label="Navegação principal">
        ${tabs.map(([id, icon, label]) => `<button class="tab ${activeView === id ? 'active' : ''}" data-view="${id}">${icon}<span>${label}</span></button>`).join('')}
      </nav>
    </div>`;
  bindShellEvents();
}

function render() {
  if (gate === 'checking') { renderLoading(); return; }
  if (gate === 'login') { renderLogin(); return; }
  if (gate === 'denied') { renderGate('Acesso não autorizado', 'Esta conta não faz parte do orçamento do casal. Saia e entre com o e-mail cadastrado.'); return; }
  if (gate === 'error') { renderGate('Não foi possível abrir o orçamento', 'Verifique a internet e recarregue a página. Se continuar, avise quem administra o projeto.'); return; }
  if (!activePerson) { renderPersonChooser(); return; }
  if (activeView === 'overview') renderShell(renderOverview());
  if (activeView === 'transactions') renderShell(renderTransactions());
  if (activeView === 'personal') renderShell(renderPersonal());
  if (activeView === 'reserves') renderShell(renderReserves());
  if (activeView === 'advisor') renderShell(renderAdvisor());
  if (activeView === 'planning') renderShell(renderPlanning());
  if (activeView === 'cards') renderShell(renderCards());
  if (activeView === 'log') renderShell(renderLog());
  if (activeView === 'people') renderShell(renderPeople());
}

function renderPersonChooser() {
  document.querySelector('#app').innerHTML = `<main class="profile-screen"><section class="profile-panel" aria-labelledby="profile-title">
    <div class="profile-brand brand"><div class="brand-mark"><img src="logo-64.png" alt="" /></div><p class="brand-name">casal finanças</p></div>
    <p class="eyebrow">orçamento a dois</p><h1 id="profile-title">Quem está usando?</h1>
    <p class="profile-intro">Escolha seu nome para organizar os gastos pessoais.</p>
    <div class="profile-options">${Object.keys(peopleNames).map((person) => `<button class="profile-option" data-select-person="${person}"><span class="profile-avatar" style="${avatarStyle(person)}">${personInitials(person)}</span><span class="profile-option-copy"><strong>${personLabel(person)}</strong><small>Entrar no meu perfil</small></span>${icons.chevronRight}</button>`).join('')}</div>
    <p class="helper-note">Escolha local, sem senha. O orçamento é compartilhado neste aparelho; cada um tem sua aba Pessoal.</p>
  </section></main>`;
  document.querySelectorAll('[data-select-person]').forEach((button) => button.addEventListener('click', () => selectPerson(button.dataset.selectPerson)));
}

function selectPerson(person) {
  if (!Object.hasOwn(peopleNames, person)) return false;
  activePerson = person;
  activeView = 'overview';
  activeFilter = 'todos';
  editingTransactionId = null;
  transactionDraftType = 'variavel';
  render();
  return true;
}

function switchPerson() {
  document.querySelectorAll('.modal-backdrop').forEach((modal) => modal.remove());
  activePerson = null;
  editingTransactionId = null;
  transactionDraftType = 'variavel';
  render();
}

function emptyNotice() {
  if (!cloudReady() || state.incomes.length || state.transactions.length || state.payments.length || state.goals.length) return '';
  return '<section class="panel" style="margin-bottom:14px"><p class="panel-kicker">Orçamento vazio</p><p class="helper-note">Ainda não há dados aqui. Para trazer o orçamento do site antigo, abra-o, toque em Backup e, aqui, toque no ícone de importar (seta para cima) e escolha o arquivo.</p></section>';
}

function renderMonthHeader(title = 'Visão do mês') {
  const currentMonthKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  return `<div class="month-row"><div><p class="eyebrow">${title}</p><h1>${monthTitle(selectedMonth)}</h1></div><div class="month-switcher"><button class="icon-button" data-action="prev-month" aria-label="Mês anterior">${icons.chevronLeft}</button><span class="month-label">${selectedMonth === currentMonthKey ? 'mês atual' : 'consultando'}</span><button class="icon-button" data-action="next-month" aria-label="Próximo mês">${icons.chevronRight}</button></div></div>`;
}

function signedMoney(value) { return value === 0 ? money(0) : `${value > 0 ? '+' : '−'}${money(Math.abs(value))}`; }

function renderReconciliation(t) {
  const row = (label, value, tone = '', strong = false, extra = '') => `<div class="recon-row${strong ? ' recon-total' : ''}"><span>${label}</span><span class="recon-value ${tone}">${value}${extra}</span></div>`;
  const workNote = t.work > 0 ? ` <span class="transport-note">+ ${money(t.work)} Transporte</span>` : '';
  return `<section class="panel recon-panel"><div class="panel-heading"><div><h2 class="panel-title">Conta fechada de ${monthTitle(selectedMonth)}</h2></div></div>
    ${row('Entrou (salários e receitas)', money(t.income), 'amount-in')}
    ${row('− Gastos do mês', money(t.expenses), 'amount-out', false, workNote)}
    ${row('− Transporte de trabalho', money(t.work), 'amount-out')}
    ${t.bills > 0 ? row('− Faturas de cartão pagas', money(t.bills), 'amount-out') : ''}
    ${row('− Reserva e investimento', money(t.deposited), 'amount-info')}
    ${row('± Ajustes de saldo', signedMoney(t.adjustments), t.adjustments > 0 ? 'amount-in' : t.adjustments < 0 ? 'amount-out' : '')}
    ${row('= Livre agora', money(t.available), t.available < 0 ? 'amount-out' : 'amount-in', true)}</section>`;
}

function withMonth(key, fn) { const old = selectedMonth; selectedMonth = key; try { return fn(); } finally { selectedMonth = old; } }
function monthSnapshot(key) {
  return withMonth(key, () => {
    const totals = monthTotals();
    const cats = {};
    monthTransactions().filter(countsAsExpense).forEach((tx) => { cats[tx.category] = toCents((cats[tx.category] || 0) + Number(tx.amount)); });
    return { ...totals, cats };
  });
}

// Fin: comentários automáticos sobre entradas, gastos, investimento e cartões do mês (calculados no próprio aparelho).
function advisorComments() {
  const M = selectedMonth; const P = monthKeyFromIndex(monthIndex(M) - 1);
  const cur = monthSnapshot(M); const prev = monthSnapshot(P);
  const out = [];
  const say = (tone, text) => out.push({ tone, text });
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const label = (k) => (categoryMeta[k] || {}).label || k;
  if (!cur.income && !cur.expenses && !cur.deposited) return [{ tone: 'info', text: 'Ainda não tem nada lançado neste mês. Assim que entrar um salário ou um gasto, eu comento por aqui.' }];

  if (cur.income > 0) {
    const used = pct(cur.income - cur.available, cur.income);
    if (cur.available < 0) say('warn', `Atenção: o mês já está ${money(Math.abs(cur.available))} no vermelho. Vale segurar os gastos que dão para adiar.`);
    else if (used >= 85) say('warn', `${used}% da entrada já saiu e sobram ${money(cur.available)}. Esse é o momento de pisar no freio.`);
    else if (used <= 50) say('good', `Tranquilo por enquanto: só ${used}% da entrada saiu e ainda tem ${money(cur.available)} livres.`);
    else say('info', `${used}% da entrada já saiu da conta. Restam ${money(cur.available)} livres.`);
  }

  if (M === currentMonthKey() && cur.expenses > 0) {
    const day = today.getDate(); const dim = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    if (day >= 7 && day < dim) {
      const fixedNow = monthTransactions().filter((tx) => countsAsExpense(tx) && tx.type === 'fixo').reduce((acc, tx) => acc + Number(tx.amount), 0);
      const projected = toCents(fixedNow + ((cur.expenses - fixedNow) / day) * dim);
      if (cur.income > 0 && projected > cur.income - cur.deposited - cur.work) say('warn', `No ritmo atual, os gastos do mês (contas fixas mais o ritmo dos variáveis) chegam perto de ${money(projected)}, acima do que sobra da entrada. Dá tempo de ajustar.`);
      else if (cur.income > 0) say('good', `No ritmo atual, os gastos fecham o mês em cerca de ${money(projected)}, dentro do que entrou.`);
    }
  }

  if (prev.expenses > 0 && cur.expenses > 0) {
    const diff = pct(cur.expenses - prev.expenses, prev.expenses);
    if (diff >= 10) say('warn', `Os gastos estão ${diff}% acima de ${monthNames[Number(P.slice(5)) - 1]} (${money(cur.expenses)} contra ${money(prev.expenses)}).`);
    else if (diff <= -10) say('good', `Boa! Os gastos caíram ${Math.abs(diff)}% em relação a ${monthNames[Number(P.slice(5)) - 1]}.`);
    else say('info', `Os gastos estão parecidos com os de ${monthNames[Number(P.slice(5)) - 1]}: ${money(cur.expenses)} contra ${money(prev.expenses)}.`);
  }

  const ranked = Object.entries(cur.cats).sort((a, b) => b[1] - a[1]);
  if (ranked.length && cur.expenses > 0) {
    const [k, v] = ranked[0];
    say('info', `${label(k)} é onde mais saiu dinheiro: ${money(v)}, ${pct(v, cur.expenses)}% dos gastos.`);
    const jump = Object.entries(cur.cats).map(([key, value]) => [key, value - (prev.cats[key] || 0)]).filter(([, d]) => d >= 50).sort((a, b) => b[1] - a[1])[0];
    if (jump && prev.expenses > 0) say('warn', `${label(jump[0])} subiu ${money(jump[1])} em relação ao mês passado.`);
  }
  const small = cur.cats.besteirinhas || 0;
  if (small > 0) say(cur.income && small / cur.income > 0.08 ? 'warn' : 'info', `Besteirinhas: ${money(small)} no mês${cur.income ? ` (${pct(small, cur.income)}% da entrada)` : ''}. ${small / (cur.income || 1) > 0.08 ? 'Elas pesam mais do que parecem.' : 'Dentro do razoável.'}`);
  const deliv = cur.cats.delivery || 0;
  if (deliv > 0 && cur.income && deliv / cur.income > 0.1) say('warn', `Delivery já levou ${money(deliv)}, ${pct(deliv, cur.income)}% da entrada. Cozinhar em casa uma ou duas vezes por semana alivia.`);

  if (cur.income > 0) {
    const inv = pct(cur.deposited, cur.income);
    if (cur.deposited <= 0) say('warn', 'Nada foi guardado ou investido neste mês. Separar um pouquinho logo que o salário cai ajuda a criar o hábito.');
    else if (inv >= 15) say('good', `Você guardou ${money(cur.deposited)} (${inv}% da entrada). Está acima dos 10% que muita gente usa como meta.`);
    else if (inv >= 10) say('good', `Você guardou ${money(cur.deposited)} (${inv}% da entrada). Bem encaminhado.`);
    else say('info', `Você guardou ${money(cur.deposited)} (${inv}% da entrada). Uma meta comum é chegar em 10%.`);
  }
  const totals = bucketTotals(null);
  if (totals.reserva + totals.investimento + totals.meta > 0) say('info', `No total, já são ${money(totals.reserva)} em reserva e ${money(totals.investimento)} investidos${totals.meta > 0 ? `, mais ${money(totals.meta)} na Meta` : ''}.`);

  const due = (state.cards || []).map((card) => ({ card, total: cardRemaining(card, M) })).filter((item) => item.total > 0).sort((a, b) => dueSortKey(a.card, M) - dueSortKey(b.card, M));
  if (due.length) {
    const sum = due.reduce((acc, item) => acc + item.total, 0);
    const first = due[0];
    say('info', `Crédito a pagar: ${money(sum)} nas faturas deste mês${Number(first.card.dueDay) ? `. A primeira vence dia ${first.card.dueDay} (${bankLabel(first.card.bank)}, ${money(first.total)})` : ''}.`);
  }
  const nextKey = monthKeyFromIndex(monthIndex(M) + 1);
  const nextParcels = (state.cards || []).reduce((acc, card) => acc + cardInstallments(card.id).filter((inst) => installmentActiveIn(inst, nextKey)).reduce((sum, inst) => sum + instAmountIn(inst, nextKey), 0), 0);
  if (nextParcels > 0) say('info', `Em ${monthNames[Number(nextKey.slice(5)) - 1]} já tem ${money(nextParcels)} de parcelas esperando.`);

  if (!(solo && wsMembers.length < 2) && !guest) {
    const ele = personalTransactions('ele').filter((tx) => tx.date.startsWith(M)).reduce((a, tx) => a + Number(tx.amount), 0);
    const ela = personalTransactions('ela').filter((tx) => tx.date.startsWith(M)).reduce((a, tx) => a + Number(tx.amount), 0);
    if (ele + ela > 0 && Math.abs(ele - ela) / (ele + ela) > 0.25) { const top = ele > ela ? 'ele' : 'ela'; say('info', `${personLabel(top)} gastou mais no individual: ${money(Math.max(ele, ela))} contra ${money(Math.min(ele, ela))}.`); }
  }
  return out;
}

// ---------- Fin: chat (respostas calculadas no aparelho a partir dos seus dados) ----------
let chatLog = [];
let chatDraft = '';
let chatBusy = false;
const CHAT_CHIPS = ['Resumo do mês', 'Quanto posso gastar?', 'Faturas dos cartões', 'Maior gasto', 'Investimentos', 'Comparar com o mês passado', 'Gastos de cada um'];

function normText(value) { return String(value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

function finReplies(raw) {
  const q = normText(raw);
  const M = selectedMonth; const mName = monthTitle(M);
  const P = monthKeyFromIndex(monthIndex(M) - 1);
  const cur = monthSnapshot(M); const prev = monthSnapshot(P);
  const has = (...words) => words.some((w) => q.includes(w));
  const isCur = M === currentMonthKey();
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const label = (k) => (categoryMeta[k] || {}).label || k;
  const dim = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const daysLeft = isCur ? dim - today.getDate() + 1 : 0;

  if (/^(oi|ola|opa|e ai|eai|bom dia|boa tarde|boa noite|hey)\b/.test(q) && q.length < 25) return ['Oi! Posso falar do seu mês, das faturas, dos investimentos ou de uma categoria. É só perguntar.'];
  if (has('obrigad', 'valeu', 'brigad')) return ['Por nada! Se precisar de mais alguma coisa, é só chamar.'];
  if (has('ajuda', 'o que voce faz', 'o que voce sabe', 'comandos', 'help')) return ['Eu respondo sobre:\n• como você está no mês e quanto pode gastar\n• gastos por categoria (ex.: "quanto gastei com mercado?")\n• faturas, vencimentos e limite dos cartões\n• investimentos e reserva\n• comparação com o mês passado\n• quanto cada um gastou'];

  const catKey = Object.keys(categoryMeta).find((k) => !['ajuste', 'fatura', 'outros'].includes(k) && (q.includes(normText(categoryMeta[k].label)) || q.includes(k)));
  if (catKey) {
    const v = cur.cats[catKey] || 0; const pv = prev.cats[catKey] || 0;
    if (!v) return [`Nada em ${label(catKey)} em ${mName}.`];
    const items = monthTransactions().filter((tx) => countsAsExpense(tx) && tx.category === catKey).sort((a, b) => Number(b.amount) - Number(a.amount)).slice(0, 3);
    const out = [`${label(catKey)} em ${mName}: ${money(v)}${cur.expenses ? `, ${pct(v, cur.expenses)}% dos gastos` : ''}.`];
    if (pv) out.push(`No mês passado foram ${money(pv)}${v > pv ? ` (${money(v - pv)} a mais)` : v < pv ? ` (${money(pv - v)} a menos)` : ''}.`);
    if (items.length) out.push(`Os maiores: ${items.map((tx) => `${tx.description} (${money(tx.amount)})`).join(', ')}.`);
    return out;
  }

  if (has('onde investir', 'tesouro', 'cdb', 'selic', 'em que investir', 'melhor investimento', 'rende')) {
    const t = bucketTotals(null);
    const monthly = cur.expenses || prev.expenses;
    const out = ['Eu não indico produtos específicos, mas o caminho mais comum é: primeiro uma reserva de emergência (3 a 6 meses dos seus gastos) em algo com liquidez diária e baixo risco, como Tesouro Selic ou CDB de liquidez diária. Só depois pensar em objetivos de prazo maior.'];
    if (monthly > 0) out.push(`Pelos seus gastos (${money(monthly)} por mês), 6 meses de reserva seriam ${money(monthly * 6)}. Você tem ${money(t.reserva)} em reserva${t.reserva > 0 ? `, o equivalente a ${(t.reserva / monthly).toFixed(1).replace('.', ',')} meses` : ''}.`);
    out.push('Isso é informação geral, não consultoria financeira.');
    return out;
  }
  if (has('invest', 'reserva', 'meta', 'guardar', 'guardei', 'poupar', 'poupanca', 'cofrinho')) {
    const t = bucketTotals(null);
    const out = [cur.deposited > 0 ? `Em ${mName} você guardou ${money(cur.deposited)}${cur.income ? `, ${pct(cur.deposited, cur.income)}% da entrada` : ''}.` : `Em ${mName} ainda não foi guardado nada.`];
    out.push(`No total: ${money(t.reserva)} em reserva e ${money(t.investimento)} investidos${t.meta > 0 ? `, mais ${money(t.meta)} na Meta` : ''}.`);
    if (cur.income > 0 && pct(cur.deposited, cur.income) < 10) out.push('Uma meta comum é guardar 10% da entrada.');
    return out;
  }
  if (has('fatura', 'cartao', 'cartoes', 'credito', 'vence', 'vencimento', 'limite')) {
    const cards = state.cards || [];
    if (!cards.length) return ['Você ainda não cadastrou nenhum cartão.'];
    const rows = cards.map((card) => ({ card, rest: cardRemaining(card, M), paid: cardPaid(card, M), date: cardDueDate(card, M) })).sort((a, b) => dueSortKey(a.card, M) - dueSortKey(b.card, M));
    const lines = rows.map(({ card, rest, paid, date }) => {
      const n = date ? daysUntil(date) : null;
      const when = !date ? 'sem vencimento definido' : n === 0 ? 'vence hoje' : n > 0 ? `vence dia ${card.dueDay} (em ${n} ${n === 1 ? 'dia' : 'dias'})` : `venceu dia ${card.dueDay}`;
      const lim = cardLimit(card) ? ` · limite usado ${money(cardUsed(card.id))} de ${money(cardLimit(card))}` : '';
      return `• ${bankLabel(card.bank)} •••• ${card.last4}: ${paid && rest === 0 ? 'fatura paga' : `${money(rest)}, ${when}`}${lim}`;
    });
    const total = toCents(rows.reduce((acc, r) => acc + r.rest, 0));
    return [`Faturas de ${mName}:\n${lines.join('\n')}`, `Falta pagar ${money(total)} no total.`];
  }
  if (has('maior gasto', 'mais caro', 'maiores gastos', 'onde gastei mais', 'gastei mais')) {
    const top = monthTransactions().filter(countsAsExpense).sort((a, b) => Number(b.amount) - Number(a.amount)).slice(0, 3);
    const cats = Object.entries(cur.cats).sort((a, b) => b[1] - a[1])[0];
    if (!top.length) return [`Ainda não há gastos em ${mName}.`];
    return [`Maiores lançamentos de ${mName}: ${top.map((tx) => `${tx.description} (${money(tx.amount)})`).join(', ')}.`, cats ? `A categoria que mais pesou foi ${label(cats[0])}, com ${money(cats[1])}.` : ''].filter(Boolean);
  }
  if (has('comparar', 'mes passado', 'anterior', 'ultimo mes', 'mes retrasado')) {
    if (!prev.expenses) return ['Não tenho gastos do mês passado para comparar.'];
    const diff = pct(cur.expenses - prev.expenses, prev.expenses);
    const jump = Object.entries(cur.cats).map(([k, v]) => [k, v - (prev.cats[k] || 0)]).sort((a, b) => b[1] - a[1])[0];
    return [`Gastos: ${money(cur.expenses)} em ${mName} contra ${money(prev.expenses)} no mês anterior (${diff >= 0 ? '+' : ''}${diff}%).`, `Entradas: ${money(cur.income)} contra ${money(prev.income)}.`, jump && jump[1] > 0 ? `A categoria que mais subiu foi ${label(jump[0])}, ${money(jump[1])} a mais.` : ''].filter(Boolean);
  }
  if (has('cada um', 'quem gastou', 'felipe', 'kauanny', 'kau', 'individual', 'casal')) {
    const sumOf = (p) => personalTransactions(p).filter((tx) => String(tx.date).startsWith(M)).reduce((a, tx) => a + Number(tx.amount), 0);
    const a = sumOf('ele'); const b = sumOf('ela');
    return [`Gastos individuais em ${mName}: ${personLabel('ele')} ${money(a)} e ${personLabel('ela')} ${money(b)}.`];
  }
  if (has('parcela', 'parcelado', 'parcelas')) {
    const parts = [0, 1, 2].map((i) => { const key = monthKeyFromIndex(monthIndex(M) + i); const v = (state.cards || []).reduce((acc, card) => acc + cardInstallments(card.id).filter((inst) => installmentActiveIn(inst, key)).reduce((s2, inst) => s2 + instAmountIn(inst, key), 0), 0); return [key, v]; }).filter(([, v]) => v > 0);
    return parts.length ? [`Parcelas dos cartões: ${parts.map(([key, v]) => `${monthTitle(key)} ${money(v)}`).join(' · ')}.`] : ['Não há parcelas ativas nos próximos meses.'];
  }
  if (has('entrou', 'entrada', 'salario', 'ganhei', 'receita', 'recebi')) return [cur.income > 0 ? `Em ${mName} entraram ${money(cur.income)}.` : `Em ${mName} ainda não entrou nada.`];
  if (has('livre', 'sobra', 'posso gastar', 'quanto tenho', 'saldo', 'disponivel', 'sobrou')) {
    if (cur.available < 0) return [`Em ${mName} o saldo está ${money(Math.abs(cur.available))} no vermelho.`];
    const out = [`Livre em ${mName}: ${money(cur.available)}.`];
    if (isCur && daysLeft > 0 && cur.available > 0) out.push(`Dá cerca de ${money(cur.available / daysLeft)} por dia até o fim do mês (${daysLeft} ${daysLeft === 1 ? 'dia' : 'dias'}).`);
    return out;
  }
  if (has('gastei', 'gastos', 'gasto', 'saiu', 'despesa', 'quanto gastamos')) {
    const top = Object.entries(cur.cats).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return [`Gastos de ${mName}: ${money(cur.expenses)}${cur.income ? ` (${pct(cur.expenses, cur.income)}% da entrada)` : ''}.`, top.length ? `Mais pesaram: ${top.map(([k, v]) => `${label(k)} ${money(v)}`).join(', ')}.` : ''].filter(Boolean);
  }
  if (has('resumo', 'como estou', 'como esta', 'situacao', 'panorama', 'como vai', 'analise', 'mes')) return advisorComments().map((c) => c.text);
  return ['Não entendi bem essa. Posso falar do seu saldo, gastos, categorias, faturas, investimentos ou comparar com o mês passado. Toque em uma sugestão ou digite "ajuda".'];
}

function chatBubble(msg) {
  if (msg.typing) return '<div class="chat-row fin"><span class="chat-avatar">' + icons.sparkle + '</span><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>';
  if (msg.from === 'me') return `<div class="chat-row me"><div class="chat-bubble">${escapeHtml(msg.text)}</div></div>`;
  return `<div class="chat-row fin"><span class="chat-avatar">${icons.sparkle}</span><div class="chat-bubble">${escapeHtml(msg.text).replace(/\n/g, '<br>')}</div></div>`;
}

function paintChat() {
  const log = document.querySelector('#chat-log');
  if (!log) return;
  log.innerHTML = chatLog.map(chatBubble).join('');
  const last = log.lastElementChild;
  if (last && last.scrollIntoView) last.scrollIntoView({ block: 'end', behavior: 'smooth' });
}

function chatAsk(text) {
  const clean = String(text || '').trim().slice(0, 200);
  if (!clean || chatBusy) return;
  chatBusy = true; chatDraft = '';
  const input = document.querySelector('#chat-input'); if (input) input.value = '';
  chatLog.push({ from: 'me', text: clean });
  chatLog.push({ typing: true });
  paintChat();
  let replies;
  try { replies = finReplies(clean); } catch { replies = ['Tive um problema para calcular isso agora. Tente de novo.']; }
  const queue = replies.filter(Boolean);
  const step = (i) => {
    chatLog = chatLog.filter((m) => !m.typing);
    if (i < queue.length) {
      chatLog.push({ from: 'fin', text: queue[i] });
      if (i + 1 < queue.length) chatLog.push({ typing: true });
      paintChat();
      if (i + 1 < queue.length) setTimeout(() => step(i + 1), 650); else chatBusy = false;
    } else { paintChat(); chatBusy = false; }
  };
  setTimeout(() => step(0), 600);
}

function renderAdvisor() {
  if (!chatLog.length) {
    const first = guest || (solo && wsMembers.length < 2) ? '' : (personLabel(activePerson) || '').split(' ')[0];
    chatLog = [{ from: 'fin', text: `Oi${first ? `, ${first}` : ''}! Eu sou o Fin. Pergunte sobre seus gastos, faturas ou investimentos, ou toque numa sugestão.` }];
  }
  return `<div class="view chat-view">
    ${renderMonthHeader('Fin')}
    <section class="chat-card">
      <div class="advisor-head"><span class="advisor-avatar">${icons.sparkle}</span><div><strong>Fin</strong><small>assistente do orçamento</small></div></div>
      <div id="chat-log" class="chat-log">${chatLog.map(chatBubble).join('')}</div>
      <div class="chat-chips">${CHAT_CHIPS.map((c) => `<button type="button" class="chat-chip" data-chat-ask="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div>
      <form id="chat-form" class="chat-form" autocomplete="off"><input id="chat-input" type="text" maxlength="200" placeholder="Pergunte ao Fin" value="${escapeHtml(chatDraft)}" enterkeyhint="send" /><button class="chat-send" type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>
    </section>
  </div>`;
}

function bindChat() {
  const form = document.querySelector('#chat-form');
  if (!form) return;
  const input = document.querySelector('#chat-input');
  input.addEventListener('input', () => { chatDraft = input.value; });
  form.addEventListener('submit', (event) => { event.preventDefault(); chatAsk(input.value); });
  document.querySelectorAll('[data-chat-ask]').forEach((el) => el.addEventListener('click', () => chatAsk(el.dataset.chatAsk)));
  const log = document.querySelector('#chat-log');
  if (log && log.lastElementChild && chatLog.length > 1) log.lastElementChild.scrollIntoView({ block: 'end' });
}

// Data em que a fatura de um mês vence (dia limitado ao tamanho do mês); null se o cartão não tem vencimento.
function cardDueDate(card, monthKey) {
  const due = Number(card.dueDay);
  if (!due) return null;
  const [y, m] = monthKey.split('-').map(Number);
  return new Date(y, m - 1, Math.min(due, new Date(y, m, 0).getDate()));
}
function daysUntil(date) { const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()); return Math.round((date - t) / 86400000); }
function dueSortKey(card, monthKey) { const d = cardDueDate(card, monthKey); if (!d) return 1e9; const n = daysUntil(d); return n >= 0 ? n : 1e6 - n; }

function cardPaid(card, monthKey) { const p = card.paid && card.paid[monthKey]; return p && Number.isFinite(Number(p.amount)) ? p : null; }
function cardRemaining(card, monthKey) { const total = cardTotal(card.id, monthKey); const p = cardPaid(card, monthKey); return p ? Math.max(0, toCents(total - Number(p.amount))) : total; }

function toggleCardPaid(cardId) {
  const card = (state.cards || []).find((item) => item.id === cardId);
  if (!card || !activePerson) return;
  const month = selectedMonth; const name = `${bankLabel(card.bank)} •••• ${card.last4}`;
  const paid = cardPaid(card, month);
  const remaining = cardRemaining(card, month);
  const finish = (message) => { persist(); render(); showToast(message); };
  if (paid && remaining === 0) {
    askConfirm(`Desmarcar o pagamento da fatura ${name}?`, 'Continuar', () => askConfirm('Tem certeza? O valor volta para o saldo e a fatura volta a aparecer como a pagar.', 'Sim, desmarcar', () => {
      const ids = new Set(paid.txIds || []);
      state.transactions = state.transactions.filter((tx) => !ids.has(tx.id));
      state.cards = state.cards.map((item) => { if (item.id !== cardId) return item; const map = { ...(item.paid || {}) }; delete map[month]; const next = { ...item, paid: map }; if (!Object.keys(map).length) delete next.paid; return next; });
      finish('Pagamento desmarcado e valor devolvido ao saldo.');
    }), monthTitle(month));
    return;
  }
  if (remaining <= 0) { showToast('Esta fatura está zerada, não há o que marcar.'); return; }
  const label = paid ? `Marcar o restante de ${money(remaining)} da fatura ${name} como pago?` : `Marcar a fatura ${name} de ${money(remaining)} como paga?`;
  askConfirm(label, 'Continuar', () => askConfirm(`Confirma mesmo? ${money(remaining)} vão sair do saldo de ${monthTitle(localIsoDate().slice(0, 7))} (mês do pagamento) e a fatura de ${monthTitle(month)} vai zerar em Crédito a pagar.`, 'Sim, paguei', () => {
    const owner = ['ele', 'ela', 'compartilhado'].includes(card.owner) ? card.owner : 'compartilhado';
    const tx = { id: newRecordId('tx-fatura'), description: `Fatura ${name}`, amount: remaining, category: 'fatura', person: owner, date: localIsoDate(), type: 'variavel', createdBy: activePerson, cardId: card.id, invoiceMonth: month };
    state.transactions.push(tx);
    const entry = { amount: toCents((paid ? Number(paid.amount) : 0) + remaining), at: localIsoDate(), by: activePerson, txIds: [...((paid && paid.txIds) || []), tx.id] };
    state.cards = state.cards.map((item) => (item.id === cardId ? { ...item, paid: { ...(item.paid || {}), [month]: entry } } : item));
    finish(`Fatura paga: ${money(remaining)} saíram do saldo de ${monthTitle(tx.date.slice(0, 7))}.`);
  }), monthTitle(month));
}

function renderCardsDue() {
  const cards = (state.cards || []).map((card) => ({ card, total: cardRemaining(card, selectedMonth), paid: cardPaid(card, selectedMonth) }));
  if (!cards.length) return '';
  cards.sort((x, y) => (Number(Boolean(x.paid && x.total === 0)) - Number(Boolean(y.paid && y.total === 0))) || dueSortKey(x.card, selectedMonth) - dueSortKey(y.card, selectedMonth));
  const sum = toCents(cards.reduce((acc, item) => acc + item.total, 0));
  const rows = cards.map(({ card, total, paid }) => {
    const bank = BANKS[card.bank] || BANKS.outro;
    const settled = Boolean(paid) && total === 0;
    const due = Number(card.dueDay); const close = Number(card.closeDay);
    const date = cardDueDate(card, selectedMonth); const n = date ? daysUntil(date) : null;
    const when = n === null ? '' : n === 0 ? 'vence hoje' : n > 0 ? `vence em ${n} ${n === 1 ? 'dia' : 'dias'}` : 'já venceu';
    const paidInfo = settled ? `fatura paga${paid.at ? ` em ${formatDate(String(paid.at).slice(0, 10))}` : ''}` : (paid ? `pago ${money(Number(paid.amount))} · falta o restante` : '');
    const info = settled ? paidInfo : (due && close) ? [`fecha dia ${close}`, `pagar até dia ${due}`, when].filter(Boolean).concat(paid ? [paidInfo] : []).join(' · ') : 'defina quando fecha e vence';
    const dayLabel = due ? String(due).padStart(2, '0') : '—';
    return `<div class="payment-row due-row"${(due && close) ? '' : ` data-card-edit="${escapeHtml(card.id)}" style="cursor:pointer"`}${settled ? ' style="opacity:.75"' : ''}><div class="payment-date" style="background:${bank.c1};color:${bank.fg}"><strong>${dayLabel}</strong><small>dia</small></div><div class="payment-info"><strong>${escapeHtml(bank.label)} •••• ${escapeHtml(card.last4)}</strong><span>${info}</span><b class="payment-value due-amount ${settled ? 'amount-in' : 'amount-out'}">${money(settled ? Number(paid.amount) || 0 : total)}</b></div><button class="icon-button${settled ? ' paid' : ''}" type="button" data-card-paid="${escapeHtml(card.id)}" aria-label="${settled ? 'Desmarcar fatura paga' : 'Marcar fatura como paga'}">${icons.check}</button><button class="icon-button" type="button" data-card-edit="${escapeHtml(card.id)}" aria-label="Configurar cartão">${icons.gear}</button></div>`;
  }).join('');
  return `<section class="panel" style="margin-top:14px"><div class="panel-heading"><div><h2 class="panel-title">Crédito a pagar</h2></div><button class="link-button" data-view="cards">${money(sum)}</button></div><div class="payment-list">${rows}</div></section>`;
}

function renderOverview() {
  const totals = monthTotals();
  const { income, expenses, deposited, available } = totals;
  // O anel mostra quanto da entrada já saiu da conta (gastos + transporte + reserva/investimento ± ajustes): bate com o "livre agora".
  const usedPercent = income ? Math.max(0, Math.min(100, Math.round(((income - available) / income) * 100))) : (available < 0 ? 100 : 0);
  const txs = monthTransactions().filter(countsAsExpense);
  const categoryTotals = Object.keys(categoryMeta).map((key) => ({ key, value: txs.filter((tx) => tx.category === key).reduce((sum, tx) => sum + Number(tx.amount), 0) })).filter((item) => item.value > 0).sort((a, b) => b.value - a.value);
  const fixed = txs.filter((tx) => tx.type === 'fixo').reduce((sum, tx) => sum + Number(tx.amount), 0);
  const variable = txs.filter((tx) => tx.type === 'variavel').reduce((sum, tx) => sum + Number(tx.amount), 0);
  const personal = txs.filter(isPersonalTransaction).reduce((sum, tx) => sum + Number(tx.amount), 0);
  const people = ['ele', 'ela'].map((person) => ({ person, value: personalTransactions(person).reduce((sum, tx) => sum + Number(tx.amount), 0) }));
  const casalSpent = toCents(txs.filter((tx) => tx.person === 'compartilhado').reduce((sum, tx) => sum + Number(tx.amount), 0));
  const maxCategory = Math.max(...categoryTotals.map((item) => item.value), 1);

  return `<div class="view">
    ${renderMonthHeader(guest || (solo && wsMembers.length < 2) ? 'Meu orçamento' : 'Orçamento conjunto')}
    <section class="hero-card">
      <div class="hero-copy">
        <div><p class="hero-label">livre para o resto do mês</p><div class="hero-number${available < 0 ? ' amount-out' : ''}">${money(available)}</div></div>
        <div class="hero-bottom"><button class="primary-button" data-action="add-transaction">${icons.plus} Novo lançamento</button><button class="primary-button" data-action="add-salary">${icons.plus} Adicionar salário</button><button class="ghost-light" data-action="edit-balance">${icons.sliders} Editar valor atual</button><button class="ghost-light" data-view="planning">${icons.sliders} Ajustar orçamento</button></div>
      </div>
      <div class="hero-breakdown"><div class="ring-wrap"><div class="ring" style="--progress:${usedPercent}%;--ring-color:${usageColor(usedPercent)}"></div><div class="ring-text"><span class="ring-percent">${usedPercent}%</span><span class="ring-caption">da entrada saiu</span></div></div><div><div class="mini-stat"><span class="mini-stat-label">Entrou</span><span class="mini-stat-value amount-in">${money(income)}</span></div><div class="mini-stat"><span class="mini-stat-label">Já saiu</span><span class="mini-stat-value amount-out">${money(expenses)}</span>${totals.work > 0 ? `<span class="transport-note">+ ${money(totals.work)} Transporte</span>` : ''}${totals.bills > 0 ? `<span class="transport-note">+ ${money(totals.bills)} Faturas pagas</span>` : ''}</div><div class="mini-stat"><span class="mini-stat-label">Reserva e invest.</span><span class="mini-stat-value amount-info">${money(deposited)}</span></div></div></div>
    </section>
    ${renderCardsDue()}
    ${renderReconciliation(totals)}
    <section class="metric-grid">
      ${metricCard('Contas fixas', fixed, 'recorrentes no mês', 'home', '#7aa2f7')}
      ${metricCard('Variáveis', variable, 'mercado, lazer e mais', 'trend', '#f2c14e')}
      ${metricCard('Pessoais', personal, 'limites individuais', 'heart', '#f28fb1')}
      ${metricCard('Reserva e invest.', deposited, 'já descontado do saldo', 'target', '#7aa2f7', true, 'amount-info')}
    </section>
    <div class="section-grid">
      <section class="panel"><div class="panel-heading"><div><h2 class="panel-title">Para onde está indo</h2></div><button class="link-button" data-view="transactions">ver tudo</button></div><div class="category-list">${categoryTotals.length ? categoryTotals.slice(0, 5).map((item, index) => { const meta = categoryMeta[item.key]; return `<div class="category-row">${iconFor(item.key)}<div class="category-info"><div class="category-line"><span class="category-name">${meta.label}</span><span class="category-amount">${money(item.value)}</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round((item.value / maxCategory) * 100)}%;background:${meta.accent || '#f2f2f2'}"></div></div></div><span class="category-total">${income ? Math.round(item.value / income * 100) : 0}%</span></div>`; }).join('') : emptyState('Ainda não há lançamentos neste mês.')}</div></section>
      <div><section class="panel"><div class="panel-heading"><div><h2 class="panel-title">Um limite para cada um</h2></div><button class="link-button" data-view="planning">editar</button></div><div class="people-grid">${people.map(({ person, value }, index) => { const limit = state.limits[person] || 0; const percent = limit ? Math.min(100, Math.round(value / limit * 100)) : 0; return `<div class="person-card ${index ? 'sage-card' : ''}"><div class="person-top"><span class="avatar" style="${avatarStyle(person)}">${personInitials(person)}</span><div><p class="person-name">${personLabel(person)}</p><p class="person-desc">gastou no mês</p></div></div><div class="person-amount">${money(value)}</div><span class="person-limit">de ${money(limit)} combinados</span><div class="person-bar"><span style="width:${percent}%;background:${usageColor(percent)}"></span></div></div>`; }).join('')}<div class="person-card casal-card"><div class="person-top"><span class="avatar casal-avatar">C</span><div><p class="person-name">Casal</p></div></div><div class="person-amount">${money(casalSpent)}</div></div></div></section>
        <section class="panel"><div class="panel-heading"><div><h2 class="panel-title">Próximos pagamentos</h2></div><button class="link-button" data-action="edit-payments">Editar pagamentos</button></div><div class="payment-list">${state.payments.slice().sort((a, b) => a.day - b.day).slice(0, 3).map(paymentRow).join('')}</div></section></div>
    </div>
    <section class="panel" style="margin-top:14px"><div class="panel-heading"><div><h2 class="panel-title">Metas que vocês escolheram</h2></div><button class="link-button" data-action="edit-goals">Editar metas</button></div><div class="goal-list">${state.goals.map(goalCard).join('')}</div></section>
  </div>`;
}

const BUCKETS = [['reserva', 'Reserva'], ['investimento', 'Investimento'], ['meta', 'Meta']];
const BUCKET_BOTH = ['reserva', 'investimento', 'meta'];

function bucketLabel(key) { return (BUCKETS.find((item) => item[0] === key) || [key, 'Reserva'])[1]; }

// Tudo manual: o total de cada destino é a soma dos valores adicionados.
function bucketTotals(monthKey) {
  const totals = { reserva: 0, investimento: 0, meta: 0 };
  for (const dep of state.deposits || []) {
    if (monthKey && !String(dep.date).startsWith(monthKey)) continue;
    if (Object.hasOwn(totals, dep.bucket) && (Number(dep.amount) > 0 || (dep.kind === 'ajuste' && Number(dep.amount) < 0))) totals[dep.bucket] = toCents(totals[dep.bucket] + Number(dep.amount));
  }
  return totals;
}

function bucketYields(monthKey) {
  const out = { reserva: 0, investimento: 0, meta: 0 };
  for (const dep of state.deposits || []) {
    if (dep.kind !== 'rendimento' || !Object.hasOwn(out, dep.bucket) || !(Number(dep.amount) > 0)) continue;
    if (monthKey && !String(dep.date).startsWith(monthKey)) continue;
    out[dep.bucket] = toCents(out[dep.bucket] + Number(dep.amount));
  }
  return out;
}

function renderYieldPanel(all) {
  const y = bucketYields(null); const ym = bucketYields(selectedMonth);
  const yTotal = toCents(y.reserva + y.investimento + y.meta); const yMonth = toCents(ym.reserva + ym.investimento + ym.meta);
  const total = toCents(all.reserva + all.investimento + all.meta);
  const pct = (gain, balance) => { const base = balance - gain; return base > 0 ? `${(gain / base * 100).toFixed(2).replace('.', ',')}%` : '—'; };
  const rows = BUCKETS.map(([key, label]) => `<div class="salary-row"><div><strong>${label}</strong><small>${y[key] > 0 ? `${pct(y[key], all[key])} sobre o aplicado` : 'sem rendimento ainda'}</small></div><span class="salary-value amount-in">${y[key] > 0 ? '+' : ''}${money(y[key])}</span></div>`).join('');
  return `<section class="panel" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Rendimento</h2></div></div>
    <p class="metric-value amount-in" style="font-size:26px;margin:2px 0 2px">${yTotal > 0 ? '+' : ''}${money(yTotal)}</p>
    <p class="helper-note" style="margin:0 0 10px">${yTotal > 0 ? `${pct(yTotal, total)} sobre ${money(toCents(total - yTotal))} aplicados · ` : ''}neste mês: ${yMonth > 0 ? '+' : ''}${money(yMonth)}</p>
    <div class="salary-list">${rows}</div></section>`;
}

function localIsoDate() { return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`; }

function renderReserves() {
  const all = bucketTotals(null);
  const month = bucketTotals(selectedMonth);
  const deposits = (state.deposits || []).filter((dep) => Object.hasOwn(all, dep.bucket) && Number(dep.amount) !== 0).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 30);
  const monthKeys = new Set((state.deposits || []).map((dep) => String(dep.date).slice(0, 7)));
  const months = [...monthKeys].filter((key) => /^\d{4}-\d{2}$/.test(key)).sort((a, b) => b.localeCompare(a)).slice(0, 12).map((key) => [key, bucketTotals(key)]).filter(([, t]) => t.reserva > 0 || t.investimento > 0 || t.meta > 0);
  const monthLabel = (key) => { const [year, mm] = key.split('-'); return `${monthNames[Number(mm) - 1]} de ${year}`; };
  const depositRows = deposits.map((dep) => `<div class="salary-row"><div><strong>${bucketLabel(dep.bucket)}${dep.kind === 'rendimento' ? ' · rendimento' : dep.kind === 'ajuste' ? ' · ajuste' : ''}</strong><small>${formatDate(dep.date)}${dep.createdBy ? ` · ${personLabel(dep.createdBy)}` : ''}</small></div><span class="salary-value" style="color:${{ reserva: '#7aa2f7', meta: '#b8a1f5' }[dep.bucket] || '#5fd38d'}">${dep.kind === 'ajuste' ? signedMoney(Number(dep.amount)) : dep.kind === 'rendimento' ? '+' + money(dep.amount) : money(dep.amount)}</span><button class="transaction-delete" data-deposit-delete="${escapeHtml(dep.id)}" aria-label="Remover valor adicionado">${icons.trash}</button></div>`).join('');
  return `<div class="view">${renderMonthHeader('Reserva e investimento')}
    <section class="metric-grid reserve-grid">
      <div class="reserve-total">${metricCard('Total guardado', toCents(all.reserva + all.investimento + all.meta), `reserva + investimento + meta · neste mês entrou ${money(toCents(month.reserva + month.investimento + month.meta))}`, 'target', '#eaf1ec', true)}</div>
      ${metricCard('Reserva', all.reserva, `neste mês: ${money(month.reserva)}`, 'wallet', '#7aa2f7', true, 'amount-info')}
      ${metricCard('Investimento', all.investimento, `neste mês: ${money(month.investimento)}`, 'trend', '#5fd38d', true, 'amount-in')}
      ${metricCard('Meta', all.meta, `neste mês: ${money(month.meta)}`, 'target', '#b8a1f5', true)}
    </section>
    ${renderYieldPanel(all)}
    <div class="sort-row" style="margin-bottom:14px"><button class="soft-button" type="button" data-action="edit-buckets">${icons.sliders} Editar valor atual</button><button class="soft-button" type="button" data-action="add-yield">${icons.trend} Adicionar rendimento</button></div>
    <section class="form-card" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Adicionar valor</h2></div>${icons.plus}</div>
      <form id="deposit-form">
        <div class="form-row"><div class="field"><label for="dep-bucket">Destino</label><select id="dep-bucket" name="bucket">${BUCKETS.map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}<option value="ambos">Os três (reserva, investimento e meta)</option></select></div><div class="field"><label for="dep-amount">Valor</label><input id="dep-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0,00" required /></div></div>
        <div class="field"><label for="dep-date">Data</label><input id="dep-date" name="date" type="date" value="${localIsoDate()}" required /></div>
        <button class="form-submit" type="submit">Adicionar</button>
      </form></section>
    <section class="panel" style="margin-bottom:14px"><div class="panel-heading"><div><h2 class="panel-title">Valores adicionados</h2></div></div><div class="salary-list">${depositRows || '<p class="helper-note">Nada adicionado.</p>'}</div></section>
    <section class="panel"><div class="panel-heading"><div><h2 class="panel-title">Mês a mês</h2></div></div><div class="salary-list">${months.length ? months.map(([key, t]) => `<div class="salary-row"><div><strong>${monthLabel(key)}</strong><small>reserva, investimento e meta</small></div><span class="salary-value">Reserva ${money(t.reserva)}<small>Invest. ${money(t.investimento)} · Meta ${money(t.meta)}</small></span></div>`).join('') : '<p class="helper-note">Ainda não há valores.</p>'}</div></section>
  </div>`;
}

function addDeposit(formData) {
  if (!activePerson) return false;
  const bucket = formData.get('bucket');
  const amount = Math.round(Number(formData.get('amount')) * 100) / 100;
  const date = formData.get('date');
  if (!(bucket === 'ambos' || BUCKETS.some((item) => item[0] === bucket)) || !Number.isFinite(amount) || amount <= 0 || amount > 100000000 || !isValidRecordDate(date)) { showToast('Confira o destino, o valor e a data.'); return false; }
  const targets = bucket === 'ambos' ? BUCKET_BOTH : [bucket];
  const total = amount * targets.length;
  const lines = targets.map((key) => `${bucketLabel(key)}: ${money(amount)}`).join(' · ');
  askConfirm(`Confirmar ${money(total)}?`, 'Confirmar e descontar', () => {
    state.deposits = [...(state.deposits || []), ...targets.map((key) => ({ id: newRecordId('dep'), bucket: key, amount, date, description: bucketLabel(key), createdBy: activePerson }))];
    persist(); render(); showToast(`${money(total)} descontado do saldo livre.`);
  }, `${lines}. Esse valor sai do saldo livre de ${monthTitle(date.slice(0, 7))}.`);
  return true;
}

function openBucketsModal() {
  if (!activePerson) return;
  const totals = bucketTotals(null);
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="buckets-title">
    <div class="modal-head"><div><h2 class="modal-title" id="buckets-title">Editar valor atual</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="buckets-form">
      ${BUCKETS.map(([key, label]) => `<div class="field"><label for="bk-${key}">${label}</label><input id="bk-${key}" data-bucket="${key}" type="number" inputmode="decimal" step="0.01" min="0" value="${totals[key].toFixed(2)}" required /></div>`).join('')}
      <p class="helper-note" id="buckets-preview"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Ajustar</button></div>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  const inputs = [...backdrop.querySelectorAll('[data-bucket]')];
  const diffs = () => inputs.map((input) => ({ key: input.dataset.bucket, diff: input.value === '' ? NaN : Math.round((Number(input.value) - totals[input.dataset.bucket]) * 100) / 100 }));
  const update = () => { backdrop.querySelector('#buckets-preview').textContent = diffs().filter((d) => Number.isFinite(d.diff) && d.diff !== 0).map((d) => `${bucketLabel(d.key)}: ${signedMoney(d.diff)}`).join(' · ') || 'Sem diferença.'; };
  inputs.forEach((input) => input.addEventListener('input', update)); update();
  backdrop.querySelector('#buckets-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const list = diffs();
    if (list.some((d) => !Number.isFinite(d.diff)) || inputs.some((input) => Number(input.value) < 0 || Number(input.value) > 100000000)) { showToast('Confira os valores.'); return; }
    const changes = list.filter((d) => d.diff !== 0);
    if (!changes.length) { close(); return; }
    const date = localIsoDate();
    state.deposits = [...(state.deposits || []), ...changes.map((d) => ({ id: newRecordId('dep'), bucket: d.key, amount: d.diff, date, kind: 'ajuste', description: 'Ajuste do valor atual', createdBy: activePerson }))];
    persist(); render(); close(); showToast('Valor atual dos cofrinhos ajustado.');
  });
  inputs[0].focus(); inputs[0].select();
}

function openYieldModal() {
  if (!activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="yield-title">
    <div class="modal-head"><div><h2 class="modal-title" id="yield-title">Adicionar rendimento</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="yield-form">
      <div class="form-row"><div class="field"><label for="yield-bucket">Cofrinho</label><select id="yield-bucket" name="bucket">${BUCKETS.map(([key, label]) => `<option value="${key}"${key === 'investimento' ? ' selected' : ''}>${label}</option>`).join('')}</select></div><div class="field"><label for="yield-amount">Rendimento</label><input id="yield-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0,00" required /></div></div>
      <div class="field"><label for="yield-date">Data</label><input id="yield-date" name="date" type="date" value="${localIsoDate()}" required /></div>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Adicionar</button></div>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#yield-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const bucket = data.get('bucket'); const amount = Math.round(Number(data.get('amount')) * 100) / 100; const date = data.get('date');
    if (!BUCKETS.some((item) => item[0] === bucket) || !Number.isFinite(amount) || amount <= 0 || amount > 100000000 || !isValidRecordDate(date)) { showToast('Confira o cofrinho, o valor e a data.'); return; }
    state.deposits = [...(state.deposits || []), { id: newRecordId('dep'), bucket, amount, date, kind: 'rendimento', description: 'Rendimento', createdBy: activePerson }];
    persist(); render(); close(); showToast(`Rendimento de ${money(amount)} somado em ${bucketLabel(bucket)}.`);
  });
  backdrop.querySelector('#yield-amount').focus();
}

function deleteDeposit(id) {
  const dep = (state.deposits || []).find((item) => item.id === id);
  if (!dep) return;
  const own = dep.kind === 'rendimento' || dep.kind === 'ajuste';
  askConfirm(`Remover ${dep.kind === 'ajuste' ? signedMoney(Number(dep.amount)) : money(dep.amount)} de ${bucketLabel(dep.bucket)}?`, 'Remover', () => {
    state.deposits = state.deposits.filter((item) => item.id !== id); persist(); render(); showToast(own ? 'Removido do cofrinho.' : 'Valor removido e devolvido ao saldo livre.');
  }, own ? 'Só muda o total do cofrinho, o saldo livre não é afetado.' : 'O valor volta para o saldo livre do mês.');
}

function metricCard(label, value, detail, icon, bg, exact = true, valueClass = '') {
  return `<article class="metric-card"><div class="metric-head"><span class="metric-label">${label}</span><span class="metric-icon" style="background:${bg}26;color:${bg}">${icons[icon]}</span></div><p class="metric-value ${valueClass}">${exact ? money(value) : compactMoney(value)}</p></article>`;
}

function paymentRow(payment) {
  const month = Number(selectedMonth.split('-')[1]) - 1;
  return `<div class="payment-row"><div class="payment-date"><strong>${payment.day}</strong><small>${shortMonths[month]}</small></div><div class="payment-info"><strong>${escapeHtml(payment.description)}</strong><span>${escapeHtml(payment.detail)}</span></div><span class="payment-value">${money(payment.amount)}</span><button class="payment-check ${payment.done ? 'done' : ''}" data-payment="${payment.id}" aria-label="${payment.done ? 'Marcar como pendente' : 'Marcar como pago'}">${icons.check}</button></div>`;
}

function goalCard(goal) {
  const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100));
  return `<div class="goal-card"><div class="goal-head"><div><p class="goal-name">${escapeHtml(goal.name)}</p><p class="goal-caption">${escapeHtml(goal.caption)}</p></div><span class="goal-percent">${percent}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%;background:#5fd38d"></div></div><div class="goal-footer"><span>${money(goal.saved)} guardados</span><span>${money(goal.target)} alvo</span></div></div>`;
}

function sortTransactions(list, mode) {
  const byRecent = (a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id));
  const text = (v) => normText(v);
  const label = (tx) => text((categoryMeta[tx.category] || categoryMeta.outros).label);
  const compare = {
    recentes: byRecent,
    antigos: (a, b) => -byRecent(a, b),
    maior: (a, b) => Number(b.amount) - Number(a.amount) || byRecent(a, b),
    menor: (a, b) => Number(a.amount) - Number(b.amount) || byRecent(a, b),
    categoria: (a, b) => label(a).localeCompare(label(b)) || byRecent(a, b),
    descricao: (a, b) => text(a.description).localeCompare(text(b.description)) || byRecent(a, b),
    pessoa: (a, b) => text(personLabel(a.person)).localeCompare(text(personLabel(b.person))) || byRecent(a, b)
  }[mode] || byRecent;
  return list.slice().sort(compare);
}

function renderTransactions() {
  const txs = monthTransactions().filter((tx) => activeFilter === 'todos' || (activeFilter === 'pessoal' ? isPersonalTransaction(tx) : tx.type === activeFilter || tx.person === activeFilter));
  return `<div class="view">${renderMonthHeader('Lançamentos')}
    <div class="transaction-toolbar"><div class="filter-row">${[['todos','Tudo'],['fixo','Fixos'],['variavel','Variáveis'],['pessoal','Pessoais']].map(([key,label]) => `<button class="filter-chip ${activeFilter === key ? 'active' : ''}" data-filter="${key}">${label}</button>`).join('')}</div><button class="primary-button" data-action="add-transaction">${icons.plus}<span>Novo</span></button></div>
    <div class="sort-row"><label for="tx-sort">Ordenar por</label><select id="tx-sort">${TX_SORTS.map(([key, name]) => `<option value="${key}" ${txSort === key ? 'selected' : ''}>${name}</option>`).join('')}</select></div>
    <section class="transaction-list">${txs.length ? sortTransactions(txs, txSort).map(transactionItem).join('') : emptyState('Nenhum lançamento encontrado com esse filtro.')}</section>
  </div>`;
}

function renderPersonal() {
  const txs = personalTransactions();
  const spent = txs.reduce((sum, tx) => sum + Number(tx.amount), 0);
  const limit = Number(state.limits[activePerson] || 0);
  return `<div class="view">${renderMonthHeader(`Pessoal de ${personLabel(activePerson)}`)}
    <section class="personal-summary">
      ${metricCard('Meus gastos', spent, 'tudo que eu assumi neste mês', 'heart', '#f28fb1')}
      ${metricCard('Meu limite', limit, 'combinado do casal', 'target', '#262626')}
      ${metricCard('Ainda disponível', limit - spent, 'dentro do meu limite', 'wallet', '#5fd38d')}
    </section>
    <div class="personal-toolbar"><div><h2 class="panel-title">Meus lançamentos</h2></div><button class="primary-button" data-action="add-personal">${icons.plus} Novo gasto pessoal</button></div>
    <section class="transaction-list">${txs.length ? txs.slice().sort((a, b) => b.date.localeCompare(a.date)).map(transactionItem).join('') : emptyState('Você ainda não assumiu gastos neste mês.')}</section>
  </div>`;
}

function transactionItem(tx) {
  const meta = categoryMeta[tx.category] || categoryMeta.outros;
  return `<div class="transaction-item">${iconFor(tx.category)}<div class="transaction-main"><div class="transaction-title"><span>${escapeHtml(tx.description)}</span></div><div class="transaction-meta"><span>${meta.label}</span><span>•</span><span>${personLabel(tx.person)}</span><span>•</span><span>${formatDate(tx.date)}</span>${isBillPayment(tx) ? '<span>•</span><span>fatura paga, sai do saldo</span>' : isWorkTransport(tx) ? '<span>•</span><span>fora dos gastos, sai do saldo</span>' : isAdjustmentTx(tx) ? '<span>•</span><span>ajuste de saldo</span>' : ''}</div></div><span class="transaction-amount amount-out">${money(tx.amount)}</span>${isBillPayment(tx) ? '' : `<button class="transaction-delete" data-edit="${tx.id}" aria-label="Editar lançamento">${icons.sliders}</button><button class="transaction-delete" data-delete="${tx.id}" aria-label="Excluir lançamento">${icons.trash}</button>`}</div>`;
}

function defaultDateForMonth() {
  const current = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  return `${selectedMonth}-${selectedMonth === current ? String(today.getDate()).padStart(2, '0') : '05'}`;
}

function renderTransactionForm(editing) {
  const type = editing?.type || transactionDraftType;
  const category = editing?.category || (type === 'pessoal' ? 'pessoal' : 'mercado');
  const personal = isPersonalTransaction({ type, category });
  const person = editing?.person || activePerson;
  return `<section class="form-card"><div class="panel-heading"><div>
    <h2 class="panel-title">${editing ? 'Editar lançamento' : personal ? 'Novo gasto pessoal' : 'Adicionar lançamento'}</h2></div>${icons.sparkle}</div>
    <form id="transaction-form">
      <div class="field"><label for="description">O que foi?</label><input id="description" name="description" value="${editing ? escapeHtml(editing.description) : ''}" placeholder="Ex.: feira do mês" required /></div>
      <div class="form-row"><div class="field"><label for="amount">Valor</label><input id="amount" name="amount" inputmode="decimal" type="number" min="0.01" step="0.01" value="${editing ? editing.amount : ''}" placeholder="0,00" required /></div><div class="field"><label for="date">Data</label><input id="date" name="date" type="date" value="${editing?.date || defaultDateForMonth()}" required /></div></div>
      <div class="form-row"><div class="field"><label for="category">Categoria</label><select id="category" name="category">${categoryChoices(['fatura'], category === 'ajuste' ? ['ajuste'] : []).filter(([key]) => key !== 'ajuste' || category === 'ajuste').map(([key, meta]) => `<option value="${key}" ${category === key ? 'selected' : ''}>${meta.label}</option>`).join('')}</select></div><div class="field"><label for="type">Tipo</label><select id="type" name="type">${[['variavel', 'Variável'], ['fixo', 'Fixo'], ['pessoal', 'Pessoal']].map(([key, label]) => `<option value="${key}" ${type === key ? 'selected' : ''}>${label}</option>`).join('')}</select></div></div>
      <div class="field" data-newcat${category === 'outros' ? '' : ' hidden'}><label for="new-category">Nome da nova categoria (opcional)</label><input id="new-category" name="newCategory" maxlength="30" placeholder="Ex.: Presentes" autocomplete="off" /><input type="hidden" name="newCategoryIcon" value="" />${iconPickerHtml()}</div>
      <div class="field"><label for="person">Responsável</label><select id="person" name="person" ${personal ? 'disabled' : ''}>${['compartilhado', 'ele', 'ela'].map((key) => `<option value="${key}" ${person === key ? 'selected' : ''}>${personLabel(key)}</option>`).join('')}</select></div>
      <button class="form-submit" type="submit">${editing ? 'Salvar alterações' : 'Salvar lançamento'}</button>
      ${editing ? '<button class="secondary-button" type="button" data-action="cancel-edit" style="width:100%;margin-top:8px">Cancelar edição</button>' : ''}
    </form>
  </section>`;
}

function syncTransactionPerson() {
  const ownerField = document.querySelector('#person');
  const typeField = document.querySelector('#type');
  const categoryField = document.querySelector('#category');
  if (!ownerField || !typeField || !categoryField) return;
  const personal = isPersonalTransaction({ type: typeField.value, category: categoryField.value });
  const editing = state.transactions.find((tx) => tx.id === editingTransactionId);
  ownerField.disabled = personal;
  if (personal) ownerField.value = editing && isPersonalTransaction(editing) ? editing.person : activePerson;
  const note = document.querySelector('#person-note');
  if (note) note.textContent = personal ? `Gasto pessoal vinculado a ${personLabel(ownerField.value)}.` : 'Você pode marcar contas compartilhadas como Casal.';
}

function renderIncomeSection() {
  const incomes = state.incomes.filter((income) => income.date.startsWith(selectedMonth));
  return `<section class="form-card salary-section"><div class="panel-heading"><div><h2 class="panel-title">Salários e receita do mês</h2></div>${icons.wallet}</div>
    <button class="primary-button" data-action="add-salary">${icons.plus} Adicionar salário</button>
    <div class="salary-list">${incomes.length ? incomes.slice().sort((a, b) => b.date.localeCompare(a.date)).map((income) => `<div class="salary-row"><div><strong>${escapeHtml(income.description)}</strong><small>${personLabel(income.person)} · ${salaryDateLabel(income)}</small></div><span class="salary-value amount-in">${money(income.amount)}</span></div>`).join('') : '<p class="helper-note">Nenhum salário ou receita cadastrado neste mês.</p>'}</div>
    <form id="income-form"><div class="field"><label for="income">Total que entrou</label><input id="income" name="income" type="number" min="0" step="0.01" value="${monthIncome()}" required /></div><button class="form-submit" type="submit">Atualizar receita</button></form>
  </section>`;
}

function salaryDateLabel(income) {
  return income.salaryPeriod === 'outro' ? `Outro · ${monthTitle(income.date.slice(0, 7))}` : formatDate(income.date);
}

function renderPlanning() {
  const editing = editingTransactionId ? state.transactions.find((tx) => tx.id === editingTransactionId) : null;
  return `<div class="view">${renderMonthHeader('Planejamento')}
    <div class="planning-grid">${renderTransactionForm(editing)}
      <section class="form-card"><div class="panel-heading"><div><h2 class="panel-title">Limites pessoais</h2></div>${icons.heart}</div><div class="range-block"><div class="range-head"><label for="limit-ele">Limite de ${personLabel('ele')}</label><span class="range-value" id="limit-ele-value">${money(state.limits.ele)}</span></div><input id="limit-ele" type="range" min="0" max="2500" step="50" value="${state.limits.ele}" /></div><div class="range-block"><div class="range-head"><label for="limit-ela">Limite de ${personLabel('ela')}</label><span class="range-value" id="limit-ela-value">${money(state.limits.ela)}</span></div><input id="limit-ela" type="range" min="0" max="2500" step="50" value="${state.limits.ela}" /></div><button class="form-submit" data-action="save-limits">Salvar limites</button></section>
      ${renderIncomeSection()}
    </div>
    <section class="panel" style="margin-top:14px"><div class="panel-heading"><div><h2 class="panel-title">Backup e compartilhamento</h2></div>${icons.download}</div><div class="modal-actions"><button class="secondary-button" data-action="export">${icons.download} Exportar dados</button><button class="secondary-button" data-action="import">${icons.upload} Importar dados</button></div>${hasNovemberBackup() ? `<p class="helper-note">Uma cópia dos dados anteriores à limpeza foi guardada neste aparelho.</p><button class="secondary-button" data-action="export-before-reset" style="width:100%;margin-top:10px">Baixar backup anterior à limpeza de novembro</button>` : ''}</section>
  </div>`;
}

function emptyState(message) { return `<div class="empty">${icons.sparkle}<p>${message}</p></div>`; }

function bindShellEvents() {
  document.querySelectorAll('[data-view]').forEach((el) => el.addEventListener('click', () => {
    activeView = el.dataset.view;
    if (activeView !== 'planning') editingTransactionId = null;
    if (activeView === 'planning' && !editingTransactionId) transactionDraftType = 'variavel';
    render();
  }));
  const tabBar = document.querySelector('.tabbar'); const activeTab = document.querySelector('.tab.active');
  if (tabBar && activeTab) tabBar.scrollLeft = activeTab.offsetLeft - (tabBar.clientWidth - activeTab.offsetWidth) / 2;
  const cardForm = document.querySelector('#card-form');
  if (cardForm) cardForm.addEventListener('submit', (event) => { event.preventDefault(); addCard(new FormData(cardForm)); });
  const cardExpForm = document.querySelector('#cardexp-form');
  if (cardExpForm) cardExpForm.addEventListener('submit', (event) => { event.preventDefault(); addCardExpense(new FormData(cardExpForm)); });
  document.querySelectorAll('[data-card-select]').forEach((el) => el.addEventListener('click', () => { selectedCardId = el.dataset.cardSelect; render(); }));
  document.querySelectorAll('[data-invoice-adjust]').forEach((el) => el.addEventListener('click', () => openInvoiceModal(el.dataset.invoiceAdjust)));
  const instForm = document.querySelector('#inst-form');
  if (instForm) instForm.addEventListener('submit', (event) => { event.preventDefault(); addInstallment(new FormData(instForm)); });
  bindChat();
  document.querySelectorAll('[data-card-paid]').forEach((el) => el.addEventListener('click', (event) => { event.stopPropagation(); toggleCardPaid(el.dataset.cardPaid); }));
  document.querySelectorAll('[data-card-edit]').forEach((el) => el.addEventListener('click', () => openCardModal(el.dataset.cardEdit)));
  document.querySelectorAll('[data-inst-plan]').forEach((el) => el.addEventListener('click', openInstallmentPlanModal));
  document.querySelectorAll('[data-parcel-edit]').forEach((el) => el.addEventListener('click', () => openParcelModal(el.dataset.parcelEdit)));
  document.querySelectorAll('[data-inst-edit]').forEach((el) => el.addEventListener('click', () => openInstallmentModal(el.dataset.instEdit)));
  document.querySelectorAll('[data-inst-delete]').forEach((el) => el.addEventListener('click', () => deleteInstallment(el.dataset.instDelete)));
  document.querySelectorAll('[data-card-delete]').forEach((el) => el.addEventListener('click', () => deleteCard(el.dataset.cardDelete)));
  document.querySelectorAll('[data-cardexp-move]').forEach((el) => el.addEventListener('click', () => openMoveInvoiceModal(el.dataset.cardexpMove)));
  document.querySelectorAll('[data-cardexp-delete]').forEach((el) => el.addEventListener('click', () => deleteCardExpense(el.dataset.cardexpDelete)));
  document.querySelectorAll('[data-log-filter]').forEach((el) => el.addEventListener('click', () => { logFilter = el.dataset.logFilter; render(); }));
  const sortSelect = document.querySelector('#tx-sort');
  if (sortSelect) sortSelect.addEventListener('change', () => { txSort = sortSelect.value; try { localStorage.setItem('casal-financas-sort', txSort); } catch { /* sem armazenamento */ } render(); });
  document.querySelectorAll('[data-filter]').forEach((el) => el.addEventListener('click', () => { activeFilter = el.dataset.filter; render(); }));
  document.querySelectorAll('[data-action]').forEach((el) => el.addEventListener('click', () => handleAction(el.dataset.action)));
  document.querySelectorAll('[data-people-log]').forEach((el) => el.addEventListener('click', () => { openLogFor = openLogFor === el.dataset.peopleLog ? null : el.dataset.peopleLog; render(); }));
  document.querySelectorAll('[data-people-share]').forEach((el) => el.addEventListener('click', () => openShareModal(el.dataset.peopleShare)));
  document.querySelectorAll('[data-bank-connect]').forEach((el) => el.addEventListener('click', connectBank));
  document.querySelectorAll('[data-bank-existing]').forEach((el) => el.addEventListener('click', openBankExistingModal));
  document.querySelectorAll('[data-bank-sync]').forEach((el) => el.addEventListener('click', () => openBankReview(el.dataset.bankSync)));
  document.querySelectorAll('[data-bank-remove]').forEach((el) => el.addEventListener('click', () => removeBankItem(el.dataset.bankRemove)));
  document.querySelectorAll('[data-add-person]').forEach((el) => el.addEventListener('click', openAddPersonModal));
  document.querySelectorAll('[data-people-password]').forEach((el) => el.addEventListener('click', openPasswordModal));
  document.querySelectorAll('[data-people-signout]').forEach((el) => el.addEventListener('click', signOutApp));
  document.querySelectorAll('[data-payment]').forEach((el) => el.addEventListener('click', () => togglePayment(el.dataset.payment)));
  document.querySelectorAll('[data-edit]').forEach((el) => el.addEventListener('click', () => editTransaction(el.dataset.edit)));
  document.querySelectorAll('[data-delete]').forEach((el) => el.addEventListener('click', () => deleteTransaction(el.dataset.delete)));
  document.querySelectorAll('[data-goal]').forEach((el) => el.addEventListener('click', () => {}));
  const form = document.querySelector('#transaction-form');
  if (form) form.addEventListener('submit', (event) => { event.preventDefault(); addTransaction(new FormData(form)); });
  const depositForm = document.querySelector('#deposit-form');
  if (depositForm) depositForm.addEventListener('submit', (event) => { event.preventDefault(); addDeposit(new FormData(depositForm)); });
  document.querySelectorAll('[data-deposit-delete]').forEach((el) => el.addEventListener('click', () => deleteDeposit(el.dataset.depositDelete)));
  const incomeForm = document.querySelector('#income-form');
  if (incomeForm) incomeForm.addEventListener('submit', (event) => { event.preventDefault(); saveIncome(new FormData(incomeForm)); });
  document.querySelector('#type')?.addEventListener('change', syncTransactionPerson);
  document.querySelector('#category')?.addEventListener('change', syncTransactionPerson);
  const limitEle = document.querySelector('#limit-ele');
  const limitEla = document.querySelector('#limit-ela');
  if (limitEle) limitEle.addEventListener('input', () => { document.querySelector('#limit-ele-value').textContent = money(limitEle.value); });
  if (limitEla) limitEla.addEventListener('input', () => { document.querySelector('#limit-ela-value').textContent = money(limitEla.value); });
}

// Busca a versão mais nova sem cache; se mudou, recarrega o app por dentro (sem precisar fechar e abrir).
let updatingApp = false;
async function updateApp() {
  if (updatingApp) return;
  updatingApp = true;
  showToast('Verificando atualização…');
  try {
    const stamp = Date.now();
    const urls = ['./', 'app.js', 'styles.css', 'config.js', 'manifest.json'];
    const results = await Promise.all(urls.map((url) => fetch(`${url}${url === './' ? '?' : '?'}r=${stamp}`, { cache: 'reload' }).then((res) => (res.ok ? res.text() : ''))));
    const match = /APP_VERSION\s*=\s*'([^']+)'/.exec(results[1] || '');
    const latest = match ? match[1] : '';
    if (latest && latest === APP_VERSION) { showToast(`Você já está na versão mais recente (v${APP_VERSION}).`); updatingApp = false; return; }
    showToast(latest ? `Atualizando para a v${latest}…` : 'Atualizando…');
    setTimeout(() => { const url = new URL(location.href); url.searchParams.set('r', String(stamp)); location.replace(url.toString()); }, 600);
  } catch {
    showToast('Sem conexão para atualizar. Tente de novo.');
    updatingApp = false;
  }
}

function openCategoriesModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const close = () => backdrop.remove();
  const draw = () => {
    const list = state.customCategories || [];
    backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="cats-title">
      <div class="modal-head"><div><h2 class="modal-title" id="cats-title">Categorias criadas</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
      ${list.length ? list.map((rec) => `<div class="cat-edit" data-cat="${escapeHtml(rec.id)}"><div class="cat-edit-head">${iconFor(rec.id)}<strong>${escapeHtml(rec.label)}</strong><button class="link-button" type="button" data-cat-delete="${escapeHtml(rec.id)}">remover</button></div>${iconPickerHtml((categoryMeta[rec.id] || {}).icon)}</div>`).join('') : '<p class="helper-note">Nenhuma categoria criada ainda. Escolha Outros ao lançar um gasto e escreva um nome.</p>'}
    </section>`;
    backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
    backdrop.querySelectorAll('.cat-edit .icon-choice').forEach((b) => b.addEventListener('click', () => {
      const id = b.closest('.cat-edit').dataset.cat;
      state.customCategories = state.customCategories.map((rec) => (rec.id === id ? { ...rec, icon: b.dataset.icon } : rec));
      syncCustomCategories(); persist(); render(); draw();
    }));
    backdrop.querySelectorAll('[data-cat-delete]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.catDelete;
      const used = [...state.transactions, ...(state.cardExpenses || [])].filter((item) => item.category === id).length;
      if (used) { showToast(`Há ${used} lançamento(s) nessa categoria. Mude-os antes de remover.`); return; }
      const rec = state.customCategories.find((item) => item.id === id);
      askConfirm(`Remover a categoria “${rec ? rec.label : ''}”?`, 'Remover', () => { state.customCategories = state.customCategories.filter((item) => item.id !== id); syncCustomCategories(); persist(); render(); draw(); });
    }));
  };
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  draw();
}

function openSettingsModal() {
  const items = [
    ['log', icons.list, 'Log', 'tudo o que cada um fez no app'],
    ['people', icons.users, 'Pessoas', 'quem está online e as contas'],
    ['categories', icons.tag, 'Categorias', 'ícones e categorias criadas'],
    ['export', icons.download, 'Exportar backup', 'baixar uma cópia dos dados'],
    ['import', icons.upload, 'Importar backup', 'carregar uma cópia salva'],
    ['password', icons.sliders, 'Trocar minha senha', 'use pelo menos 8 caracteres'],
    ['signout', icons.chevronRight, 'Sair da conta', 'volta para a escolha de perfil']
  ];
  if (guest) { items.splice(0, items.length, ['log', icons.list, 'Log', 'tudo o que foi feito aqui'], ['categories', icons.tag, 'Categorias', 'ícones e categorias criadas'], ['signout', icons.chevronRight, 'Sair do modo convidado', 'volta para a tela de entrada']); }
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
    <div class="modal-head"><div><h2 class="modal-title" id="settings-title">Configurações</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <div class="settings-list">${items.map(([key, icon, title, hint]) => `<button class="settings-item" type="button" data-setting="${key}"><span class="settings-icon">${icon}</span><span class="settings-copy"><strong>${title}</strong><small>${hint}</small></span></button>`).join('')}</div>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelectorAll('[data-setting]').forEach((button) => button.addEventListener('click', () => {
    const key = button.dataset.setting;
    close();
    if (key === 'log' || key === 'people') { activeView = key; editingTransactionId = null; render(); window.scrollTo(0, 0); return; }
    if (key === 'categories') { openCategoriesModal(); return; }
    if (key === 'export') { exportData(); return; }
    if (key === 'import') { document.querySelector('#import-file').click(); return; }
    if (key === 'password') { openPasswordModal(); return; }
    if (key === 'signout') { signOutApp(); }
  }));
}

function handleAction(action) {
  if (action === 'switch-person') { switchPerson(); return; }
  if (!activePerson) { render(); return; }
  if (action === 'prev-month' || action === 'next-month') {
    const [year, month] = selectedMonth.split('-').map(Number);
    const d = new Date(year, month - 1 + (action === 'prev-month' ? -1 : 1), 1);
    selectedMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    persist(); render(); return;
  }
  if (action === 'add-transaction' || action === 'add-personal') {
    editingTransactionId = null;
    transactionDraftType = action === 'add-personal' ? 'pessoal' : 'variavel';
    activeView = 'planning'; render(); document.querySelector('#description')?.focus(); return;
  }
  if (action === 'add-salary') { openSalaryModal(); return; }
  if (action === 'settings') { openSettingsModal(); return; }
  if (action === 'refresh-app') { updateApp(); return; }
  if (action === 'edit-balance') { openBalanceModal(); return; }
  if (action === 'edit-buckets') { openBucketsModal(); return; }
  if (action === 'add-yield') { openYieldModal(); return; }
  if (action === 'edit-payments') { openPaymentsModal(); return; }
  if (action === 'edit-goals') { openGoalModal(); return; }
  if (action === 'cancel-edit') { editingTransactionId = null; render(); return; }
  if (action === 'export-before-reset') { exportPreviousNovemberBackup(); return; }
  if (action === 'export') { exportData(); return; }
  if (action === 'import') { document.querySelector('#import-file').click(); return; }
  if (action === 'save-limits') { const ele = document.querySelector('#limit-ele'); const ela = document.querySelector('#limit-ela'); state.limits = { ele: Number(ele?.value || state.limits.ele), ela: Number(ela?.value || state.limits.ela) }; persist(); showToast('Limites atualizados.'); return; }
}

function addTransaction(formData) {
  if (!activePerson) return false;
  const editing = state.transactions.find((item) => item.id === editingTransactionId);
  const type = formData.get('type');
  const category = formData.get('category');
  const personal = isPersonalTransaction({ type, category });
  const requestedPerson = formData.get('person');
  const person = personal
    ? (editing && isPersonalTransaction(editing) ? editing.person : activePerson)
    : (['ele', 'ela', 'compartilhado'].includes(requestedPerson) ? requestedPerson : activePerson);
  const tx = {
    ...editing,
    id: editing?.id || newRecordId('tx'),
    description: String(formData.get('description') || '').trim(),
    amount: Number(formData.get('amount')),
    category, person, date: formData.get('date'), type,
    createdBy: editing ? (editing.createdBy || (Object.hasOwn(peopleNames, editing.person) ? editing.person : undefined)) : activePerson
  };
  if (!tx.description || !Number.isFinite(tx.amount) || tx.amount <= 0 || !isValidRecordDate(tx.date) || !Object.hasOwn(categoryMeta, category) || !['fixo', 'variavel', 'pessoal'].includes(type)) return false;
  tx.category = resolveCategory(category, formData.get('newCategory'), formData.get('newCategoryIcon'));
  if (editingTransactionId) {
    const index = state.transactions.findIndex((item) => item.id === editingTransactionId);
    if (index < 0) return false;
    state.transactions[index] = tx;
  } else state.transactions.push(tx);
  const wasEditing = Boolean(editingTransactionId);
  editingTransactionId = null;
  transactionDraftType = 'variavel';
  selectedMonth = tx.date.slice(0, 7);
  persist(); activeView = personal && tx.person === activePerson ? 'personal' : 'transactions'; activeFilter = 'todos'; render(); showToast(wasEditing ? 'Lançamento atualizado.' : 'Lançamento salvo no orçamento.');
  return true;
}

function editTransaction(id) {
  if (!state.transactions.some((item) => item.id === id)) return;
  editingTransactionId = id; activeView = 'planning'; render(); document.querySelector('#description')?.focus();
}

function saveIncome(formData) {
  if (!activePerson) return false;
  const amount = Number(formData.get('income'));
  if (!Number.isFinite(amount) || amount < 0) return false;
  const adjustmentId = `income-adjustment-${selectedMonth}`;
  state.incomes = state.incomes.filter((income) => income.id !== adjustmentId);
  const difference = Math.round((amount - monthIncome()) * 100) / 100;
  if (difference !== 0) state.incomes.push({ id: adjustmentId, description: 'Ajuste do total do mês', amount: difference, date: defaultDateForMonth(), person: 'compartilhado', createdBy: activePerson, kind: 'adjustment' });
  persist(); render(); showToast('Receita do mês atualizada.');
  return true;
}

function isValidRecordDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T12:00:00`);
  return Number.isFinite(parsed.getTime()) && `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}` === date;
}

function addSalary(formData) {
  if (!activePerson) return false;
  const amount = Math.round(Number(formData.get('amount')) * 100) / 100;
  const salaryPeriod = formData.get('salaryPeriod');
  if (!['dia5', 'dia20', 'outro'].includes(salaryPeriod)) return false;
  const day = salaryPeriod === 'dia5' ? '05' : salaryPeriod === 'dia20' ? '20' : '01';
  const date = `${selectedMonth}-${day}`;
  const person = formData.get('person') || activePerson;
  if (!Number.isFinite(amount) || amount <= 0 || !isValidRecordDate(date) || !Object.hasOwn(peopleNames, person)) return false;
  state.incomes.push({
    id: newRecordId('salary'),
    description: salaryPeriod === 'outro' ? (String(formData.get('description') || '').trim() || 'Outro') : 'Salario',
    amount,
    date, salaryPeriod, person, createdBy: activePerson, kind: 'salary'
  });
  selectedMonth = date.slice(0, 7);
  persist(); render(); showToast('Salário adicionado à receita do mês.');
  return true;
}

function deleteTransaction(id) {
  const tx = state.transactions.find((item) => item.id === id);
  if (!tx) return;
  askConfirm(`Excluir “${tx.description}”?`, 'Excluir', () => {
    state.transactions = state.transactions.filter((item) => item.id !== id); persist(); render(); showToast('Lançamento removido.');
  });
}

function togglePayment(id) {
  const payment = state.payments.find((item) => item.id === id);
  if (!payment) return;
  payment.done = !payment.done; persist(); render(); showToast(payment.done ? 'Pagamento marcado como feito.' : 'Pagamento voltou para pendente.');
}

function exportData() {
  const payload = { ...state, exportedAt: new Date().toISOString(), app: 'Finanças' };
  downloadBackup(payload, `casal-financas-${selectedMonth}.json`);
}

function downloadBackup(payload, filename) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a');
  link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url); showToast('Backup pronto para compartilhar.');
}

function hasNovemberBackup() { return false; }

function exportPreviousNovemberBackup() { showToast('Não há backup anterior neste endereço.'); }

document.querySelector('#import-file').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; if (!file) return;
  try { offerImport(planImport(JSON.parse(await file.text()))); }
  catch { showToast('Não foi possível ler esse arquivo.'); }
  event.target.value = '';
});

function syncSalaryDescription(modal) {
  const period = modal.querySelector('#salary-period');
  const field = modal.querySelector('#salary-description-field');
  const input = modal.querySelector('#salary-description');
  if (!period || !field || !input) return;
  const isOther = period.value === 'outro';
  field.hidden = !isOther;
  field.style.display = isOther ? 'grid' : 'none';
  input.disabled = !isOther;
}

function applyBalanceAdjustment(target) {
  if (!activePerson || !Number.isFinite(target)) return false;
  const diff = Math.round((target - monthAvailable()) * 100) / 100;
  if (diff === 0) { showToast('O valor já está igual ao do sistema.'); return true; }
  const date = defaultDateForMonth();
  if (diff > 0) {
    state.incomes.push({ id: newRecordId('income-adjust'), description: 'Ajuste de saldo', amount: diff, date, person: 'compartilhado', createdBy: activePerson, kind: 'adjustment' });
  } else {
    state.transactions.push({ id: newRecordId('tx-adjust'), description: 'Ajuste de saldo (baixa)', amount: -diff, category: 'ajuste', person: 'compartilhado', date, type: 'variavel', createdBy: activePerson });
  }
  persist(); render();
  showToast(diff > 0 ? `Entrada de ajuste de ${money(diff)} registrada.` : `Baixa de ajuste de ${money(-diff)} registrada.`);
  return true;
}

function openBalanceModal() {
  if (!activePerson) return;
  const current = Math.round(monthAvailable() * 100) / 100;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="balance-title">
    <div class="modal-head"><div><h2 class="modal-title" id="balance-title">Editar valor atual</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="balance-form">
      <div class="field"><label for="balance-value">Quanto você tem de verdade?</label><input id="balance-value" name="value" type="number" inputmode="decimal" step="0.01" value="${current.toFixed(2)}" required /></div>
      <p class="helper-note" id="balance-preview"></p>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Ajustar</button></div>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  const input = backdrop.querySelector('#balance-value');
  const preview = backdrop.querySelector('#balance-preview');
  const update = () => {
    const diff = Math.round((Number(input.value) - current) * 100) / 100;
    preview.textContent = !Number.isFinite(diff) || input.value === '' ? '' : diff === 0 ? 'Sem diferença.' : diff > 0 ? `Diferença de +${money(diff)}: entra como entrada de ajuste.` : `Diferença de -${money(-diff)}: entra como baixa de ajuste (categoria Ajuste).`;
  };
  input.addEventListener('input', update); update();
  backdrop.querySelector('#balance-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (applyBalanceAdjustment(Number(input.value))) close();
  });
  input.focus(); input.select();
}

function openSalaryModal() {
  if (!activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="salary-modal-title">
    <div class="modal-head"><div><h2 class="modal-title" id="salary-modal-title">Adicionar salário</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <form id="salary-form">
      <div class="field"><label for="salary-person">Salário de quem?</label><select id="salary-person" name="person">${Object.keys(peopleNames).map((person) => `<option value="${person}" ${person === activePerson ? 'selected' : ''}>${personLabel(person)}</option>`).join('')}</select></div>
      <div class="form-row"><div class="field"><label for="salary-amount">Valor líquido recebido</label><input id="salary-amount" name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="0,00" required /></div><div class="field"><label for="salary-period">Tipo de recebimento</label><select id="salary-period" name="salaryPeriod" required><option value="dia5">Salário dia 5</option><option value="dia20">Salário dia 20</option><option value="outro">Outro</option></select></div></div>
      <div class="field" id="salary-description-field" hidden style="display:none"><label for="salary-description">Descrição (opcional)</label><input id="salary-description" name="description" maxlength="120" placeholder="Ex.: bônus ou renda extra" disabled /></div>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Adicionar salário</button></div>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelector('#salary-period').addEventListener('change', () => syncSalaryDescription(backdrop));
  syncSalaryDescription(backdrop);
  backdrop.querySelector('#salary-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (addSalary(new FormData(event.currentTarget))) close();
  });
  backdrop.querySelector('#salary-amount')?.focus();
}

function openPaymentsModal() {
  if (!activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="payments-modal-title">
    <div class="modal-head"><div><h2 class="modal-title" id="payments-modal-title">Editar pagamentos</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    <div class="payment-list">${state.payments.slice().sort((a, b) => a.day - b.day).map(paymentRow).join('') || emptyState('Nenhum pagamento cadastrado.')}</div>
    ${state.payments.length ? `<form id="payment-edit-form" style="margin-top:22px">
      <div class="field"><label for="payment-edit-id">Qual pagamento você quer editar?</label><select id="payment-edit-id" name="id">${state.payments.slice().sort((a, b) => a.day - b.day).map((payment) => `<option value="${escapeHtml(payment.id)}">${escapeHtml(payment.description)}</option>`).join('')}</select></div>
      <div class="field"><label for="payment-edit-description">Descrição</label><input id="payment-edit-description" name="description" maxlength="120" required /></div>
      <div class="form-row"><div class="field"><label for="payment-edit-amount">Valor</label><input id="payment-edit-amount" name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" required /></div><div class="field"><label for="payment-edit-day">Dia do vencimento</label><input id="payment-edit-day" name="day" type="number" inputmode="numeric" min="1" max="31" step="1" required /></div></div>
      <div class="field"><label for="payment-edit-detail">Observação (opcional)</label><input id="payment-edit-detail" name="detail" maxlength="160" placeholder="Ex.: débito automático" /></div>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar alterações</button></div>
    </form>` : ''}
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  backdrop.querySelectorAll('[data-payment]').forEach((button) => button.addEventListener('click', () => {
    togglePayment(button.dataset.payment);
    const payment = state.payments.find((item) => item.id === button.dataset.payment);
    button.classList.toggle('done', Boolean(payment?.done));
    button.setAttribute('aria-label', payment?.done ? 'Marcar como pendente' : 'Marcar como pago');
  }));
  if (state.payments.length) {
    backdrop.querySelector('#payment-edit-id').addEventListener('change', () => fillPaymentEditor(backdrop));
    fillPaymentEditor(backdrop);
    backdrop.querySelector('#payment-edit-form').addEventListener('submit', (event) => {
      event.preventDefault();
      if (savePaymentEdit(new FormData(event.currentTarget))) close();
    });
  }
}

function fillPaymentEditor(modal) {
  const select = modal.querySelector('#payment-edit-id');
  const payment = select.value ? state.payments.find((item) => item.id === select.value) : state.payments.slice().sort((a, b) => a.day - b.day)[0];
  if (!payment) return;
  select.value = payment.id;
  modal.querySelector('#payment-edit-description').value = payment.description;
  modal.querySelector('#payment-edit-amount').value = String(payment.amount);
  modal.querySelector('#payment-edit-day').value = String(payment.day);
  modal.querySelector('#payment-edit-detail').value = /^vence dia\s+\d+$/i.test(String(payment.detail || '').trim()) ? '' : payment.detail || '';
}

function savePaymentEdit(formData) {
  if (!activePerson) return false;
  const index = state.payments.findIndex((item) => item.id === formData.get('id'));
  const description = String(formData.get('description') || '').trim();
  const amount = Math.round(Number(formData.get('amount')) * 100) / 100;
  const day = Number(formData.get('day'));
  if (index < 0 || !description || !Number.isFinite(amount) || amount <= 0 || !Number.isInteger(day) || day < 1 || day > 31) return false;
  const detail = String(formData.get('detail') || '').trim() || `vence dia ${day}`;
  state.payments[index] = { ...state.payments[index], description, amount, day, detail };
  persist(); render(); showToast('Pagamento atualizado.');
  return true;
}

function openGoalModal() {
  if (!activePerson) return;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="goal-modal-title">
    <div class="modal-head"><div><h2 class="modal-title" id="goal-modal-title">Editar metas</h2></div><button class="modal-close" data-close-modal aria-label="Fechar">×</button></div>
    ${state.goals.length ? `<form id="goal-edit-form">
      <div class="field"><label for="goal-edit-id">Qual meta você quer editar?</label><select id="goal-edit-id" name="id">${state.goals.map((goal) => `<option value="${escapeHtml(goal.id)}">${escapeHtml(goal.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="goal-edit-name">Nome da meta</label><input id="goal-edit-name" name="name" maxlength="120" required /></div>
      <div class="field"><label for="goal-edit-caption">Descrição (opcional)</label><input id="goal-edit-caption" name="caption" maxlength="160" /></div>
      <div class="form-row"><div class="field"><label for="goal-edit-saved">Já guardamos</label><input id="goal-edit-saved" name="saved" type="number" inputmode="decimal" min="0" step="0.01" required /></div><div class="field"><label for="goal-edit-target">Valor-alvo</label><input id="goal-edit-target" name="target" type="number" inputmode="decimal" min="0.01" step="0.01" required /></div></div>
      <div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Cancelar</button><button class="form-submit" type="submit">Salvar alterações</button></div>
    </form>` : emptyState('Não há metas cadastradas para editar.')}
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', close));
  backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
  if (state.goals.length) {
    backdrop.querySelector('#goal-edit-id').addEventListener('change', () => fillGoalEditor(backdrop));
    fillGoalEditor(backdrop);
    backdrop.querySelector('#goal-edit-form').addEventListener('submit', (event) => {
      event.preventDefault();
      if (saveGoalEdit(new FormData(event.currentTarget))) close();
    });
  }
}

function fillGoalEditor(modal) {
  const select = modal.querySelector('#goal-edit-id');
  const goal = select.value ? state.goals.find((item) => item.id === select.value) : state.goals[0];
  if (!goal) return;
  select.value = goal.id;
  modal.querySelector('#goal-edit-name').value = goal.name;
  modal.querySelector('#goal-edit-caption').value = goal.caption || '';
  modal.querySelector('#goal-edit-saved').value = String(goal.saved);
  modal.querySelector('#goal-edit-target').value = String(goal.target);
}

function saveGoalEdit(formData) {
  if (!activePerson) return false;
  const index = state.goals.findIndex((item) => item.id === formData.get('id'));
  const name = String(formData.get('name') || '').trim();
  const saved = Math.round(Number(formData.get('saved')) * 100) / 100;
  const target = Math.round(Number(formData.get('target')) * 100) / 100;
  if (index < 0 || !name || !Number.isFinite(saved) || saved < 0 || !Number.isFinite(target) || target <= 0) return false;
  const caption = String(formData.get('caption') || '').trim();
  state.goals[index] = { ...state.goals[index], name, caption, saved, target };
  persist(); render(); showToast('Meta atualizada.');
  return true;
}

function showToast(message) {
  document.querySelector('.toast')?.remove(); const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message; document.body.appendChild(toast); setTimeout(() => toast.remove(), 2600);
}

// Sem zoom: bloqueia o gesto de pinça e o toque duplo (o iOS ignora parte do meta viewport).
['gesturestart', 'gesturechange', 'gestureend'].forEach((name) => document.addEventListener(name, (event) => event.preventDefault()));
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => { const now = Date.now(); if (now - lastTouchEnd < 300) event.preventDefault(); lastTouchEnd = now; }, { passive: false });

boot();
