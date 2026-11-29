import React, { useMemo, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Evidence, ConfirmButton } from '../components/ui.jsx';
import { FoodArt, PlateArt } from '../components/art.jsx';
import { MealSheet, RecipeCard, useAutoPlan, recipeArtFoods, hashNum } from '../components/meal.jsx';
import { FOOD_MAP, FOODS } from '../data/foods.js';
import { RECIPE_MAP } from '../data/recipes.js';
import { ALLERGENS, ALLERGEN_MAP, NUTRIENT_MAP } from '../data/knowledge.js';
import * as L from '../lib/logic.js';

function greeting() { const h = new Date().getHours(); return h < 11 ? 'Guten Morgen' : h < 17 ? 'Schönen Tag' : 'Guten Abend'; }

export function Today() {
  const { state, dispatch, nav, toast } = useApp();
  useAutoPlan();
  const t = L.todayISO();
  const c = state.child;
  const age = L.ageAt(c.birthDate, t, c.prematureWeeks);
  const phase = L.phaseFor(c, t);
  const week = L.beikostWeek(c, t);
  const isStarted = L.started(c, t);
  const meals = state.plan[t] || [];
  const [sheet, setSheet] = useState(null);
  const bite = L.littleBite(state, t);
  const focus = NUTRIENT_MAP[L.focusNutrient(state, t)];
  const focusFoods = useMemo(() => FOODS.filter(f => (f.n[focus.id] || 0) >= 2 && f.stage <= Math.max(1, L.stageFor(c, t)) && L.foodAllowedByDiet(f, c.diet) && !f.ev).slice(0, 4), [focus.id, c.diet]);
  const next = L.nextFoods(state, t, 4);
  const stats = L.firstFoodsStats(state);
  const intro = L.nextAllergen(state, t);
  const due = ALLERGENS.map(a => ({ a, s: L.allergenStatus(state, a.id, t) })).filter(x => x.s.due);
  const fourWeek = L.weekPlanInfo(c, t);
  const recommended = useMemo(() => {
    const today = new Set(meals.map(m => m.recipeId));
    const alts = L.alternatives(state, t, 'lunch', null, 12).filter(r => !today.has(r.id));
    return alts.find(r => L.isIronRich(r)) || alts[0];
  }, [state.plan, state.foods, state.allergens]);
  const shopOpen = state.shopping.items.filter(i => !i.checked).length;
  const pantryWarn = state.pantry.filter(p => L.pantryStatus(p, t).level !== 'ok');
  const rd = L.readiness(c, t);

  return (
    <>
      <TopBar brand />
      <Screen>
        {state.demo && (
          <div className="panel tinted between small">
            <span><b>Beispielprofil.</b> Alle Daten sind Beispiele.</span>
            <ConfirmButton label="Eigenes Profil" confirmLabel="Beispiel löschen?" className="btn small" onConfirm={() => dispatch({ type: 'reset' })} />
          </div>
        )}
        <section className="hero-today">
          <span className="eyebrow">{L.fmtDate(t, true)}</span>
          <h1 className="display" style={{ fontSize: 'var(--step-3)' }}>{greeting()}{c.name ? <>,<br /><em>{c.name}</em></> : ''}</h1>
          <div className="stat-line">
            <div><span>Alter</span><b className="num">{age ? L.ageLabel(age) : '–'}</b></div>
            <div><span>Phase</span><b>{L.PHASES[phase].name}</b></div>
            <div><span>Beikost</span><b className="num">{isStarted ? `Woche ${week}` : c.startDate ? 'geplant' : '–'}</b></div>
          </div>
        </section>

        {!isStarted && <PreStart rd={rd} />}
        {isStarted && !rd.allCore && <button className="callout small" style={{ background: 'none', border: 0, borderLeft: '2px solid var(--warn)', textAlign: 'left', color: 'inherit' }} onClick={() => nav.push('readiness')}>Die Reifezeichen sind im Profil noch nicht alle bestätigt. Achte auf aufrechtes Sitzen und weiche Konsistenzen – <u>Reifezeichen prüfen</u>.</button>}

        {isStarted && (
          <section className="section">
            <div className="section-head"><h2 className="h2">Heute</h2><button className="link" onClick={() => nav.tab('planner')}>Wochenplan</button></div>
            {meals.length === 0 ? (
              <div className="panel tinted stack">
                <p className="small">Für heute ist noch nichts geplant.</p>
                <button className="btn small" onClick={() => { dispatch({ type: 'planDay', date: t, meals: L.planDay(state, t) }); toast('Vorschlag für heute erstellt'); }}>Vorschlag erstellen</button>
              </div>
            ) : (
              <div className="list">
                {meals.map(m => { const r = RECIPE_MAP[m.recipeId]; if (!r) return null; const al = L.recipeAllergens(r); return (
                  <button key={m.id} className={'meal row' + (m.served ? ' served' : '')} style={{ display: 'grid' }} onClick={() => setSheet(m)}>
                    <span style={{ width: 64 }}><PlateArt foods={recipeArtFoods(r)} seed={hashNum(r.id)} /></span>
                    <span style={{ minWidth: 0 }}>
                      <span className="slot" style={{ display: 'block' }}>{L.SLOT_LABEL[m.slot]}</span>
                      <span className="name" style={{ display: 'block' }}>{r.title}</span>
                      <span className="inline" style={{ gap: 6, marginTop: 4 }}>{L.isIronRich(r) && <span className="tag ok">Eisen</span>}{al.map(a => <span key={a} className={'tag allergen'}>{ALLERGEN_MAP[a].short}{a === intro ? ' · neu' : ''}</span>)}</span>
                    </span>
                    <span aria-label={m.served ? 'Angeboten' : 'Offen'} style={{ width: 28, height: 28, borderRadius: 99, border: '1.5px solid var(--line-strong)', display: 'grid', placeItems: 'center', background: m.served ? 'var(--primary)' : 'transparent', color: 'var(--on-primary)' }}>{m.served && <Icon name="check" size={16} stroke={2.2} />}</span>
                  </button>
                ); })}
              </div>
            )}
            <p className="hint">Tippe eine Mahlzeit an, um sie als angeboten zu markieren, auszutauschen oder zu verschieben. Mengen bestimmt dein Baby.</p>
          </section>
        )}

        <section className="panel feature stack" aria-label="Today’s Little Bite">
          <div className="between"><span className="eyebrow">Today’s Little Bite · {bite.type}</span><Evidence ev="hb" /></div>
          <h2 className="h2" style={{ color: '#F6F3EB' }}>{bite.title}</h2>
          <p style={{ opacity: .9 }}>{bite.text}</p>
          <div className="between">
            <span className="small muted">Handbuch S. {bite.pages.join(', ')}</span>
            {bite.food && <button className="btn light small" onClick={() => nav.push('food', { id: bite.food })}>Zum Lebensmittel</button>}
            {bite.recipe && <button className="btn light small" onClick={() => nav.push('recipe', { id: bite.recipe })}>Zum Rezept</button>}
          </div>
        </section>

        {fourWeek && (
          <section className="section">
            <div className="section-head"><span className="eyebrow">Fahrplan · Woche {fourWeek.week} von 4</span><Evidence ev="hb" /></div>
            <h2 className="h2">{fourWeek.title}</h2>
            <p className="muted prose">{fourWeek.text}</p>
          </section>
        )}

        {isStarted && (intro || due.length > 0) && (
          <section className="section">
            <div className="section-head"><h2 className="h2">Allergene</h2><button className="link" onClick={() => nav.go('journal', 'allergens')}>Tracker</button></div>
            <div className="list">
              {intro && (() => { const s = L.allergenStatus(state, intro, t); return (
                <button className="row" onClick={() => nav.go('journal', 'allergen', { id: intro })}>
                  <span className="tag allergen">Neu</span>
                  <span className="grow"><span className="title">{ALLERGEN_MAP[intro].name} einführen</span><span className="sub" style={{ display: 'block' }}>{s.count === 0 ? 'Kleine Menge am Vormittag, danach ca. 2 Std. beobachten.' : `Gabe ${s.count + 1} von 3 – ${s.next && L.diffDays(t, s.next) < 0 ? 'nächste ab ' + L.fmtDay(s.next) : 'heute möglich'}`}</span></span><Icon name="chev" />
                </button>
              ); })()}
              {due.filter(x => x.a.id !== intro).map(({ a, s }) => (
                <button key={a.id} className="row" onClick={() => nav.go('journal', 'allergen', { id: a.id })}>
                  <Icon name="refresh" />
                  <span className="grow"><span className="title">{a.name} wiederholen</span><span className="sub" style={{ display: 'block' }}>Zuletzt {L.fmtDay(s.last)} · etwa 1× pro Woche beibehalten</span></span><Icon name="chev" />
                </button>
              ))}
            </div>
          </section>
        )}

        {isStarted && recommended && (
          <section className="section">
            <div className="section-head"><h2 className="h2">Empfohlen</h2><button className="link" onClick={() => nav.go('explore', 'recipes')}>Alle Rezepte</button></div>
            <RecipeCard r={recommended} wide />
          </section>
        )}

        {isStarted && next.length > 0 && (
          <section className="section">
            <div className="section-head"><h2 className="h2">Als Nächstes entdecken</h2><button className="link" onClick={() => nav.go('explore', 'foods')}>Food Library</button></div>
            <div className="food-grid">{next.map(f => <button key={f.id} className="food-tile" onClick={() => nav.push('food', { id: f.id })}><FoodArt food={f} size="100%" /><span className="nm">{f.name}</span><span className="small muted">{f.a ? 'Allergen' : f.n.fe >= 2 ? 'eisenreich' : f.s ? 'Saison' : ''}</span></button>)}</div>
          </section>
        )}

        <section className="section">
          <div className="section-head"><span className="eyebrow">Nährstoff des Tages</span><button className="link" onClick={() => nav.go('explore', 'nutrient', { id: focus.id })}>Im Atlas</button></div>
          <h2 className="h2">{focus.name}</h2>
          <p className="muted prose small">{focus.why}</p>
          <div className="inline">{focusFoods.map(f => <button key={f.id} className="chip" onClick={() => nav.push('food', { id: f.id })}>{f.name}</button>)}</div>
        </section>

        <section className="section">
          <div className="section-head"><h2 className="h2">Fortschritt</h2><button className="link" onClick={() => nav.go('journal', 'firstfoods')}>100 First Foods</button></div>
          <div className="inline" style={{ gap: 18, flexWrap: 'nowrap' }}>
            <Ring value={stats.count} max={100} />
            <div className="stack-s small">
              <div><b>{stats.groups.size}</b> von 14 Lebensmittelgruppen</div>
              <div><b>{stats.favs.length}</b> Favoriten</div>
              <div className="muted">{stats.recent[0] ? `Zuletzt neu: ${stats.recent.slice(0, 3).map(f => f.name).join(', ')}` : 'Jedes neue Lebensmittel wird in der Sammlung freigeschaltet.'}</div>
            </div>
          </div>
        </section>

        <section className="list">
          <button className="row" onClick={() => nav.push('shopping')}><Icon name="cart" /><span className="grow"><span className="title">Einkaufsliste</span><span className="sub" style={{ display: 'block' }}>{state.shopping.items.length ? `${shopOpen} offen` : 'Aus dem Wochenplan erstellen'}</span></span><Icon name="chev" /></button>
          <button className="row" onClick={() => nav.push('pantry')}><Icon name="box" /><span className="grow"><span className="title">Vorratskammer</span><span className="sub" style={{ display: 'block', color: pantryWarn.length ? 'var(--warn)' : undefined }}>{pantryWarn.length ? `${pantryWarn.length} bald fällig oder abgelaufen` : `${state.pantry.length} Einträge`}</span></span><Icon name="chev" /></button>
        </section>
      </Screen>
      <MealSheet open={!!sheet} onClose={() => setSheet(null)} date={t} meal={sheet ? (state.plan[t] || []).find(m => m.id === sheet.id) || sheet : null} />
    </>
  );
}

