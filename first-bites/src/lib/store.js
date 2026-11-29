// FIRST BITES – zentrales State Management + Persistenz
// Lokal: localStorage (bleibt auf diesem Gerät). Optional: private Cloud-Sicherung im eigenen claude.ai-Konto
// (Artifact-Datenbank, Pfad data/users/<id>/ – nur für die angemeldete Person lesbar).
import { todayISO, uid, addDays } from './logic.js';

export const STORAGE_KEY = 'firstbites.state.v1';
export const SCHEMA_VERSION = 1;

export function emptyState() {
  return {
    v: SCHEMA_VERSION,
    updatedAt: 0,
    onboarded: false,
    child: {
      name: '', birthDate: '', startDate: '', prematureWeeks: 0,
      readiness: {}, grasp: 'auto', milk: '', method: 'mix',
      allergies: [], intolerances: '', diet: 'omni', excludeFoods: [], mealsOverride: null
    },
    foods: {}, // { [foodId]: { status, firstTried, updated, count, note } }
    foodLog: [], // { id, date, foodId, status }
    allergens: {}, // { [id]: { exposures: [{ id, date, form, reaction, note }], reminder, paused } }
    plan: {}, // { [date]: [{ id, slot, recipeId, auto, served, note }] }
    favorites: [],
    shopping: { items: [], weekStart: null, usePantry: true },
    pantry: [],
    gut: [],
    settings: { cloud: false, theme: 'system', reminders: true, planSeed: 0, skipAllergens: [] }
  };
}

export function migrate(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const s = { ...base, ...raw, child: { ...base.child, ...(raw.child || {}) }, settings: { ...base.settings, ...(raw.settings || {}) }, shopping: { ...base.shopping, ...(raw.shopping || {}) } };
  ['foodLog', 'pantry', 'gut', 'favorites'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });
  ['foods', 'allergens', 'plan'].forEach(k => { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; });
  s.v = SCHEMA_VERSION;
  return s;
}

export function validateImport(obj) {
  if (!obj || typeof obj !== 'object') return 'Die Datei enthält kein gültiges FIRST-BITES-Backup.';
  if (obj.app !== 'first-bites' || !obj.data) return 'Das ist kein FIRST-BITES-Backup (Kennung fehlt).';
  if (typeof obj.data.child !== 'object') return 'Im Backup fehlen die Profildaten.';
  return null;
}

