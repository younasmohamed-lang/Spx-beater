import React, { useState } from 'react';
import { useApp, TopBar, Screen, Icon, Chips, Evidence, Sources, NutrientDots } from '../components/ui.jsx';
import { FoodArt } from '../components/art.jsx';
import { RecipeCard } from '../components/meal.jsx';
import { NUTRIENTS, NUTRIENT_MAP, AREAS } from '../data/knowledge.js';
import { FOODS, FOOD_MAP } from '../data/foods.js';
import { RECIPES } from '../data/recipes.js';
import * as L from '../lib/logic.js';

export function NutrientAtlas() {
  const { state, nav } = useApp();
  const [area, setArea] = useState(null);
  const [days, setDays] = useState(7);
  const v = L.nutrientVariety(state, days);
  const list = NUTRIENTS.filter(n => !area || n.areas.includes(area));
  return (
    <>
      <TopBar title="Nutrient Atlas" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Nutrient Atlas</span><h1 className="h1">Was kleine Körper <em>brauchen</em></h1><p className="muted prose">Muttermilch oder Pre-Nahrung bleiben im ersten Jahr die Basis. Beikost ergänzt – vor allem Eisen, Zink und gute Fette.</p></div>

        <section className="section">
          <div className="section-head"><h2 className="h2">Angebotene Vielfalt</h2><Chips value={String(days)} onChange={d => setDays(Number(d || 7))} options={[{ id: '7', name: '7 Tage' }, { id: '14', name: '14 Tage' }]} label="Zeitraum" /></div>
          {v.foods.length === 0 ? <p className="small muted">Noch keine angebotenen Lebensmittel in diesem Zeitraum. Markiere Mahlzeiten als „angeboten“ oder setze in der Food Library einen Status.</p> : (
            <div className="atlas-bars">
              {NUTRIENTS.map(n => { const c = (v.byNutrient[n.id] || []).length; return (
                <button key={n.id} className="abar" onClick={() => nav.push('nutrient', { id: n.id })} aria-label={`${n.name}: ${c} angebotene Lebensmittel`}>
                  <span className="lbl">{n.name}</span>
                  <span className="dots">{[1, 2, 3, 4, 5].map(i => <i key={i} className={c >= i ? 'on' : ''} />)}</span>
                  <span className="n num">{c}</span>
                </button>
              ); })}
            </div>
          )}
          <p className="hint">Zählt die verschiedenen Lebensmittel mit nennenswertem Gehalt, die du in diesem Zeitraum angeboten hast ({v.foods.length} insgesamt). Das ist ein Blick auf die Vielfalt des Angebots, keine Aussage über die tatsächliche Aufnahme oder eine Versorgung.</p>
        </section>

        <section className="section">
          <div className="label">Wofür?</div>
          <Chips value={area} onChange={setArea} options={Object.entries(AREAS).map(([id, name]) => ({ id, name }))} label="Bereich" />
          <div className="list">
            {list.map(n => (
              <button key={n.id} className="row" onClick={() => nav.push('nutrient', { id: n.id })}>
                <span style={{ width: 44, height: 44, borderRadius: 99, border: '1px solid var(--line-strong)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: '.95rem', flex: 'none' }}>{n.short}</span>
                <span className="grow"><span className="title">{n.name}</span><span className="sub" style={{ display: 'block' }}>{n.areas.map(a => AREAS[a]).join(' · ')}</span></span><Icon name="chev" />
              </button>
            ))}
          </div>
        </section>
      </Screen>
    </>
  );
}

export function NutrientDetail({ id }) {
  const { state, nav } = useApp();
  const n = NUTRIENT_MAP[id] || NUTRIENTS[0];
  const foods = FOODS.filter(f => (f.n[n.id] || 0) >= 1 && L.foodAllowedByDiet(f, state.child.diet)).sort((a, b) => (b.n[n.id] - a.n[n.id]) || (a.ev ? 1 : 0) - (b.ev ? 1 : 0));
  const recipes = RECIPES.filter(r => r.auto && (L.recipeNutrients(r)[n.id] || 0) >= 2).slice(0, 8);
  const offered = (L.nutrientVariety(state, 7).byNutrient[n.id] || []).map(x => FOOD_MAP[x.id]);
  return (
    <>
      <TopBar title={n.name} back />
      <Screen>
        <div className="stack">
          <div className="inline"><span className="eyebrow">Nährstoff</span><Evidence ev={n.ev} /></div>
          <h1 className="display" style={{ fontSize: 'var(--step-4)' }}>{n.name}</h1>
          <div className="inline">{n.areas.map(a => <span key={a} className="tag">{AREAS[a]}</span>)}</div>
        </div>
        <p className="lead prose">{n.why}</p>
        <section className="section">
          <h2 className="h2">Im Alltag</h2>
          <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{n.tips.map((t, i) => <li key={i} className="prose">{t}</li>)}</ul>
          {n.note && <div className={'callout ' + (n.ev === 'kont' ? 'warn' : '')}><p className="small">{n.note}</p></div>}
        </section>
        <section className="section">
          <div className="section-head"><h2 className="h2">Gute Quellen</h2><button className="link" onClick={() => nav.push('foods', { nutrient: n.id })}>Alle {foods.length}</button></div>
          <div className="food-grid">{foods.slice(0, 8).map(f => <button key={f.id} className="food-tile" onClick={() => nav.push('food', { id: f.id })}><FoodArt food={f} size="100%" /><span className="nm">{f.name}</span><span className="np" style={{ alignSelf: 'flex-start', fontSize: '.7rem' }}><NutrientDots level={f.n[n.id]} />{f.n[n.id] === 2 ? 'gute Quelle' : 'Beitrag'}</span></button>)}</div>
          {foods.some(f => f.ev) && <p className="hint">Mit „Kontrovers“ markierte Lebensmittel (z. B. Leber, Hanfsamen) werden vom Planer nicht vorgeschlagen.</p>}
        </section>
        <section className="section">
          <h2 className="h2">Diese Woche angeboten</h2>
          {offered.length ? <div className="chips">{offered.map(f => <button key={f.id} className="chip" onClick={() => nav.push('food', { id: f.id })}>{f.name}</button>)}</div> : <p className="small muted">In den letzten 7 Tagen wurde noch kein Lebensmittel mit nennenswertem {n.name}-Gehalt dokumentiert.</p>}
        </section>
        {recipes.length > 0 && <section className="section"><h2 className="h2">Rezepte</h2><div className="hscroll">{recipes.map(r => <RecipeCard key={r.id} r={r} />)}</div></section>}
        <Sources pages={n.pages} src={[...n.src, 'NUTRDB']} />
      </Screen>
    </>
  );
}
