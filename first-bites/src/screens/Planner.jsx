import React, { useMemo, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Seg, Sheet, Empty, Evidence } from '../components/ui.jsx';
import { PlateArt } from '../components/art.jsx';
import { MealSheet, useAutoPlan, recipeArtFoods, hashNum } from '../components/meal.jsx';
import { RECIPES, RECIPE_MAP } from '../data/recipes.js';
import { ALLERGEN_MAP, MEAL_FREQ } from '../data/knowledge.js';
import * as L from '../lib/logic.js';

export function Planner() {
  const { state, dispatch, nav, toast } = useApp();
  useAutoPlan();
  const t = L.todayISO();
  const [view, setView] = useState('day');
  const [sel, setSel] = useState(t);
  const [monthRef, setMonthRef] = useState(t.slice(0, 8) + '01');
  const [sheet, setSheet] = useState(null);
  const [picker, setPicker] = useState(null);
  const c = state.child;
  const days = L.weekDays(sel);
  const isStarted = !!c.startDate;
  const four = L.weekPlanInfo(c, sel);

  function regenerate() {
    const future = days.filter(d => L.diffDays(d, t) >= 0);
    const cleared = { ...state.plan };
    future.forEach(d => { cleared[d] = (cleared[d] || []).filter(m => !m.auto || m.served); });
    const st = { ...state, plan: cleared, settings: { ...state.settings, planSeed: (state.settings.planSeed || 0) + 1 } };
    dispatch({ type: 'settings', patch: { planSeed: st.settings.planSeed } });
    dispatch({ type: 'setPlan', plan: L.planRange(st, future) });
    toast('Neue Vorschläge für die Woche – eigene Änderungen bleiben erhalten');
  }

  if (!isStarted) return (
    <>
      <TopBar title="Planner" />
      <Screen>
        <h1 className="h1">Dein Beikostplan</h1>
        <Empty icon="planner" title="Der Plan startet mit dem Beikoststart" text="Sobald alle drei Reifezeichen erfüllt sind und du einen Starttermin festlegst, erstellt FIRST BITES einen flexiblen Plan auf Basis des Vier-Wochen-Fahrplans." action={<button className="btn small" onClick={() => nav.push('readiness')}>Reifezeichen prüfen</button>} />
      </Screen>
    </>
  );

  return (
    <>
      <TopBar title="Planner" />
      <Screen>
        <div className="stack">
          <span className="eyebrow">{L.monthLabel(sel)}</span>
          <h1 className="h1">Beikost&shy;plan</h1>
        </div>
        <Seg value={view} onChange={setView} options={[{ id: 'day', name: 'Tag' }, { id: 'week', name: 'Woche' }, { id: 'month', name: 'Monat' }]} label="Ansicht" />

        {view !== 'month' && (
          <div className="stack">
            <div className="between">
              <button className="iconbtn" onClick={() => setSel(L.addDays(sel, -7))} aria-label="Vorige Woche"><Icon name="back" /></button>
              <span className="small muted">{L.fmtDate(days[0])} – {L.fmtDate(days[6])}</span>
              <button className="iconbtn" onClick={() => setSel(L.addDays(sel, 7))} aria-label="Nächste Woche"><Icon name="chev" /></button>
            </div>
            <div className="week">
              {days.map(d => { const ms = state.plan[d] || []; return (
                <button key={d} aria-pressed={d === sel} onClick={() => { setSel(d); setView('day'); }} aria-label={L.fmtDay(d)}>
                  <span className="small">{L.wd(d)}</span><b className="num">{L.parseISO(d).getDate()}</b>
                  <span className="pips">{ms.map(m => <i key={m.id} className={m.served ? 'done' : ''} />)}</span>
                </button>
              ); })}
            </div>
          </div>
        )}

        {four && view !== 'month' && <div className="callout small"><span className="eyebrow">Fahrplan Woche {four.week}</span><div>{four.focus}. {four.text}</div></div>}

        {view === 'day' && <DayView date={sel} onMeal={m => setSheet({ m, d: sel })} onAdd={slot => setPicker({ d: sel, slot })} />}

        {view === 'week' && (
          <div className="stack">
            {days.map(d => { const ms = state.plan[d] || []; return (
              <div key={d} className="stack-s" style={{ borderTop: '1px solid var(--line)', paddingTop: 10 }}>
                <div className="between"><button className="textbtn" style={{ color: 'var(--fg)', fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 400 }} onClick={() => { setSel(d); setView('day'); }}>{L.fmtDay(d)}</button><span className="small muted">{ms.filter(m => m.served).length}/{ms.length} angeboten</span></div>
                {ms.length === 0 ? <span className="small muted">Kein Plan</span> : ms.map(m => { const r = RECIPE_MAP[m.recipeId]; return r && (
                  <button key={m.id} className="row" style={{ padding: '8px 0' }} onClick={() => setSheet({ m, d })}>
                    <span className="slot small muted" style={{ width: 70, flex: 'none' }}>{L.SLOT_LABEL[m.slot]}</span>
                    <span className="grow" style={{ textDecoration: m.served ? 'line-through' : 'none', color: m.served ? 'var(--muted)' : undefined }}>{r.title}</span>
                    {L.recipeAllergens(r).slice(0, 1).map(a => <span key={a} className="tag allergen">{ALLERGEN_MAP[a].short}</span>)}
                  </button>
                ); })}
              </div>
            ); })}
          </div>
        )}

        {view === 'month' && <MonthView refDate={monthRef} setRef={setMonthRef} onPick={d => { setSel(d); setView('day'); }} />}

        <section className="section">
          <div className="label">Mahlzeiten pro Tag</div>
          <Seg value={String(c.mealsOverride || 'auto')} onChange={v => { dispatch({ type: 'child', patch: { mealsOverride: v === 'auto' ? null : Number(v) } }); toast('Gespeichert – „Woche neu vorschlagen“ übernimmt die Anzahl'); }} options={[{ id: 'auto', name: 'Automatisch' }, { id: '1', name: '1' }, { id: '2', name: '2' }, { id: '3', name: '3' }]} label="Mahlzeiten pro Tag" />
          <p className="hint">{c.mealsOverride ? 'Feste Anzahl gewählt.' : `Automatisch: aktuell ${L.mealsPerDay(c, sel)} pro Tag. ` + MEAL_FREQ.map(f => f.text).join(' ')} Pausentage sind normal.</p>
        </section>

        <div className="stack">
          <button className="btn ghost block" onClick={regenerate}><Icon name="refresh" size={18} />Woche neu vorschlagen</button>
          <button className="btn soft block" onClick={() => nav.push('shopping', { week: L.weekStart(sel) })}><Icon name="cart" size={18} />Einkaufsliste für diese Woche</button>
        </div>
        <p className="small muted prose">Der Plan berücksichtigt Entwicklungsstand, Eisen, Fette, Vielfalt, Saison und die Allergen-Reihenfolge (immer nur ein neues Allergen). Er enthält bewusst keine Verzehrmengen – dein Baby bestimmt, wie viel es isst. <Evidence ev="hb" /> Handbuch S. 25, 79–87.</p>
      </Screen>
      <MealSheet open={!!sheet} onClose={() => setSheet(null)} date={sheet?.d} meal={sheet ? (state.plan[sheet.d] || []).find(x => x.id === sheet.m.id) || sheet.m : null} />
      <RecipePicker open={!!picker} onClose={() => setPicker(null)} date={picker?.d} slot={picker?.slot} />
    </>
  );
}

