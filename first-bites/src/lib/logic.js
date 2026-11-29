// FIRST BITES – Fachlogik (rein funktional, testbar)
import { FOODS, FOOD_MAP, SHOP_SECTION, SHOP_SECTIONS } from '../data/foods.js';
import { RECIPES, RECIPE_MAP } from '../data/recipes.js';
import { ALLERGENS, READINESS, FOUR_WEEKS, LITTLE_BITES, MEAL_FREQ, PANTRY_TYPES } from '../data/knowledge.js';

// ——— Datum ———
export const DAY = 86400000;
export function iso(d) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); }
export function todayISO() { return iso(new Date()); }
export function parseISO(s) { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
export function addDays(s, n) { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
export function diffDays(a, b) { return Math.round((parseISO(a) - parseISO(b)) / DAY); }
export function weekStart(s) { const d = parseISO(s); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return iso(d); }
export function weekDays(s) { const st = weekStart(s); return Array.from({ length: 7 }, (_, i) => addDays(st, i)); }
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const MON = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'];
const MON_L = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export function wd(s) { return WD[parseISO(s).getDay()]; }
export function fmtDate(s, long = false) { if (!s) return '–'; const d = parseISO(s); return `${d.getDate()}. ${long ? MON_L[d.getMonth()] : MON[d.getMonth()]}${long ? ' ' + d.getFullYear() : ''}`; }
export function fmtDay(s) { const t = todayISO(); const n = diffDays(s, t); if (n === 0) return 'Heute'; if (n === -1) return 'Gestern'; if (n === 1) return 'Morgen'; return `${wd(s)}, ${fmtDate(s)}`; }
export function monthLabel(s) { const d = parseISO(s); return `${MON_L[d.getMonth()]} ${d.getFullYear()}`; }
export function uid() { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4); }

// ——— Alter ———
export function ageAt(birth, at, prematureWeeks = 0) {
  if (!birth) return null;
  const b = parseISO(birth); const a = parseISO(at);
  if (a < b) return null;
  let days = Math.round((a - b) / DAY) - (prematureWeeks || 0) * 7;
  if (days < 0) days = 0;
  let months = (a.getFullYear() - b.getFullYear()) * 12 + (a.getMonth() - b.getMonth());
  if (a.getDate() < b.getDate()) months -= 1;
  const corrMonths = days / 30.4375;
  const exactMonths = prematureWeeks ? corrMonths : months + (a.getDate() >= b.getDate() ? (a.getDate() - b.getDate()) / 30.4375 : (a.getDate() + 30.4375 - b.getDate()) / 30.4375);
  return { days, weeks: Math.floor(days / 7), months: prematureWeeks ? Math.floor(corrMonths) : months, exact: exactMonths };
}
export function ageLabel(age) {
  if (!age) return '–';
  if (age.months < 1) return `${age.weeks} Wochen`;
  const rest = Math.floor((age.exact - age.months) * 4.345);
  if (age.months >= 24) return `${Math.floor(age.months / 12)} Jahre`;
  return `${age.months} Mon.${rest > 0 ? ` ${rest} Wo.` : ''}`;
}

// ——— Beikostreife ———
export function readiness(child, at = todayISO()) {
  const core = READINESS.filter(r => r.core);
  const met = core.filter(r => child.readiness?.[r.id]);
  const allCore = met.length === core.length;
  const age = ageAt(child.birthDate, at, child.prematureWeeks);
  const tooEarly = age ? age.weeks < 17 : false;
  const early = age ? age.weeks >= 17 && age.exact < 5.5 : false;
  const late = age ? age.exact >= 7 && !allCore : false;
  let status = 'unknown';
  if (allCore && !tooEarly) status = 'ready';
  else if (tooEarly) status = 'tooEarly';
  else status = 'notYet';
  return { core, met, allCore, tooEarly, early, late, status, age };
}

export function started(child, at = todayISO()) { return !!child.startDate && diffDays(at, child.startDate) >= 0; }
export function beikostWeek(child, at = todayISO()) { if (!started(child, at)) return 0; return Math.floor(diffDays(at, child.startDate) / 7) + 1; }

// Stufe der Lebensmittel (1–4), die zum Entwicklungsstand passt
export function graspFor(child, at = todayISO()) {
  if (child.grasp && child.grasp !== 'auto') return child.grasp;
  const age = ageAt(child.birthDate, at, child.prematureWeeks);
  if (!age) return 'palmar';
  if (age.exact >= 9.5) return 'pinzette';
  if (age.exact >= 7.5) return 'rechen';
  return 'palmar';
}
export function stageFor(child, at = todayISO()) {
  if (!started(child, at)) return 0;
  const age = ageAt(child.birthDate, at, child.prematureWeeks);
  const m = age ? age.exact : 6;
  let s = m >= 12 ? 4 : m >= 9.5 ? 3 : m >= 8 ? 2 : 1;
  const g = graspFor(child, at);
  if (g === 'pinzette') s = Math.max(s, 3);
  else if (g === 'rechen') s = Math.max(s, 2);
  if (m < 12 && s > 3) s = 3;
  // In den ersten zwei Beikostwochen behutsam: maximal Stufe 2
  if (beikostWeek(child, at) <= 2 && s > 2 && m < 12) s = 2;
  return s;
}
export const PHASES = [
  { id: 0, name: 'Vorbereitung', en: 'Getting Ready' },
  { id: 1, name: 'Erste Bissen', en: 'First Tastes' },
  { id: 2, name: 'Entdecken', en: 'Exploring' },
  { id: 3, name: 'Vielfalt', en: 'Variety' },
  { id: 4, name: 'Familientisch', en: 'Family Table' }
];
export function phaseFor(child, at = todayISO()) {
  if (!started(child, at)) return 0;
  const age = ageAt(child.birthDate, at, child.prematureWeeks);
  const m = age ? age.exact : 6;
  const w = beikostWeek(child, at);
  if (m >= 12) return 4;
  if (w <= 4 || m < 7) return 1;
  if (m < 9) return 2;
  return 3;
}
export function mealsPerDay(child, at = todayISO()) {
  if (child.mealsOverride) return child.mealsOverride;
  if (!started(child, at)) return 0;
  if (beikostWeek(child, at) <= 4) return 1;
  const age = ageAt(child.birthDate, at, child.prematureWeeks);
  const m = age ? age.exact : 6;
  return (MEAL_FREQ.find(f => m >= f.from && m < f.to) || MEAL_FREQ[0]).meals;
}
export function slotsFor(n) { return n >= 3 ? ['breakfast', 'lunch', 'dinner'] : n === 2 ? ['breakfast', 'lunch'] : n === 1 ? ['lunch'] : []; }
export const SLOT_LABEL = { breakfast: 'Frühstück', lunch: 'Mittag', dinner: 'Abend' };

// ——— Lebensmittel- & Rezeptauswertung ———
export function recipeFoods(r) { return [...new Set(r.ing.map(i => i.food).filter(Boolean))]; }
export function recipeAllergens(r) {
  const s = new Set();
  r.ing.forEach(i => { const f = FOOD_MAP[i.food]; if (f?.a) s.add(f.a); });
  return [...s];
}
export function recipeNutrients(r) {
  const o = {};
  recipeFoods(r).forEach(id => { const f = FOOD_MAP[id]; Object.entries(f.n).forEach(([k, v]) => { o[k] = Math.max(o[k] || 0, v); }); });
  return o;
}
export function recipeGluten(r) { return recipeFoods(r).some(id => FOOD_MAP[id].gl); }
export function isIronRich(r) { return (recipeNutrients(r).fe || 0) >= 2; }

const DIET_ALLOW = {
  omni: () => true,
  pescetarisch: f => f.diet !== 'meat',
  vegetarisch: f => f.diet !== 'meat' && f.diet !== 'fish',
  vegan: f => f.diet === 'plant'
};
export function foodAllowedByDiet(f, diet = 'omni') { return (DIET_ALLOW[diet] || DIET_ALLOW.omni)(f); }

// Allergenstatus aus den dokumentierten Gaben
export function allergenStatus(state, id, at = todayISO()) {
  const a = state.allergens[id] || { exposures: [] };
  const ex = [...(a.exposures || [])].sort((x, y) => x.date.localeCompare(y.date));
  const known = (state.child.allergies || []).includes(id);
  const reacted = ex.some(e => e.reaction === 'mild' || e.reaction === 'severe');
  const clean = ex.filter(e => e.reaction === 'none' || e.reaction === 'unsure');
  let status = 'neu';
  if (known) status = 'bekannt';
  else if (reacted || a.paused) status = 'pausiert';
  else if (clean.length >= 3) status = 'etabliert';
  else if (ex.length > 0) status = 'einfuehrung';
  const first = ex[0]?.date || null;
  const last = ex[ex.length - 1]?.date || null;
  let next = null;
  if (status === 'einfuehrung' && last) next = addDays(last, 1);
  else if (status === 'etabliert' && last) next = addDays(last, 7);
  const due = !!next && diffDays(at, next) >= 0;
  return { status, first, last, next, due, count: ex.length, exposures: ex };
}
export const ALLERGEN_STATUS_LABEL = { neu: 'Noch nicht eingeführt', einfuehrung: 'In Einführung', etabliert: 'Eingeführt', pausiert: 'Pausiert – ärztlich abklären', bekannt: 'Bekannte Allergie' };

const ALLERGEN_ORDER = ['ei', 'erdnuss', 'milch', 'weizen', 'fisch', 'sesam', 'soja', 'nuesse', 'schalentiere'];
// Welches Allergen sollte als nächstes neu eingeführt werden? (nur eines gleichzeitig)
export function nextAllergen(state, at = todayISO()) {
  const child = state.child;
  if (!started(child, at)) return null;
  const w = beikostWeek(child, at);
  const inIntro = ALLERGEN_ORDER.find(id => allergenStatus(state, id, at).status === 'einfuehrung');
  if (inIntro) return inIntro;
  if (w < 2) return null; // Woche 1: Einstieg ohne neue Allergene (Handbuch S. 80)
  const allowedByStage = id => {
    const st = stageFor(child, at);
    if (id === 'schalentiere') return st >= 3;
    return true;
  };
  return ALLERGEN_ORDER.find(id => allergenStatus(state, id, at).status === 'neu' && allowedByStage(id) && !(state.settings.skipAllergens || []).includes(id)) || null;
}

// Rezept für das Kind geeignet?
export function recipeFit(state, r, at = todayISO(), { allowAllergen = null, ignoreStage = false } = {}) {
  const child = state.child;
  const reasons = [];
  const st = stageFor(child, at) || 1;
  if (!ignoreStage && r.stage > st) reasons.push('stage');
  const foods = recipeFoods(r);
  for (const id of foods) {
    const f = FOOD_MAP[id];
    if (!foodAllowedByDiet(f, child.diet)) { reasons.push('diet'); break; }
  }
  if (foods.some(id => (child.excludeFoods || []).includes(id) || state.foods[id]?.status === 'reaction')) reasons.push('excluded');
  const allergens = recipeAllergens(r);
  const unknown = [];
  for (const a of allergens) {
    const s = allergenStatus(state, a, at).status;
    if (s === 'bekannt' || s === 'pausiert') reasons.push('allergy');
    else if (s === 'neu' || s === 'einfuehrung') unknown.push(a);
  }
  if (unknown.length > 1) reasons.push('multiNew');
  else if (unknown.length === 1 && unknown[0] !== allowAllergen) reasons.push('newAllergen');
  return { ok: reasons.length === 0, reasons, newAllergens: unknown };
}

// Deterministischer Zufall
function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }

