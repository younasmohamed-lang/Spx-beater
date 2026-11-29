import React, { useEffect, useMemo, useState } from 'react';
import { useApp, Icon, Sheet, Check, ConfirmButton } from './ui.jsx';
import { PlateArt, FoodArt } from './art.jsx';
import { RECIPE_MAP } from '../data/recipes.js';
import { FOOD_MAP } from '../data/foods.js';
import { ALLERGEN_MAP, REACTION_LEVELS, ANAPHYLAXIS_SIGNS } from '../data/knowledge.js';
import { recipeFoods, recipeAllergens, isIronRich, alternatives, SLOT_LABEL, addDays, fmtDay, todayISO, diffDays, planRange, weekDays, started, weekStart } from '../lib/logic.js';

export function recipeArtFoods(r) {
  const ids = recipeFoods(r).filter(id => !['zimt', 'thymian', 'dill', 'petersilie', 'minze', 'basilikum', 'kurkuma', 'zitrone', 'rapsoel', 'olivenoel'].includes(id));
  return ids.map(id => FOOD_MAP[id]);
}
export function hashNum(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

export function RecipeCard({ r, wide = false, onClick }) {
  const { nav, state } = useApp();
  const allergens = recipeAllergens(r);
  return (
    <button className={'recipe-card' + (wide ? '' : ' hcard')} onClick={onClick || (() => nav.push('recipe', { id: r.id }))}>
      <div style={{ position: 'relative' }}>
        <PlateArt foods={recipeArtFoods(r)} seed={hashNum(r.id)} label={r.title} />
        {state.favorites.includes(r.id) && <span style={{ position: 'absolute', top: 8, right: 8, color: 'var(--warm)' }}><Icon name="heart" size={18} stroke={2} /></span>}
      </div>
      <div className="rt">{r.title}</div>
      <div className="inline small muted" style={{ gap: 6 }}>
        <span className="inline" style={{ gap: 4 }}><Icon name="clock" size={14} />{r.prep + r.cook} Min.</span>
        {isIronRich(r) && <span className="tag ok">Eisen</span>}
        {allergens.slice(0, 2).map(a => <span key={a} className="tag allergen">{ALLERGEN_MAP[a].short}</span>)}
      </div>
    </button>
  );
}

export function ReactionAdvice({ level }) {
  const { nav } = useApp();
  if (level === 'severe') return (
    <div className="emergency" role="alert">
      <div className="eyebrow" style={{ color: '#fff' }}>Notfall</div>
      <div className="big">112</div>
      <p><b>Bei Atemnot, Schwellung im Gesicht oder an der Zunge, wiederholtem Erbrechen, Blässe oder Schlappheit sofort den Notruf 112 wählen.</b> Baby nicht allein lassen; bei Atemnot aufrecht halten, bei Kreislaufproblemen flach lagern. Ist ein Notfallset verordnet, nach ärztlichem Plan anwenden.</p>
      <a href="tel:112" className="btn light small" style={{ alignSelf: 'flex-start' }}><Icon name="phone" size={16} />112 anrufen</a>
      <button className="textbtn" style={{ color: '#fff', textAlign: 'left' }} onClick={() => nav.push('safety')}>Zum Safety Center</button>
    </div>
  );
  if (level === 'mild') return (
    <div className="panel" style={{ borderColor: 'var(--warn)' }} role="status">
      <div className="h3">Mögliche Reaktion – ruhig beobachten</div>
      <ul className="small" style={{ margin: '8px 0 0', paddingLeft: 18 }}>
        <li>Lebensmittel vorerst nicht erneut anbieten.</li>
        <li>Dein Baby in den nächsten Stunden gut beobachten; Fotos der Haut helfen der Praxis.</li>
        <li>Zeitnah die Kinderarztpraxis kontaktieren und das weitere Vorgehen besprechen.</li>
        <li>Bei diesen Zeichen sofort 112: {ANAPHYLAXIS_SIGNS.slice(0, 3).join('; ')}.</li>
      </ul>
      <p className="small muted" style={{ marginTop: 8 }}>FIRST BITES stellt keine Diagnose. Das Allergen wird im Plan pausiert, bis du es wieder freigibst.</p>
    </div>
  );
  if (level === 'unsure') return <p className="small muted callout">Unsicher? Notiere, was dir auffällt, und frage im Zweifel in der Kinderarztpraxis nach. Das Allergen bleibt in Einführung.</p>;
  return null;
}

// Mahlzeit dokumentieren / bearbeiten
export function MealSheet({ open, onClose, date, meal }) {
  const { state, dispatch, nav, toast } = useApp();
  const r = meal ? RECIPE_MAP[meal.recipeId] : null;
  const [mode, setMode] = useState('main');
  const [foods, setFoods] = useState([]);
  const [rx, setRx] = useState({});
  const [moveTo, setMoveTo] = useState({ date, slot: meal?.slot || 'lunch' });
  useEffect(() => {
    if (!r) return;
    setMode('main');
    setFoods(recipeFoods(r).filter(id => !state.foods[id]?.status || state.foods[id].status === 'new'));
    setRx(Object.fromEntries(recipeAllergens(r).map(a => [a, 'none'])));
    setMoveTo({ date, slot: meal.slot });
  }, [meal?.id, open]);
  const alts = useMemo(() => (r && mode === 'swap' ? alternatives(state, date, meal.slot, r.id, 10) : []), [mode, r, date]);
  if (!r) return null;
  const allergens = recipeAllergens(r);
  const newFoods = recipeFoods(r).filter(id => !state.foods[id]?.status || state.foods[id].status === 'new');
  const worst = Object.values(rx).includes('severe') ? 'severe' : Object.values(rx).includes('mild') ? 'mild' : Object.values(rx).includes('unsure') ? 'unsure' : null;

  function serve() {
    dispatch({ type: 'serveMeal', date, id: meal.id, served: true, foods, exposures: allergens.map(a => ({ allergen: a, reaction: rx[a] || 'none', form: r.title })) });
    allergens.forEach(a => { if (rx[a] === 'mild' || rx[a] === 'severe') { recipeFoods(r).filter(id => FOOD_MAP[id].a === a).forEach(id => dispatch({ type: 'foodStatus', foodId: id, status: 'reaction', date })); } });
    if (worst !== 'severe' && worst !== 'mild') { onClose(); toast('Als angeboten dokumentiert'); }
    else setMode('after');
  }

  return (
    <Sheet open={open} onClose={onClose} title={mode === 'swap' ? 'Mahlzeit austauschen' : mode === 'move' ? 'Mahlzeit verschieben' : r.title}>
      {mode === 'main' && (
        <>
          <div className="inline small muted"><span>{fmtDay(date)} · {SLOT_LABEL[meal.slot]}</span>{meal.served && <span className="tag ok">Angeboten</span>}</div>
          {!meal.served && diffDays(date, todayISO()) <= 0 && (
            <div className="stack">
              {newFoods.length > 0 && <div className="stack-s"><div className="label">Erstmals angeboten (wird in der Sammlung freigeschaltet)</div>
                {newFoods.map(id => <Check key={id} id={'sv-' + id} checked={foods.includes(id)} onChange={v => setFoods(v ? [...foods, id] : foods.filter(x => x !== id))}><span className="inline"><FoodArt food={FOOD_MAP[id]} size={30} rounded={8} />{FOOD_MAP[id].name}</span></Check>)}</div>}
              {allergens.length > 0 && <div className="stack-s"><div className="label">Allergen-Gabe dokumentieren</div>
                {allergens.map(a => <div key={a} className="field"><label htmlFor={'rx-' + a}>{ALLERGEN_MAP[a].name} – Beobachtung</label><select id={'rx-' + a} className="input" value={rx[a]} onChange={e => setRx({ ...rx, [a]: e.target.value })}>{REACTION_LEVELS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></div>)}
                <ReactionAdvice level={worst} />
              </div>}
              <button className="btn block" onClick={serve}><Icon name="check" size={18} />Als angeboten markieren</button>
            </div>
          )}
          {meal.served && <button className="btn ghost block" onClick={() => { dispatch({ type: 'serveMeal', date, id: meal.id, served: false }); toast('Markierung aufgehoben'); onClose(); }}>Markierung „angeboten“ aufheben</button>}
          <div className="list">
            <button className="row" onClick={() => { onClose(); nav.push('recipe', { id: r.id }); }}><Icon name="book" /><span className="grow title">Rezept öffnen</span><Icon name="chev" /></button>
            <button className="row" onClick={() => setMode('swap')}><Icon name="swap" /><span className="grow title">Austauschen</span><Icon name="chev" /></button>
            <button className="row" onClick={() => setMode('move')}><Icon name="move" /><span className="grow title">Verschieben</span><Icon name="chev" /></button>
          </div>
          <ConfirmButton label="Aus dem Plan entfernen" confirmLabel="Tippen zum Entfernen" icon="trash" className="btn ghost block" onConfirm={() => { dispatch({ type: 'removeMeal', date, id: meal.id }); onClose(); toast('Mahlzeit entfernt'); }} />
        </>
      )}
      {mode === 'after' && (
        <>
          <ReactionAdvice level={worst} />
          <button className="btn ghost block" onClick={onClose}>Verstanden</button>
        </>
      )}
      {mode === 'swap' && (
        <div className="list">
          {alts.length === 0 && <p className="muted small">Keine passende Alternative für diesen Entwicklungsstand gefunden.</p>}
          {alts.map(a => (
            <button key={a.id} className="row" onClick={() => { dispatch({ type: 'updateMeal', date, id: meal.id, patch: { recipeId: a.id, served: false } }); onClose(); toast('Ausgetauscht: ' + a.title); }}>
              <span style={{ width: 64, flex: 'none' }}><PlateArt foods={recipeArtFoods(a)} seed={hashNum(a.id)} /></span>
              <span className="grow"><span className="title" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.02rem' }}>{a.title}</span><span className="sub" style={{ display: 'block' }}>{a.sub}</span></span>
            </button>
          ))}
          <button className="btn ghost small" style={{ marginTop: 12 }} onClick={() => setMode('main')}>Zurück</button>
        </div>
      )}
      {mode === 'move' && (
        <div className="stack">
          <div className="field"><label htmlFor="mv-date">Neuer Tag</label><input id="mv-date" className="input" type="date" value={moveTo.date} min={todayISO()} onChange={e => setMoveTo({ ...moveTo, date: e.target.value })} /></div>
          <div className="field"><label htmlFor="mv-slot">Mahlzeit</label><select id="mv-slot" className="input" value={moveTo.slot} onChange={e => setMoveTo({ ...moveTo, slot: e.target.value })}>{Object.entries(SLOT_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <button className="btn block" disabled={!moveTo.date} onClick={() => { dispatch({ type: 'moveMeal', from: date, to: moveTo.date, id: meal.id, slot: moveTo.slot }); onClose(); toast('Verschoben auf ' + fmtDay(moveTo.date)); }}>Verschieben</button>
          <button className="btn ghost small" onClick={() => setMode('main')}>Zurück</button>
        </div>
      )}
    </Sheet>
  );
}

// Woche automatisch planen, wenn sie noch leer ist
export function useAutoPlan() {
  const { state, dispatch } = useApp();
  useEffect(() => {
    const t = todayISO();
    if (!started(state.child, t) && !(state.child.startDate && diffDays(state.child.startDate, t) <= 7)) return;
    const days = weekDays(t).filter(d => diffDays(d, t) >= 0);
    const missing = days.some(d => !(state.plan[d] || []).length && started(state.child, d));
    if (missing && !state.settings.autoPlanOff) dispatch({ type: 'setPlan', plan: planRange(state, days.filter(d => !(state.plan[d] || []).length)) });
  }, [state.child.startDate, state.child.birthDate, weekStart(todayISO())]);
}

// Rezept zu einem Plan hinzufügen
export function AddToPlanSheet({ open, onClose, recipeId }) {
  const { dispatch, toast } = useApp();
  const [date, setDate] = useState(todayISO());
  const [slot, setSlot] = useState('lunch');
  const r = RECIPE_MAP[recipeId];
  if (!r) return null;
  return (
    <Sheet open={open} onClose={onClose} title="Zum Wochenplan">
      <div className="h3">{r.title}</div>
      <div className="field"><label htmlFor="ap-date">Tag</label><input id="ap-date" type="date" className="input" value={date} min={todayISO()} onChange={e => setDate(e.target.value)} /></div>
      <div className="field"><label htmlFor="ap-slot">Mahlzeit</label><select id="ap-slot" className="input" value={slot} onChange={e => setSlot(e.target.value)}>{Object.entries(SLOT_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
      <button className="btn block" disabled={!date} onClick={() => { dispatch({ type: 'addMeal', date, slot, recipeId }); onClose(); toast(`Hinzugefügt: ${fmtDay(date)}, ${SLOT_LABEL[slot]}`); }}>Hinzufügen</button>
    </Sheet>
  );
}
export { addDays };