export function Ring({ value, max }) {
  const r = 52, c = 2 * Math.PI * r, p = Math.min(1, value / max);
  return (
    <div className="progress-ring" role="img" aria-label={`${value} von ${max} Lebensmitteln entdeckt`}>
      <svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r={r} fill="none" stroke="var(--tint)" strokeWidth="6" /><circle cx="60" cy="60" r={r} fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 60 60)" /></svg>
      <div className="c"><div><b className="num">{value}</b><span className="small muted">entdeckt</span></div></div>
    </div>
  );
}

function PreStart({ rd }) {
  const { state, dispatch, nav, toast } = useApp();
  const c = state.child;
  const t = L.todayISO();
  const planned = c.startDate && L.diffDays(c.startDate, t) > 0;
  return (
    <section className="section">
      <h2 className="h2">{planned ? `Start in ${L.diffDays(c.startDate, t)} Tagen` : 'Bereit für den ersten Löffel?'}</h2>
      <div className="list">
        {rd.core.map(r => <div key={r.id} className="row"><span className="box" style={{ borderRadius: 99, background: c.readiness[r.id] ? 'var(--primary)' : 'transparent', borderColor: c.readiness[r.id] ? 'var(--primary)' : undefined, color: 'var(--on-primary)' }}>{c.readiness[r.id] && <Icon name="check" size={14} stroke={2.4} />}</span><span className="grow"><span className="title">{r.title}</span></span></div>)}
      </div>
      {rd.tooEarly && <p className="callout small">Vor der 17. Lebenswoche ist Beikost nicht empfohlen. Milch deckt jetzt alles ab.</p>}
      {!rd.tooEarly && !rd.allCore && <p className="callout small">Noch nicht alle Hauptzeichen erfüllt – FIRST BITES empfiehlt deshalb noch keinen Start.{rd.late ? ' Mit etwa 7 Monaten ohne Reifezeichen: bitte mit der Kinderarztpraxis sprechen.' : ''}</p>}
      {rd.allCore && !planned && (
        <div className="panel tinted stack">
          <p className="small">Alle drei Hauptzeichen sind erfüllt.{rd.early ? ' Die meisten Fachstellen empfehlen den Start um den 6. Monat – bei Unsicherheit die Kinderarztpraxis fragen.' : ''} Wann ihr startet, entscheidet ihr.</p>
          <button className="btn small" onClick={() => { dispatch({ type: 'child', patch: { startDate: t } }); toast('Beikoststart auf heute gesetzt'); }}>Heute starten</button>
        </div>
      )}
      <div className="inline"><button className="btn ghost small" onClick={() => nav.push('readiness')}>Reifezeichen aktualisieren</button><button className="btn ghost small" onClick={() => nav.push('safety')}>Sicherheit vorbereiten</button></div>
      <div className="list">
        <div className="eyebrow" style={{ paddingBottom: 6 }}>Vorbereitung</div>
        {['Säuglings-Erste-Hilfe-Kurs besuchen oder auffrischen', 'Hochstuhl mit Fußstütze für aufrechtes Sitzen', 'Kleinen offenen Becher für Wasser bereitstellen', 'Eisenreiche Basis vorkochen (z. B. Fleischbrei-Würfel)'].map(x => <div key={x} className="row small"><Icon name="sprout" size={18} />{x}</div>)}
      </div>
    </section>
  );
}