function inSeason(f, month) { if (!f.s) return true; const [a, b] = f.s; return a <= b ? month >= a && month <= b : month >= a || month <= b; }

// Bewertung eines Rezepts für einen Slot
function scoreRecipe(state, r, ctx) {
  const n = recipeNutrients(r);
  const month = parseISO(ctx.date).getMonth() + 1;
  let s = 0;
  if (!ctx.ironToday && (n.fe || 0) >= 2) s += 6;
  else if ((n.fe || 0) >= 1) s += 1.5;
  if (n.fa) s += 1;
  if (n.dha) s += ctx.fishThisWeek ? 0.5 : 2.5;
  if (n.ch) s += 0.8;
  if (n.c && !ctx.ironToday) s += 0.6;
  const foods = recipeFoods(r);
  const seasonal = foods.filter(id => inSeason(FOOD_MAP[id], month)).length / Math.max(1, foods.length);
  s += seasonal * 1.2;
  const used = ctx.recent[r.id] || 0;
  s -= used * (ctx.week1 ? 0.6 : 2.2);
  if (state.favorites?.includes(r.id)) s += 1.2;
  foods.forEach(id => { const st = state.foods[id]?.status; if (st === 'favorite') s += 0.5; if (st === 'disliked') s -= 0.4; });
  if (ctx.dueAllergens.some(a => recipeAllergens(r).includes(a))) s += 3;
  if (ctx.introAllergen && recipeAllergens(r).includes(ctx.introAllergen)) s += 14 + (r.cats.includes('first') ? 5 : 0) - (recipeAllergens(r).length - 1) * 2;
  if (state.child.method === 'blw' && r.cats.includes('finger')) s += 1;
  if (state.child.method === 'brei' && r.cats.includes('finger') && !r.brei) s -= 2;
  if (r.cats.includes('first') && ctx.phase === 1) s += 1.5;
  return s + ctx.rand() * 1.5;
}