function DayView({ date, onMeal, onAdd }) {
  const { state } = useApp();
  const ms = state.plan[date] || [];
  const n = L.mealsPerDay(state.child, date);
  const slots = ['breakfast', 'lunch', 'dinner'];
  const ironDay = ms.some(m => RECIPE_MAP[m.recipeId] && L.isIronRich(RECIPE_MAP[m.recipeId]));
  return (
    <section className="section">
      <div className="section-head"><h2 className="h2">{L.fmtDay(date)}</h2>{ms.length > 0 && <span className={'tag ' + (ironDay ? 'ok' : 'warn')}>{ironDay ? 'Eisenquelle dabei' : 'Ohne eisenreiche Mahlzeit'}</span>}</div>
      <div className="list">
        {slots.map(slot => {
          const here = ms.filter(m => m.slot === slot);
          if (!here.length && L.slotsFor(n).indexOf(slot) === -1) return (
            <button key={slot} className="row" onClick={() => onAdd(slot)}><span className="slot small muted" style={{ width: 70 }}>{L.SLOT_LABEL[slot]}</span><span className="grow small muted">Milchmahlzeit · optional ergänzen</span><Icon name="plus" size={18} /></button>
          );
          if (!here.length) return <button key={slot} className="row" onClick={() => onAdd(slot)}><span className="slot small muted" style={{ width: 70 }}>{L.SLOT_LABEL[slot]}</span><span className="grow">Mahlzeit hinzufügen</span><Icon name="plus" size={18} /></button>;
          return here.map(m => { const r = RECIPE_MAP[m.recipeId]; if (!r) return null; return (
            <button key={m.id} className={'meal row' + (m.served ? ' served' : '')} style={{ display: 'grid' }} onClick={() => onMeal(m)}>
              <span style={{ width: 64 }}><PlateArt foods={recipeArtFoods(r)} seed={hashNum(r.id)} /></span>
              <span style={{ minWidth: 0 }}><span className="slot" style={{ display: 'block' }}>{L.SLOT_LABEL[m.slot]}{m.auto ? ' · Vorschlag' : ''}</span><span className="name" style={{ display: 'block' }}>{r.title}</span>
                <span className="inline" style={{ gap: 6, marginTop: 4 }}>{L.isIronRich(r) && <span className="tag ok">Eisen</span>}{L.recipeAllergens(r).map(a => <span key={a} className="tag allergen">{ALLERGEN_MAP[a].short}</span>)}</span></span>
              <Icon name={m.served ? 'check' : 'more'} />
            </button>
          ); });
        })}
      </div>
      <button className="textbtn" style={{ alignSelf: 'flex-start' }} onClick={() => onAdd('lunch')}><Icon name="plus" size={16} /> Weitere Mahlzeit</button>
    </section>
  );
}