export function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? migrate(JSON.parse(raw)) : null;
  } catch (e) { return null; }
}
export function saveLocal(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
}
export function clearLocal() { try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* nicht verfügbar */ } }
export function localAvailable() { try { const k = '__fb_test'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch (e) { return false; } }

export function exportPayload(state) {
  return JSON.stringify({ app: 'first-bites', schema: SCHEMA_VERSION, exportedAt: new Date().toISOString(), data: state }, null, 2);
}

// ——— Reducer ———
function setFoodStatus(s, foodId, status, date = todayISO()) {
  const prev = s.foods[foodId] || {};
  const firstTried = status !== 'new' ? (prev.firstTried || date) : prev.firstTried;
  const foods = { ...s.foods, [foodId]: { ...prev, status, firstTried, updated: date, count: (prev.count || 0) + (status === 'offered' || status === 'tolerated' || status === 'favorite' ? 1 : 0) } };
  const foodLog = [...s.foodLog, { id: uid(), date, foodId, status }];
  return { ...s, foods, foodLog };
}

export function reducer(s, a) {
  const next = inner(s, a);
  if (next === s) return s;
  return { ...next, updatedAt: Date.now() };
}

function inner(s, a) {
  switch (a.type) {
    case 'replace': return migrate(a.state);
    case 'child': return { ...s, child: { ...s.child, ...a.patch } };
    case 'onboarded': return { ...s, onboarded: true };
    case 'settings': return { ...s, settings: { ...s.settings, ...a.patch } };
    case 'foodStatus': return setFoodStatus(s, a.foodId, a.status, a.date);
    case 'foodNote': return { ...s, foods: { ...s.foods, [a.foodId]: { ...(s.foods[a.foodId] || { status: 'new' }), note: a.note } } };
    case 'bulkFoods': return a.ids.reduce((acc, id) => (acc.foods[id]?.status && acc.foods[id].status !== 'new' ? acc : setFoodStatus(acc, id, a.status, a.date)), s);
    case 'exposure': {
      const cur = s.allergens[a.allergen] || { exposures: [] };
      const exposures = [...(cur.exposures || []), { id: uid(), date: a.date || todayISO(), form: a.form || '', reaction: a.reaction || 'none', note: a.note || '' }];
      let next = { ...s, allergens: { ...s.allergens, [a.allergen]: { ...cur, exposures } } };
      return next;
    }
    case 'deleteExposure': {
      const cur = s.allergens[a.allergen];
      if (!cur) return s;
      return { ...s, allergens: { ...s.allergens, [a.allergen]: { ...cur, exposures: cur.exposures.filter(e => e.id !== a.id) } } };
    }
    case 'allergenFlag': {
      const cur = s.allergens[a.allergen] || { exposures: [] };
      return { ...s, allergens: { ...s.allergens, [a.allergen]: { ...cur, ...a.patch } } };
    }
    case 'setPlan': return { ...s, plan: a.plan };
    case 'planDay': return { ...s, plan: { ...s.plan, [a.date]: a.meals } };
    case 'addMeal': return { ...s, plan: { ...s.plan, [a.date]: sortMeals([...(s.plan[a.date] || []), { id: uid(), slot: a.slot, recipeId: a.recipeId, auto: false }]) } };
    case 'updateMeal': return { ...s, plan: { ...s.plan, [a.date]: sortMeals((s.plan[a.date] || []).map(m => (m.id === a.id ? { ...m, ...a.patch, auto: false } : m))) } };
    case 'removeMeal': return { ...s, plan: { ...s.plan, [a.date]: (s.plan[a.date] || []).filter(m => m.id !== a.id) } };
    case 'moveMeal': {
      const m = (s.plan[a.from] || []).find(x => x.id === a.id);
      if (!m) return s;
      const plan = { ...s.plan, [a.from]: (s.plan[a.from] || []).filter(x => x.id !== a.id) };
      plan[a.to] = sortMeals([...(plan[a.to] || []).filter(x => !(x.slot === a.slot && x.auto)), { ...m, slot: a.slot || m.slot, auto: false, served: false }]);
      return { ...s, plan };
    }
    case 'serveMeal': {
      let next = { ...s, plan: { ...s.plan, [a.date]: (s.plan[a.date] || []).map(m => (m.id === a.id ? { ...m, served: a.served, auto: false } : m)) } };
      if (a.served) {
        (a.foods || []).forEach(id => { const st = next.foods[id]?.status; if (!st || st === 'new') next = setFoodStatus(next, id, 'offered', a.date); });
        (a.exposures || []).forEach(e => { next = inner(next, { type: 'exposure', allergen: e.allergen, date: a.date, form: e.form, reaction: e.reaction }); });
      }
      return next;
    }
    case 'favorite': {
      const has = s.favorites.includes(a.recipeId);
      return { ...s, favorites: has ? s.favorites.filter(x => x !== a.recipeId) : [...s.favorites, a.recipeId] };
    }
    case 'shopping': return { ...s, shopping: { ...s.shopping, ...a.patch } };
    case 'shopItem': return { ...s, shopping: { ...s.shopping, items: s.shopping.items.map(i => (i.id === a.id ? { ...i, ...a.patch } : i)) } };
    case 'shopAdd': return { ...s, shopping: { ...s.shopping, items: [...s.shopping.items, { id: uid(), checked: false, custom: true, ...a.item }] } };
    case 'shopRemove': return { ...s, shopping: { ...s.shopping, items: s.shopping.items.filter(i => i.id !== a.id) } };
    case 'pantryAdd': return { ...s, pantry: [...s.pantry, { id: uid(), ...a.item }] };
    case 'pantryUpdate': return { ...s, pantry: s.pantry.map(p => (p.id === a.id ? { ...p, ...a.patch } : p)) };
    case 'pantryRemove': return { ...s, pantry: s.pantry.filter(p => p.id !== a.id) };
    case 'gutAdd': return { ...s, gut: [...s.gut, { id: uid(), ...a.entry }].sort((x, y) => (y.date + (y.time || '')).localeCompare(x.date + (x.time || ''))) };
    case 'gutRemove': return { ...s, gut: s.gut.filter(g => g.id !== a.id) };
    case 'reset': return { ...emptyState(), settings: { ...emptyState().settings, theme: s.settings.theme } };
    default: return s;
  }
}
const ORDER = { breakfast: 0, lunch: 1, dinner: 2 };
function sortMeals(ms) { return [...ms].sort((a, b) => ORDER[a.slot] - ORDER[b.slot]); }

// ——— Beispielprofil (klar gekennzeichnet, für die Vorschau) ———
export function demoState() {
  const t = todayISO();
  const s = emptyState();
  s.onboarded = true;
  s.demo = true;
  s.child = { ...s.child, name: 'Beispielkind', birthDate: addDays(t, -215), startDate: addDays(t, -16), readiness: { sitzen: true, kopf: true, zunge: true, interesse: true, mund: true }, milk: 'stillen', method: 'mix' };
  const tried = [['avocado', -16, 'favorite'], ['kuerbis', -15, 'tolerated'], ['karotte', -14, 'tolerated'], ['haehnchenkeule', -13, 'tolerated'], ['brokkoli', -12, 'disliked'], ['suesskartoffel', -11, 'favorite'], ['pastinake', -10, 'tolerated'], ['ei', -9, 'tolerated'], ['birne', -8, 'favorite'], ['rind', -6, 'tolerated'], ['banane', -4, 'offered'], ['erdnuss', -2, 'offered']];
  tried.forEach(([id, d, st]) => { s.foods[id] = { status: st, firstTried: addDays(t, d), updated: addDays(t, d), count: 2 }; s.foodLog.push({ id: uid(), date: addDays(t, d), foodId: id, status: st }); });
  s.allergens.ei = { exposures: [-9, -8, -7].map(d => ({ id: uid(), date: addDays(t, d), form: 'Hartgekochtes Ei im Kürbisbrei', reaction: 'none', note: '' })) };
  s.allergens.erdnuss = { exposures: [{ id: uid(), date: addDays(t, -2), form: 'Erdnussmus im Apfelmus', reaction: 'none', note: '' }, { id: uid(), date: addDays(t, -1), form: 'Erdnussmus im Apfelmus', reaction: 'none', note: '' }] };
  s.gut = [
    { id: uid(), date: addDays(t, -1), time: '09:10', kind: 'stool', consistency: 'cremig', color: 'orange', note: 'Nach Kürbis' },
    { id: uid(), date: addDays(t, -3), time: '17:40', kind: 'stool', consistency: 'weich', color: 'braun', bloating: true, note: '' }
  ];
  s.pantry = [
    { id: uid(), name: 'Fleischbrei-Würfel', recipeId: 'fleischbrei', foodId: 'haehnchenkeule', type: 'tk_portion', qty: 8, unit: 'Würfel', preparedAt: addDays(t, -12), frozenAt: addDays(t, -12) },
    { id: uid(), name: 'Avocado', foodId: 'avocado', type: 'frisch', qty: 2, unit: 'Stk', preparedAt: t }
  ];
  return s;
}