// Erzeugt Mahlzeiten für einen Tag
export function planDay(state, date, existing = [], recentCounts = {}) {
  const child = state.child;
  if (!started(child, date)) return [];
  const n = mealsPerDay(child, date);
  const slots = slotsFor(n);
  const rand = seeded(date + (child.name || '') + (state.settings.planSeed || 0));
  const week = beikostWeek(child, date);
  const intro = nextAllergen(state, date);
  const introStatus = intro ? allergenStatus(state, intro, date) : null;
  // Allergen-Einführung: an drei aufeinanderfolgenden Tagen, eine Gabe pro Tag (vormittags)
  const introToday = intro && (introStatus.status === 'einfuehrung' ? (!introStatus.last || diffDays(date, introStatus.last) >= 1) : true) ? intro : null;
  const dueAllergens = ALLERGENS.map(a => a.id).filter(id => { const s = allergenStatus(state, id, date); return s.status === 'etabliert' && s.due; });
  const keep = existing.filter(m => !m.auto);
  const out = [...keep];
  const used = { ...recentCounts };
  let ironToday = keep.some(m => RECIPE_MAP[m.recipeId] && isIronRich(RECIPE_MAP[m.recipeId]));
  let introPlaced = keep.some(m => introToday && RECIPE_MAP[m.recipeId] && recipeAllergens(RECIPE_MAP[m.recipeId]).includes(introToday));
  for (const slot of slots) {
    if (out.some(m => m.slot === slot)) continue;
    const placeIntro = introToday && !introPlaced && slot !== 'dinner';
    const cands = RECIPES.filter(r => r.auto && r.meal.includes(slot))
      .filter(r => recipeFit(state, r, date, { allowAllergen: placeIntro ? introToday : null }).ok);
    if (!cands.length) continue;
    const ctx = { date, ironToday, recent: used, week1: week === 1, dueAllergens, introAllergen: placeIntro ? introToday : null, rand, phase: phaseFor(child, date), fishThisWeek: Object.keys(used).some(id => RECIPE_MAP[id] && recipeAllergens(RECIPE_MAP[id]).includes('fisch')) };
    const ranked = cands.map(r => [r, scoreRecipe(state, r, ctx)]).sort((a, b) => b[1] - a[1]);
    const pick = ranked[0][0];
    out.push({ id: uid(), slot, recipeId: pick.id, auto: true });
    used[pick.id] = (used[pick.id] || 0) + 1;
    if (isIronRich(pick)) ironToday = true;
    if (introToday && recipeAllergens(pick).includes(introToday)) introPlaced = true;
  }
  const order = { breakfast: 0, lunch: 1, dinner: 2 };
  return out.sort((a, b) => order[a.slot] - order[b.slot]);
}

