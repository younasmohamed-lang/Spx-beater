import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/lib/logic.js';
import { RECIPE_MAP } from '../src/data/recipes.js';
import { FOOD_MAP } from '../src/data/foods.js';

const today = L.todayISO();
const base = (over = {}) => ({
  child: { name: 'Test', birthDate: L.addDays(today, -200), startDate: L.addDays(today, -3), readiness: { sitzen: true, kopf: true, zunge: true }, diet: 'omni', method: 'mix', allergies: [], excludeFoods: [], grasp: 'auto', ...over },
  foods: {}, foodLog: [], allergens: {}, plan: {}, favorites: [], pantry: [], gut: [], settings: {}
});

test('Reifezeichen: ohne alle Hauptzeichen kein Start', () => {
  const s = base({ readiness: { sitzen: true, kopf: true, zunge: false }, startDate: null });
  assert.equal(L.readiness(s.child).status, 'notYet');
  assert.equal(L.planDay(s, today).length, 0);
});

test('Zu früh: unter 17 Wochen nie bereit', () => {
  const s = base({ birthDate: L.addDays(today, -100) });
  assert.equal(L.readiness(s.child).status, 'tooEarly');
});

test('Woche 1: genau 1 Mahlzeit, ohne neue Allergene', () => {
  const s = base();
  const day = L.planDay(s, today);
  assert.equal(day.length, 1);
  for (const m of day) assert.equal(L.recipeAllergens(RECIPE_MAP[m.recipeId]).length, 0, m.recipeId);
});

test('Wochenplanung führt höchstens ein neues Allergen gleichzeitig ein', () => {
  const s = base({ startDate: L.addDays(today, -10) });
  const days = Array.from({ length: 7 }, (_, i) => L.addDays(today, i));
  const plan = L.planRange(s, days);
  for (const d of days) {
    const allergens = new Set();
    (plan[d] || []).forEach(m => L.recipeAllergens(RECIPE_MAP[m.recipeId]).forEach(a => allergens.add(a)));
    assert.ok(allergens.size <= 1, d + ' ' + [...allergens]);
  }
  const eggDays = days.filter(d => (plan[d] || []).some(m => L.recipeAllergens(RECIPE_MAP[m.recipeId]).includes('ei')));
  assert.ok(eggDays.length >= 3, 'Ei an mind. 3 Tagen: ' + eggDays.length);
});

test('Bekannte Allergie wird ausgeschlossen', () => {
  const s = base({ startDate: L.addDays(today, -60), birthDate: L.addDays(today, -300), allergies: ['ei'] });
  const days = Array.from({ length: 7 }, (_, i) => L.addDays(today, i));
  const plan = L.planRange(s, days);
  for (const d of days) for (const m of plan[d] || []) assert.ok(!L.recipeAllergens(RECIPE_MAP[m.recipeId]).includes('ei'));
});

test('Vegetarisch: kein Fleisch und Fisch', () => {
  const s = base({ diet: 'vegetarisch', startDate: L.addDays(today, -60), birthDate: L.addDays(today, -300) });
  const plan = L.planRange(s, Array.from({ length: 7 }, (_, i) => L.addDays(today, i)));
  Object.values(plan).flat().forEach(m => L.recipeFoods(RECIPE_MAP[m.recipeId]).forEach(id => assert.ok(!['fleisch', 'gefluegel', 'fisch', 'meeresfruechte'].includes(FOOD_MAP[id].cat), id)));
});

test('Leber und Knochenmark werden nie automatisch geplant', () => {
  const s = base({ startDate: L.addDays(today, -120), birthDate: L.addDays(today, -400) });
  const plan = L.planRange(s, Array.from({ length: 14 }, (_, i) => L.addDays(today, i)));
  Object.values(plan).flat().forEach(m => assert.ok(!['leber_pate', 'knochenmark'].includes(m.recipeId)));
});

test('Allergen-Status und nächste Wiederholung', () => {
  const s = base();
  s.allergens.ei = { exposures: [1, 2, 3].map(i => ({ date: L.addDays(today, -10 + i), reaction: 'none' })) };
  const st = L.allergenStatus(s, 'ei');
  assert.equal(st.status, 'etabliert');
  assert.equal(st.next, L.addDays(today, -7 + 7));
  s.allergens.ei.exposures.push({ date: today, reaction: 'mild' });
  assert.equal(L.allergenStatus(s, 'ei').status, 'pausiert');
});

test('Einkaufsliste fasst Zutaten zusammen', () => {
  const s = base();
  s.plan[today] = [{ slot: 'lunch', recipeId: 'avocado_streifen' }];
  s.plan[L.addDays(today, 1)] = [{ slot: 'lunch', recipeId: 'avocado_streifen' }, { slot: 'breakfast', recipeId: 'sardine_avocado' }];
  const items = L.buildShopping(s, [today, L.addDays(today, 1)]);
  const avo = items.filter(i => i.foodId === 'avocado');
  assert.equal(avo.length, 1);
  assert.equal(avo[0].qty, 1);
});

test('Vorrat: gekochte Mahlzeit nach 2 Tagen abgelaufen', () => {
  assert.equal(L.pantryStatus({ type: 'gekocht', preparedAt: L.addDays(today, -2) }).level, 'expired');
  assert.equal(L.pantryStatus({ type: 'tk_portion', frozenAt: today }).level, 'ok');
});