function MonthView({ refDate, setRef, onPick }) {
  const { state } = useApp();
  const t = L.todayISO();
  const first = L.parseISO(refDate);
  const start = L.weekStart(refDate);
  const cells = Array.from({ length: 42 }, (_, i) => L.addDays(start, i));
  const month = first.getMonth();
  const shift = n => { const d = new Date(first); d.setMonth(d.getMonth() + n); setRef(L.iso(d).slice(0, 8) + '01'); };
  const served = cells.filter(d => L.parseISO(d).getMonth() === month).reduce((a, d) => a + (state.plan[d] || []).filter(m => m.served).length, 0);
  const introduced = Object.values(state.foods).filter(f => f.firstTried && L.parseISO(f.firstTried).getMonth() === month && L.parseISO(f.firstTried).getFullYear() === first.getFullYear()).length;
  return (
    <section className="section">
      <div className="between"><button className="iconbtn" onClick={() => shift(-1)} aria-label="Voriger Monat"><Icon name="back" /></button><h2 className="h2">{L.monthLabel(refDate)}</h2><button className="iconbtn" onClick={() => shift(1)} aria-label="Nächster Monat"><Icon name="chev" /></button></div>
      <div className="month">
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(w => <div key={w} className="wd">{w}</div>)}
        {cells.map(d => { const ms = state.plan[d] || []; const out = L.parseISO(d).getMonth() !== month; return (
          <button key={d} className={(out ? 'out ' : '') + (d === t ? 'today' : '')} onClick={() => onPick(d)} aria-label={L.fmtDay(d)}>
            <span className="num">{L.parseISO(d).getDate()}</span><span className="pips">{ms.slice(0, 3).map(m => <i key={m.id} style={{ background: m.served ? 'var(--faint)' : undefined }} />)}</span>
          </button>
        ); })}
      </div>
      <div className="stat-line"><div><span>Angeboten</span><b className="num">{served}</b></div><div><span>Neue Lebensmittel</span><b className="num">{introduced}</b></div></div>
    </section>
  );
}

function RecipePicker({ open, onClose, date, slot }) {
  const { state, dispatch, toast } = useApp();
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const list = useMemo(() => {
    if (!date) return [];
    return RECIPES.filter(r => (all || r.meal.includes(slot) || r.meal.length === 0) && (!q || r.title.toLowerCase().includes(q.toLowerCase())))
      .map(r => ({ r, fit: L.recipeFit(state, r, date, { allowAllergen: L.nextAllergen(state, date) }) }))
      .sort((a, b) => (b.fit.ok - a.fit.ok) || a.r.title.localeCompare(b.r.title));
  }, [q, all, date, slot, state.allergens]);
  const why = { stage: 'Noch nicht für diesen Entwicklungsstand', diet: 'Passt nicht zur Ernährungsweise', excluded: 'Enthält ausgeschlossene Lebensmittel', allergy: 'Enthält ein pausiertes/bekanntes Allergen', multiNew: 'Mehrere neue Allergene', newAllergen: 'Neues Allergen – erst nach Einführung' };
  return (
    <Sheet open={open} onClose={onClose} title={`Hinzufügen · ${L.SLOT_LABEL[slot] || ''}`}>
      <div className="search"><Icon name="search" size={18} /><input className="input" placeholder="Rezept suchen" value={q} onChange={e => setQ(e.target.value)} aria-label="Rezept suchen" /></div>
      <label className="inline small"><input type="checkbox" checked={all} onChange={e => setAll(e.target.checked)} /> Auch Rezepte für andere Tageszeiten</label>
      <div className="list">
        {list.slice(0, 40).map(({ r, fit }) => (
          <button key={r.id} className="row" onClick={() => { dispatch({ type: 'addMeal', date, slot, recipeId: r.id }); onClose(); toast('Hinzugefügt'); }} style={{ opacity: fit.ok ? 1 : 0.55 }}>
            <span style={{ width: 56, flex: 'none' }}><PlateArt foods={recipeArtFoods(r)} seed={hashNum(r.id)} /></span>
            <span className="grow"><span className="title">{r.title}</span><span className="sub" style={{ display: 'block' }}>{fit.ok ? r.sub : why[fit.reasons[0]]}</span></span>
          </button>
        ))}
      </div>
    </Sheet>
  );
}