export function planRange(state, dates) {
  const plan = { ...state.plan };
  const recent = {};
  // Simulierte Allergen-Gaben, damit Einführung (3 Tage) und Wiederholung (wöchentlich) über die Woche fortgeschrieben werden
  const sim = Object.fromEntries(ALLERGENS.map(a => [a.id, { ...(state.allergens[a.id] || {}), exposures: [...(state.allergens[a.id]?.exposures || [])] }]));
  for (let i = 3; i >= 1; i--) (plan[addDays(dates[0], -i)] || []).forEach(m => { recent[m.recipeId] = (recent[m.recipeId] || 0) + 0.5; });
  for (const d of dates) {
    const simState = { ...state, plan, allergens: sim };
    if (diffDays(d, todayISO()) >= 0) plan[d] = planDay(simState, d, plan[d] || [], recent);
    (plan[d] || []).forEach(m => {
      recent[m.recipeId] = (recent[m.recipeId] || 0) + 1;
      const r = RECIPE_MAP[m.recipeId];
      if (!r) return;
      recipeAllergens(r).forEach(a => { const st = allergenStatus(simState, a, d).status; if (st !== 'bekannt' && st !== 'pausiert' && !sim[a].exposures.some(e => e.date === d)) sim[a].exposures.push({ date: d, reaction: 'none', sim: true }); });
    });
  }
  return plan;
}

// Alternativen zum Austauschen
export function alternatives(state, date, slot, currentId, limit = 8) {
  return RECIPES.filter(r => r.id !== currentId && r.auto && (r.meal.includes(slot)))
    .map(r => ({ r, fit: recipeFit(state, r, date, { allowAllergen: nextAllergen(state, date) }) }))
    .filter(x => x.fit.ok)
    .map(x => ({ ...x, score: (isIronRich(x.r) ? 2 : 0) + (state.favorites?.includes(x.r.id) ? 1 : 0) + recipeFoods(x.r).filter(id => ['tolerated', 'favorite'].includes(state.foods[id]?.status)).length * 0.2 }))
    .sort((a, b) => b.score - a.score).slice(0, limit).map(x => x.r);
}

// Austausch einzelner Zutaten
export function ingredientSwaps(state, foodId, at = todayISO()) {
  const f = FOOD_MAP[foodId];
  if (!f) return [];
  const st = stageFor(state.child, at) || 1;
  return FOODS.filter(x => x.id !== f.id && x.cat === f.cat && x.stage <= st && foodAllowedByDiet(x, state.child.diet) && !(x.a && ['neu', 'einfuehrung', 'pausiert', 'bekannt'].includes(allergenStatus(state, x.a, at).status) && x.a !== f.a))
    .filter(x => state.foods[x.id]?.status !== 'reaction' && !x.ev)
    .map(x => ({ x, s: Object.keys(f.n).filter(k => x.n[k]).length + (['tolerated', 'favorite'].includes(state.foods[x.id]?.status) ? 1 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, 5).map(o => o.x);
}

// Nächste geeignete neue Lebensmittel
export function nextFoods(state, at = todayISO(), limit = 4) {
  const child = state.child;
  const st = stageFor(child, at) || 1;
  const month = parseISO(at).getMonth() + 1;
  const intro = nextAllergen(state, at);
  return FOODS.filter(f => (state.foods[f.id]?.status || 'new') === 'new' && f.stage <= st && foodAllowedByDiet(f, child.diet) && !f.ev && !(child.excludeFoods || []).includes(f.id))
    .filter(f => !f.a || f.a === intro || allergenStatus(state, f.a, at).status === 'etabliert')
    .map(f => ({ f, s: (f.n.fe || 0) * 2 + (f.n.zn || 0) + (f.n.dha || 0) * 1.5 + (inSeason(f, month) && f.s ? 1.5 : 0) + (f.a && f.a === intro ? 4 : 0) - f.r * 0.6 }))
    .sort((a, b) => b.s - a.s).slice(0, limit).map(o => o.f);
}

// ——— Lebensmittelstatus ———
export const FOOD_STATUS = [
  { id: 'new', name: 'Noch nicht probiert', color: 'var(--faint)' },
  { id: 'offered', name: 'Angeboten', color: 'var(--butter)' },
  { id: 'tolerated', name: 'Vertragen', color: 'var(--ok)' },
  { id: 'disliked', name: 'Nicht gemocht', color: 'var(--muted)' },
  { id: 'reaction', name: 'Mögliche Reaktion', color: 'var(--alarm)' },
  { id: 'favorite', name: 'Favorit', color: 'var(--warm)' }
];
export const FOOD_STATUS_MAP = Object.fromEntries(FOOD_STATUS.map(s => [s.id, s]));
export function tried(state, id) { const s = state.foods[id]?.status; return !!s && s !== 'new'; }

// ——— 100 First Foods ———
export function firstFoodsStats(state) {
  const triedFoods = FOODS.filter(f => tried(state, f.id));
  const groups = new Set(triedFoods.map(f => f.cat));
  const colors = new Set(triedFoods.map(f => f.col[0]));
  const favs = triedFoods.filter(f => state.foods[f.id]?.status === 'favorite');
  const recent = [...triedFoods].sort((a, b) => (state.foods[b.id]?.firstTried || '').localeCompare(state.foods[a.id]?.firstTried || '')).slice(0, 6);
  return { count: triedFoods.length, groups, favs, recent, colors: colors.size };
}

// ——— Nährstoffvielfalt (qualitativ: angebotene Lebensmittel, nicht Aufnahme) ———
export function offeredFoodsInRange(state, from, to) {
  const s = new Set();
  (state.foodLog || []).forEach(e => { if (e.date >= from && e.date <= to && e.status !== 'new') s.add(e.foodId); });
  Object.entries(state.plan || {}).forEach(([d, ms]) => { if (d >= from && d <= to) ms.forEach(m => { if (m.served && RECIPE_MAP[m.recipeId]) recipeFoods(RECIPE_MAP[m.recipeId]).forEach(id => s.add(id)); }); });
  return [...s].filter(id => FOOD_MAP[id]);
}
export function nutrientVariety(state, days = 7, at = todayISO()) {
  const foods = offeredFoodsInRange(state, addDays(at, -(days - 1)), at);
  const out = {};
  foods.forEach(id => Object.entries(FOOD_MAP[id].n).forEach(([k, v]) => { (out[k] = out[k] || []).push({ id, v }); }));
  return { foods, byNutrient: out };
}

// ——— Verdauung: zeitliche Nähe zu neuen Lebensmitteln (keine Ursachenzuschreibung) ———
export function newFoodsBefore(state, date, hours = 72) {
  const from = addDays(date, -Math.ceil(hours / 24));
  const foods = Object.entries(state.foods).filter(([, v]) => v.firstTried && v.firstTried >= from && v.firstTried <= date).map(([id]) => id).filter(id => FOOD_MAP[id]);
  const allergens = ALLERGENS.filter(a => { const s = allergenStatus(state, a.id, date); return s.first && s.first >= from && s.first <= date; }).map(a => a.id);
  return { foods, allergens };
}

// ——— Einkaufsliste ———
function roundQty(q, unit) {
  if (unit === 'g' || unit === 'ml') return Math.ceil(q / 10) * 10;
  if (unit === 'Stk' || unit === 'Dose' || unit === 'Scheibe') return Math.ceil(q * 2) / 2 <= 0.5 ? 1 : Math.ceil(q * 2) / 2;
  return Math.ceil(q * 2) / 2;
}
export function fmtQty(q, unit) {
  if (q == null || q === '') return unit || '';
  const n = Number(q);
  const s = Number.isInteger(n) ? String(n) : n === 0.5 ? '½' : n === 0.25 ? '¼' : n === 1.5 ? '1½' : String(Math.round(n * 100) / 100).replace('.', ',');
  return `${s}${unit ? ' ' + unit : ''}`;
}
export function buildShopping(state, dates) {
  const uses = {};
  dates.forEach(d => (state.plan[d] || []).forEach(m => { if (RECIPE_MAP[m.recipeId]) uses[m.recipeId] = (uses[m.recipeId] || 0) + 1; }));
  const agg = {};
  Object.entries(uses).forEach(([rid, count]) => {
    const r = RECIPE_MAP[rid];
    const mult = Math.max(1, Math.ceil(count / r.serv));
    r.ing.forEach(i => {
      if (i.noShop) return;
      const key = (i.food || i.name.toLowerCase()) + '|' + i.unit;
      const f = FOOD_MAP[i.food];
      const section = i.section || (f ? SHOP_SECTION[f.cat] : 'vorrat');
      if (!agg[key]) agg[key] = { key, foodId: i.food || null, name: f ? f.name : i.name, unit: i.unit, qty: 0, section, recipes: [] };
      agg[key].qty += i.qty * mult;
      if (!agg[key].recipes.includes(r.title)) agg[key].recipes.push(r.title);
    });
  });
  // TL/EL/Prise von Grundzutaten mit Stückangabe zusammenführen, sonst getrennt lassen
  return Object.values(agg).map(x => ({ ...x, qty: roundQty(x.qty, x.unit) }));
}
export function pantryHas(state, foodId, at = todayISO()) {
  return (state.pantry || []).some(p => p.foodId === foodId && pantryStatus(p, at).level !== 'expired');
}
export function shoppingText(items) {
  const lines = ['FIRST BITES – Einkaufsliste', ''];
  SHOP_SECTIONS.forEach(sec => {
    const its = items.filter(i => i.section === sec.id);
    if (!its.length) return;
    lines.push(sec.name.toUpperCase());
    its.forEach(i => lines.push(`${i.checked ? '[x]' : '[ ]'} ${i.name}${i.qty ? ' – ' + fmtQty(i.qty, i.unit) : ''}`));
    lines.push('');
  });
  return lines.join('\n').trim();
}

// ——— Vorrat ———
export function pantryStatus(p, at = todayISO()) {
  const type = PANTRY_TYPES.find(t => t.id === p.type) || PANTRY_TYPES[0];
  const base = p.type === 'tk_portion' || p.type === 'tk_rezept' ? (p.frozenAt || p.preparedAt) : p.preparedAt;
  const days = p.customDays || type.days;
  if (!days || !base) return { level: 'ok', left: null, until: null, type };
  const until = addDays(base, days);
  const left = diffDays(until, at);
  const level = left < 0 ? 'expired' : left <= Math.max(1, Math.round(days * 0.15)) ? 'soon' : 'ok';
  return { level, left, until, type };
}
const HERBS = new Set(['zimt', 'thymian', 'dill', 'petersilie', 'minze', 'basilikum', 'kurkuma', 'zitrone']);
export function pantryRecipes(state, at = todayISO(), limit = 6) {
  const have = new Set((state.pantry || []).filter(p => p.foodId && pantryStatus(p, at).level !== 'expired').map(p => p.foodId));
  const fromRecipes = new Set((state.pantry || []).filter(p => p.recipeId && pantryStatus(p, at).level !== 'expired').map(p => p.recipeId));
  if (!have.size && !fromRecipes.size) return [];
  return RECIPES.filter(r => r.auto)
    .map(r => { const fs = recipeFoods(r).filter(id => FOOD_MAP[id].cat !== 'fette' && !HERBS.has(id)); const hit = fs.filter(id => have.has(id)); return { r, hit, ratio: hit.length / Math.max(1, fs.length), ready: fromRecipes.has(r.id) }; })
    .filter(x => x.ready || x.hit.length >= 1)
    .sort((a, b) => (b.ready - a.ready) || (b.ratio - a.ratio) || (b.hit.length - a.hit.length))
    .slice(0, limit);
}

// ——— Today’s Little Bite ———
export function littleBite(state, at = todayISO()) {
  const ph = phaseFor(state.child, at);
  const pool = LITTLE_BITES.filter(t => t.phase.includes(ph));
  const idx = Math.abs(diffDays(at, '2024-01-01')) % pool.length;
  return pool[idx];
}

// Nährstoff-Schwerpunkt des Tages
const FOCUS_ROTATION = ['fe', 'fa', 'dha', 'zn', 'ch', 'c', 'ca', 'fe', 'i', 'fi', 'a', 'o3', 'b12'];
export function focusNutrient(state, at = todayISO()) {
  const v = nutrientVariety(state, 7, at);
  if (started(state.child, at) && !(v.byNutrient.fe || []).length) return 'fe';
  return FOCUS_ROTATION[Math.abs(diffDays(at, '2024-01-01')) % FOCUS_ROTATION.length];
}

export function weekPlanInfo(child, at = todayISO()) {
  const w = beikostWeek(child, at);
  return w >= 1 && w <= 4 ? FOUR_WEEKS[w - 1] : null;
}
