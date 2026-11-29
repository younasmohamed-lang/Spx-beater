import React, { useMemo, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Chips, Seg, Evidence, Sources, Empty, NutrientDots, Toggle } from '../components/ui.jsx';
import { FoodArt, PlateArt } from '../components/art.jsx';
import { RecipeCard, AddToPlanSheet, recipeArtFoods, hashNum } from '../components/meal.jsx';
import { FOODS, FOOD_MAP, CATEGORIES, STAGE_LABEL, PREP, SHOP_SECTION } from '../data/foods.js';
import { RECIPES, RECIPE_MAP, RECIPE_CATS } from '../data/recipes.js';
import { ALLERGEN_MAP, NUTRIENTS, NUTRIENT_MAP, GRASP } from '../data/knowledge.js';
import * as L from '../lib/logic.js';

const RISK = ['Gering', 'Mittel – richtige Form wichtig', 'Hoch – nur modifiziert anbieten'];

export function Explore() {
  const { nav, state } = useApp();
  const month = new Date().getMonth() + 1;
  const seasonal = FOODS.filter(f => f.s && (f.s[0] <= f.s[1] ? month >= f.s[0] && month <= f.s[1] : month >= f.s[0] || month <= f.s[1])).slice(0, 12);
  const items = [
    { s: 'foods', t: 'Food Library', d: `${FOODS.length} Lebensmittel mit Zubereitung, Nährstoffen und Schnittform`, f: 'brokkoli' },
    { s: 'recipes', t: 'Recipe Studio', d: `${RECIPES.length} Rezepte – BLW- und Brei-Varianten, sicherheitsgeprüft`, f: 'lachs' },
    { s: 'cutting', t: 'Cutting Guide', d: 'Schnittformen nach Griffentwicklung, mit Druck-Test und Faust-Check', f: 'suesskartoffel' },
    { s: 'nutrients', t: 'Nutrient Atlas', d: '13 Nährstoffe und ihre Bedeutung für Gehirn, Blut und Knochen', f: 'ei' }
  ];
  return (
    <>
      <TopBar title="Explore" />
      <Screen>
        <div className="stack"><span className="eyebrow">Explore</span><h1 className="h1">Wissen, das <em>schmeckt</em></h1></div>
        <div className="list">
          {items.map(i => (
            <button key={i.s} className="row" onClick={() => nav.push(i.s)} style={{ padding: '16px 0' }}>
              <FoodArt food={FOOD_MAP[i.f]} size={72} />
              <span className="grow"><span className="h3" style={{ display: 'block' }}>{i.t}</span><span className="sub" style={{ display: 'block' }}>{i.d}</span></span><Icon name="chev" />
            </button>
          ))}
        </div>
        {seasonal.length > 0 && (
          <section className="section">
            <div className="section-head"><h2 className="h2">Jetzt in Saison</h2><span className="small muted">Regional, {L.monthLabel(L.todayISO()).split(' ')[0]}</span></div>
            <div className="hscroll">{seasonal.map(f => <button key={f.id} className="food-tile" style={{ width: 96 }} onClick={() => nav.push('food', { id: f.id })}><FoodArt food={f} size="100%" /><span className="nm">{f.name}</span></button>)}</div>
          </section>
        )}
        <section className="section">
          <div className="section-head"><h2 className="h2">Favoriten</h2></div>
          {state.favorites.length === 0 ? <p className="small muted">Markiere Rezepte mit dem Herz – sie erscheinen hier.</p> : <div className="hscroll">{state.favorites.map(id => RECIPE_MAP[id] && <RecipeCard key={id} r={RECIPE_MAP[id]} />)}</div>}
        </section>
      </Screen>
    </>
  );
}

// ——— Food Library ———
export function Foods({ cat: cat0 = null, nutrient: n0 = null }) {
  const { state, nav } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(cat0);
  const [stage, setStage] = useState(null);
  const [nut, setNut] = useState(n0);
  const [alg, setAlg] = useState(null);
  const [prep, setPrep] = useState(null);
  const [status, setStatus] = useState(null);
  const [showF, setShowF] = useState(!!n0);
  const curStage = L.stageFor(state.child) || 1;
  const list = useMemo(() => FOODS.filter(f =>
    (!q || f.name.toLowerCase().includes(q.toLowerCase()) || f.d.toLowerCase().includes(q.toLowerCase())) &&
    (!cat || f.cat === cat) &&
    (!stage || (stage === 'now' ? f.stage <= curStage : f.stage === Number(stage))) &&
    (!nut || (f.n[nut] || 0) >= 1) &&
    (!alg || (alg === 'yes' ? !!f.a : !f.a)) &&
    (!prep || f.p.includes(prep)) &&
    (!status || (state.foods[f.id]?.status || 'new') === status)
  ).sort((a, b) => (nut ? (b.n[nut] || 0) - (a.n[nut] || 0) : 0) || a.name.localeCompare(b.name)), [q, cat, stage, nut, alg, prep, status, state.foods]);
  const active = [stage, nut, alg, prep, status].filter(Boolean).length;
  return (
    <>
      <TopBar title="Food Library" back />
      <Screen>
        <div className="stack"><span className="eyebrow">{FOODS.length} Lebensmittel</span><h1 className="h1">Food Library</h1></div>
        <div className="search"><Icon name="search" size={18} /><input className="input" placeholder="Lebensmittel suchen" value={q} onChange={e => setQ(e.target.value)} aria-label="Lebensmittel suchen" /></div>
        <Chips scroll value={cat} onChange={setCat} options={CATEGORIES} label="Lebensmittelgruppe" />
        <button className="textbtn inline" style={{ alignSelf: 'flex-start' }} onClick={() => setShowF(!showF)}><Icon name="filter" size={16} />Filter{active ? ` (${active})` : ''}</button>
        {showF && (
          <div className="stack panel">
            <div className="label">Entwicklungsstand</div>
            <Chips value={stage} onChange={setStage} options={[{ id: 'now', name: 'Passt jetzt' }, ...[1, 2, 3, 4].map(s => ({ id: String(s), name: STAGE_LABEL[s] }))]} label="Entwicklungsstand" />
            <div className="label">Nährstoff</div>
            <Chips value={nut} onChange={setNut} options={NUTRIENTS.map(n => ({ id: n.id, name: n.name }))} label="Nährstoff" />
            <div className="label">Allergenstatus</div>
            <Chips value={alg} onChange={setAlg} options={[{ id: 'yes', name: 'Allergen' }, { id: 'no', name: 'Kein Top-9-Allergen' }]} label="Allergen" />
            <div className="label">Zubereitung</div>
            <Chips value={prep} onChange={setPrep} options={Object.entries(PREP).map(([id, name]) => ({ id, name }))} label="Zubereitung" />
            <div className="label">Mein Status</div>
            <Chips value={status} onChange={setStatus} options={L.FOOD_STATUS.map(s => ({ id: s.id, name: s.name }))} label="Status" />
            {active > 0 && <button className="btn ghost small" onClick={() => { setStage(null); setNut(null); setAlg(null); setPrep(null); setStatus(null); }}>Filter zurücksetzen</button>}
          </div>
        )}
        <span className="small muted">{list.length} Treffer</span>
        {list.length === 0 ? <Empty icon="search" title="Nichts gefunden" text="Probiere einen anderen Begriff oder setze Filter zurück." /> : (
          <div className="food-grid">
            {list.map(f => { const st = state.foods[f.id]?.status || 'new'; return (
              <button key={f.id} className="food-tile" onClick={() => nav.push('food', { id: f.id })}>
                <span style={{ position: 'relative', display: 'block' }}><FoodArt food={f} size="100%" />{st !== 'new' && <span className="st" style={{ background: L.FOOD_STATUS_MAP[st].color }} title={L.FOOD_STATUS_MAP[st].name} />}</span>
                <span className="nm">{f.name}</span>
                <span className="small muted" style={{ fontSize: '.7rem' }}>{f.a ? 'Allergen · ' : ''}{f.stage > curStage ? STAGE_LABEL[f.stage] : CATEGORIES.find(c => c.id === f.cat).name}</span>
              </button>
            ); })}
          </div>
        )}
      </Screen>
    </>
  );
}

export function FoodDetail({ id }) {
  const { state, dispatch, nav, toast } = useApp();
  const f = FOOD_MAP[id];
  const [note, setNote] = useState(state.foods[id]?.note || '');
  if (!f) return <><TopBar title="Lebensmittel" back /><Screen><Empty title="Nicht gefunden" /></Screen></>;
  const st = state.foods[id]?.status || 'new';
  const recipes = RECIPES.filter(r => r.ing.some(i => i.food === id));
  const swaps = L.ingredientSwaps(state, id);
  const log = (state.foodLog || []).filter(e => e.foodId === id).slice(-6).reverse();
  const al = f.a ? L.allergenStatus(state, f.a) : null;
  const stageNow = L.stageFor(state.child) || 1;
  const vit = [['a', 'Vitamin A'], ['c', 'Vitamin C'], ['d', 'Vitamin D'], ['b12', 'Vitamin B12']].filter(([k]) => f.n[k]);
  return (
    <>
      <TopBar title={f.name} back />
      <Screen>
        <div className="stack">
          <FoodArt food={f} size="100%" rounded={24} />
          <div className="inline"><span className="eyebrow">{CATEGORIES.find(c => c.id === f.cat).name}</span>{f.a && <span className="tag allergen">Allergen: {ALLERGEN_MAP[f.a].name}</span>}{f.gl && <span className="tag">Glutenhaltig</span>}{f.ev && <Evidence ev="kont" />}</div>
          <h1 className="h1">{f.name}</h1>
          <p className="lead prose">{f.d}</p>
          <div className="inline small"><span className={'tag ' + (f.stage <= stageNow ? 'ok' : 'warn')}>{STAGE_LABEL[f.stage]}</span>{f.s && <span className="tag">Saison {['', 'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'][f.s[0]]}–{['', 'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'][f.s[1]]}</span>}</div>
        </div>

        {f.warn && <div className={'callout ' + (f.ev ? 'warn' : 'alarm')}><div className="inline"><b>Sicherheitshinweis</b>{f.ev ? <Evidence ev="kont" /> : <Evidence ev="leit" />}</div><p className="small" style={{ marginTop: 4 }}>{f.warn}</p></div>}

        <section className="section">
          <div className="label">Mein Status</div>
          <div className="chips">{L.FOOD_STATUS.map(s => <button key={s.id} className="chip" aria-pressed={st === s.id} onClick={() => { dispatch({ type: 'foodStatus', foodId: id, status: s.id }); toast(`${f.name}: ${s.name}`); }}><span style={{ width: 8, height: 8, borderRadius: 9, background: s.color }} />{s.name}</button>)}</div>
          {st === 'reaction' && <p className="callout alarm small">Bei möglichen Reaktionen das Lebensmittel nicht erneut anbieten und mit der Kinderarztpraxis sprechen. Notfallzeichen → 112. <button className="textbtn" onClick={() => nav.push('safety')}>Safety Center</button></p>}
          {st === 'disliked' && <p className="hint">Ganz normal: Viele Babys brauchen bis zu 15 Anläufe. Biete es ohne Druck neben einem Lieblingsessen wieder an (Handbuch S. 24).</p>}
        </section>

        <section className="section">
          <h2 className="h2">Nährstoffprofil</h2>
          <dl className="kv">
            <dt>Eisen</dt><dd><Level v={f.n.fe} /></dd>
            <dt>Zink</dt><dd><Level v={f.n.zn} /></dd>
            <dt>Cholin</dt><dd><Level v={f.n.ch} /></dd>
            <dt>Omega-3</dt><dd>{f.n.dha ? <>DHA <Level v={f.n.dha} /></> : f.n.o3 ? <>pflanzliches ALA <Level v={f.n.o3} /></> : <Level v={0} />}</dd>
            <dt>Vitamine</dt><dd>{vit.length ? vit.map(([k, n]) => <span key={k} className="np" style={{ marginRight: 6, marginBottom: 4 }}><NutrientDots level={f.n[k]} />{n}</span>) : <span className="muted">kein Schwerpunkt</span>}</dd>
            <dt>Weitere</dt><dd className="nutr-pills">{['ca', 'i', 'fi', 'fa'].filter(k => f.n[k]).map(k => <button key={k} className="np" style={{ border: 0 }} onClick={() => nav.push('nutrient', { id: k })}><NutrientDots level={f.n[k]} />{NUTRIENT_MAP[k].name}</button>)}{!['ca', 'i', 'fi', 'fa'].some(k => f.n[k]) && <span className="muted">–</span>}</dd>
          </dl>
          <p className="hint">Qualitative Einordnung: ●● gute Quelle, ● Beitrag. Keine Mengenangabe, da Portionen variieren.</p>
        </section>

        <section className="section">
          <h2 className="h2">Zubereitung</h2>
          <dl className="kv">
            <dt>Methoden</dt><dd>{f.p.map(p => PREP[p]).join(' · ')}</dd>
            <dt>Garzeit</dt><dd>{f.t}</dd>
            <dt>Brei</dt><dd>{f.brei}</dd>
            <dt>BLW-Form</dt><dd>{f.blw}{f.blw3 && <><br /><span className="muted">Ab Pinzettengriff: </span>{f.blw3}</>}</dd>
            <dt>Druck-Test</dt><dd>Gegart muss es sich zwischen Daumen und Zeigefinger mühelos zerdrücken lassen.</dd>
            <dt>Aufbewahrung</dt><dd>{f.store}</dd>
          </dl>
          <button className="btn ghost small" style={{ alignSelf: 'flex-start' }} onClick={() => nav.push('cutting', { focus: id })}><Icon name="knife" size={16} />Im Cutting Guide ansehen</button>
        </section>

        <section className="section">
          <h2 className="h2">Verschluckungsrisiko</h2>
          <div className="inline"><span className={'tag ' + ['ok', 'warn', 'alarm'][f.r]}>{RISK[f.r]}</span></div>
          <p className="small prose">{f.rn || 'Bei passender Form und weicher Konsistenz gut geeignet. Immer aufrecht sitzend und unter Aufsicht.'}</p>
        </section>

        {f.a && (
          <section className="section">
            <h2 className="h2">Allergen</h2>
            <button className="row" style={{ borderTop: '1px solid var(--line)' }} onClick={() => nav.go('journal', 'allergen', { id: f.a })}>
              <span className="tag allergen">{ALLERGEN_MAP[f.a].short}</span><span className="grow"><span className="title">{L.ALLERGEN_STATUS_LABEL[al.status]}</span><span className="sub" style={{ display: 'block' }}>{al.count} dokumentierte Gaben{al.next ? ` · nächste ab ${L.fmtDay(al.next)}` : ''}</span></span><Icon name="chev" />
            </button>
          </section>
        )}

        {f.pair.length > 0 && (
          <section className="section">
            <h2 className="h2">Passt gut zu</h2>
            <div className="hscroll">{f.pair.map(p => FOOD_MAP[p] && <button key={p} className="food-tile" style={{ width: 84 }} onClick={() => nav.push('food', { id: p })}><FoodArt food={FOOD_MAP[p]} size="100%" /><span className="nm">{FOOD_MAP[p].name}</span></button>)}</div>
          </section>
        )}

        {recipes.length > 0 && (
          <section className="section">
            <h2 className="h2">Rezepte mit {f.name}</h2>
            <div className="hscroll">{recipes.map(r => <RecipeCard key={r.id} r={r} />)}</div>
          </section>
        )}

        {swaps.length > 0 && (
          <section className="section">
            <h2 className="h2">Ähnliche Alternativen</h2>
            <div className="chips">{swaps.map(s => <button key={s.id} className="chip" onClick={() => nav.push('food', { id: s.id })}>{s.name}</button>)}</div>
          </section>
        )}

        <section className="section">
          <div className="field"><label htmlFor="fd-note">Meine Notiz</label><textarea id="fd-note" className="input" value={note} onChange={e => setNote(e.target.value.slice(0, 500))} onBlur={() => { if ((state.foods[id]?.note || '') !== note) { dispatch({ type: 'foodNote', foodId: id, note }); toast('Notiz gespeichert'); } }} placeholder="z. B. mag es lieber gebacken" /></div>
          {log.length > 0 && <div className="stack-s"><div className="label">Verlauf</div>{log.map(e => <div key={e.id} className="small between"><span>{L.fmtDay(e.date)}</span><span className="muted">{L.FOOD_STATUS_MAP[e.status]?.name}</span></div>)}</div>}
        </section>

        <Sources pages={f.src} src={['NUTRDB', ...(f.warn ? ['BFR'] : []), ...(f.a ? ['EAACI'] : [])]} />
      </Screen>
    </>
  );
}
function Level({ v }) { return <span className="inline" style={{ gap: 6 }}><span className="np" style={{ padding: '2px 8px 2px 6px' }}><NutrientDots level={v || 0} />{v === 2 ? 'gute Quelle' : v === 1 ? 'Beitrag' : 'gering'}</span></span>; }

// ——— Recipe Studio ———
export function Recipes({ cat: cat0 = null }) {
  const { state } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(cat0);
  const [fitOnly, setFitOnly] = useState(true);
  const [known, setKnown] = useState(false);
  const [fav, setFav] = useState(false);
  const [quick, setQuick] = useState(false);
  const started = L.started(state.child);
  const list = useMemo(() => RECIPES.filter(r =>
    (!q || r.title.toLowerCase().includes(q.toLowerCase()) || r.ing.some(i => i.name.toLowerCase().includes(q.toLowerCase()))) &&
    (!cat || r.cats.includes(cat)) &&
    (!fitOnly || !started || L.recipeFit(state, r, L.todayISO(), { allowAllergen: L.nextAllergen(state) }).ok) &&
    (!known || L.recipeFoods(r).every(id => L.tried(state, id) || ['zimt', 'thymian', 'dill', 'petersilie', 'minze', 'basilikum', 'kurkuma', 'zitrone', 'rapsoel', 'olivenoel'].includes(id))) &&
    (!fav || state.favorites.includes(r.id)) &&
    (!quick || r.prep + r.cook <= 20)
  ), [q, cat, fitOnly, known, fav, quick, state.foods, state.favorites, state.allergens]);
  return (
    <>
      <TopBar title="Recipe Studio" back />
      <Screen>
        <div className="stack"><span className="eyebrow">{RECIPES.length} Rezepte</span><h1 className="h1">Recipe Studio</h1></div>
        <div className="search"><Icon name="search" size={18} /><input className="input" placeholder="Rezept oder Zutat suchen" value={q} onChange={e => setQ(e.target.value)} aria-label="Rezept suchen" /></div>
        <Chips scroll value={cat} onChange={setCat} options={RECIPE_CATS} label="Kategorie" />
        <div className="chips">
          {started && <button className="chip" aria-pressed={fitOnly} onClick={() => setFitOnly(!fitOnly)}>Passt jetzt</button>}
          <button className="chip" aria-pressed={known} onClick={() => setKnown(!known)}>Nur Bekanntes</button>
          <button className="chip" aria-pressed={fav} onClick={() => setFav(!fav)}><Icon name="heart" size={14} />Favoriten</button>
          <button className="chip" aria-pressed={quick} onClick={() => setQuick(!quick)}>≤ 20 Min.</button>
        </div>
        <span className="small muted">{list.length} Rezepte{fitOnly && started ? ' passend zu Entwicklungsstand, Allergenen und Ernährungsweise' : ''}</span>
        {list.length === 0 ? <Empty icon="book" title="Keine passenden Rezepte" text="Lockere die Filter – z. B. „Passt jetzt“ oder „Nur Bekanntes“." /> : <div className="grid2">{list.map(r => <RecipeCard key={r.id} r={r} wide />)}</div>}
      </Screen>
    </>
  );
}

export function RecipeDetail({ id }) {
  const { state, dispatch, nav, toast } = useApp();
  const r = RECIPE_MAP[id];
  const [mult, setMult] = useState(1);
  const [variant, setVariant] = useState(state.child.method === 'brei' ? 'brei' : 'blw');
  const [planOpen, setPlanOpen] = useState(false);
  if (!r) return <><TopBar title="Rezept" back /><Screen><Empty title="Rezept nicht gefunden" /></Screen></>;
  const allergens = L.recipeAllergens(r);
  const nutr = L.recipeNutrients(r);
  const fav = state.favorites.includes(id);
  const fit = L.started(state.child) ? L.recipeFit(state, r, L.todayISO(), { allowAllergen: L.nextAllergen(state) }) : { ok: true, reasons: [] };
  const similar = RECIPES.filter(x => x.id !== r.id && x.auto).map(x => ({ x, s: x.cats.filter(c => r.cats.includes(c)).length + L.recipeFoods(x).filter(f => L.recipeFoods(r).includes(f)).length * 0.7 })).sort((a, b) => b.s - a.s).slice(0, 6).map(o => o.x);
  const qty = i => (typeof i.qty === 'number' ? L.fmtQty(Math.round(i.qty * mult * 100) / 100, i.unit) : i.unit);
  function addShopping() {
    let n = 0;
    r.ing.filter(i => !i.noShop).forEach(i => {
      const f = FOOD_MAP[i.food];
      const key = (i.food || i.name.toLowerCase()) + '|' + i.unit;
      const ex = state.shopping.items.find(x => x.key === key && !x.checked);
      if (ex) dispatch({ type: 'shopItem', id: ex.id, patch: { qty: Math.round(((Number(ex.qty) || 0) + i.qty * mult) * 100) / 100 } });
      else dispatch({ type: 'shopAdd', item: { key, foodId: i.food || null, name: f ? f.name : i.name, qty: Math.round(i.qty * mult * 100) / 100, unit: i.unit, section: i.section || (f ? SHOP_SECTION[f.cat] : 'vorrat'), custom: false, recipes: [r.title] } });
      n++;
    });
    toast(`${n} Zutaten auf der Einkaufsliste`);
  }
  const why = { stage: 'Noch nicht für den aktuellen Entwicklungsstand vorgesehen.', diet: 'Passt nicht zur gewählten Ernährungsweise.', excluded: 'Enthält ein ausgeschlossenes Lebensmittel oder eines mit möglicher Reaktion.', allergy: 'Enthält ein Allergen, das bekannt ist oder pausiert wurde.', multiNew: 'Enthält mehrere noch nicht eingeführte Allergene.', newAllergen: 'Enthält ein noch nicht eingeführtes Allergen, das gerade nicht an der Reihe ist.' };
  return (
    <>
      <TopBar title={r.title} back right={<button className="iconbtn" onClick={() => { dispatch({ type: 'favorite', recipeId: id }); toast(fav ? 'Aus Favoriten entfernt' : 'Zu Favoriten hinzugefügt'); }} aria-label={fav ? 'Favorit entfernen' : 'Als Favorit speichern'} aria-pressed={fav} style={{ color: fav ? 'var(--warm)' : undefined }}><Icon name="heart" stroke={fav ? 2.2 : 1.6} /></button>} />
      <Screen>
        <div className="stack">
          <PlateArt foods={recipeArtFoods(r)} seed={hashNum(r.id)} label={r.title} />
          <div className="inline">{r.cats.map(c => <span key={c} className="tag">{RECIPE_CATS.find(x => x.id === c).name}</span>)}</div>
          <h1 className="h1">{r.title}</h1>
          {r.sub && <p className="lead">{r.sub}</p>}
          <div className="stat-line">
            <div><span>Vorbereitung</span><b className="num">{r.prep} Min.</b></div>
            <div><span>Garzeit</span><b className="num">{r.cook >= 60 ? `${Math.round(r.cook / 6) / 10} Std.` : `${r.cook} Min.`}</b></div>
            <div><span>Ab</span><b style={{ fontSize: '1rem' }}>{STAGE_LABEL[r.stage].replace('Ab ', '')}</b></div>
          </div>
          <div className="inline">{r.origin === 'hb' ? <><Evidence ev="hb" /><span className="small muted">Ausgangspunkt Handbuch S. {r.src.join(', ')} – eigenständig formuliert und geprüft</span></> : <><Evidence ev="red" /><span className="small muted">FIRST-BITES-Rezept</span></>}</div>
        </div>
        {!fit.ok && <div className="callout warn small">{why[fit.reasons[0]]}</div>}
        {r.note && <div className="callout warn"><div className="inline"><b>Kritisch geprüft</b>{r.ev && <Evidence ev={r.ev} />}</div><p className="small" style={{ marginTop: 4 }}>{r.note}</p></div>}

        <div className="inline">
          <button className="btn small" onClick={() => setPlanOpen(true)}><Icon name="planner" size={16} />Zum Wochenplan</button>
          <button className="btn ghost small" onClick={addShopping}><Icon name="cart" size={16} />Zur Einkaufsliste</button>
        </div>

        <section className="section">
          <div className="between"><h2 className="h2">Zutaten</h2>
            <div className="qty" aria-label="Menge anpassen"><button onClick={() => setMult(Math.max(0.5, mult - 0.5))} aria-label="Weniger">−</button><span className="num">{Math.round(r.serv * mult * 10) / 10} {r.servLabel.split(' ')[0]}</span><button onClick={() => setMult(Math.min(6, mult + 0.5))} aria-label="Mehr">+</button></div>
          </div>
          <p className="hint">{r.servLabel} – Mengen sind Orientierung für die Zubereitung, keine Verzehrvorgabe.</p>
          <div className="list">
            {r.ing.map((i, k) => { const f = FOOD_MAP[i.food]; const known = f && L.tried(state, f.id); const inPantry = f && L.pantryHas(state, f.id); return (
              <div key={k} className="row" style={{ padding: '10px 0' }}>
                {f ? <button style={{ border: 0, background: 'none', padding: 0 }} onClick={() => nav.push('food', { id: f.id })} aria-label={f.name}><FoodArt food={f} size={36} rounded={10} /></button> : <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--art-bg)', flex: 'none' }} />}
                <span className="grow"><span>{i.name}</span><span className="sub" style={{ display: 'block' }}>{[f?.a && `Allergen ${ALLERGEN_MAP[f.a].short}`, f && !known && f.cat !== 'fette' && 'neu für dein Baby', inPantry && 'im Vorrat'].filter(Boolean).join(' · ')}</span></span>
                <span className="num small" style={{ fontWeight: 600 }}>{qty(i)}</span>
              </div>
            ); })}
          </div>
        </section>

        <section className="section">
          <h2 className="h2">Zubereitung</h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>{r.steps.map((s, i) => <li key={i} className="prose">{s}</li>)}</ol>
        </section>

        {(r.blw || r.brei) && (
          <section className="section">
            <Seg value={variant} onChange={setVariant} options={[{ id: 'blw', name: 'BLW-Variante' }, { id: 'brei', name: 'Brei-Variante' }]} label="Variante" />
            <p className="prose">{variant === 'blw' ? r.blw || 'Für dieses Rezept ist keine eigene Fingerfood-Variante nötig.' : r.brei || 'Für dieses Rezept gibt es keine eigene Brei-Variante.'}</p>
          </section>
        )}

        <section className="section">
          <h2 className="h2">Nährstoffe & Allergene</h2>
          <div className="nutr-pills">{Object.entries(nutr).sort((a, b) => b[1] - a[1]).map(([k, v]) => <button key={k} className="np" style={{ border: 0 }} onClick={() => nav.push('nutrient', { id: k })}><NutrientDots level={v} />{NUTRIENT_MAP[k].name}</button>)}</div>
          <div className="inline">{allergens.length ? allergens.map(a => { const s = L.allergenStatus(state, a); return <button key={a} className="tag allergen" style={{ cursor: 'pointer' }} onClick={() => nav.go('journal', 'allergen', { id: a })}>{ALLERGEN_MAP[a].name} · {L.ALLERGEN_STATUS_LABEL[s.status]}</button>; }) : <span className="tag ok">Ohne Top-9-Allergene</span>}{L.recipeGluten(r) && <span className="tag">Glutenhaltig</span>}</div>
          <p className="hint">Qualitativ aus den Zutaten abgeleitet – wie viel dein Baby tatsächlich isst, ist nicht bekannt.</p>
        </section>

        {r.safety.length > 0 && (
          <section className="section">
            <h2 className="h2">Sicherheit</h2>
            <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{r.safety.map((s, i) => <li key={i}>{s}</li>)}<li>Immer aufrecht sitzend und unter Aufsicht. Kein Salz, kein Zucker, kein Honig.</li></ul>
          </section>
        )}

        <section className="section">
          <h2 className="h2">Aufbewahrung</h2>
          <dl className="kv"><dt>Kühlschrank</dt><dd>{r.store}</dd><dt>Einfrieren</dt><dd>{r.freeze || 'Nicht empfohlen.'}</dd></dl>
          {r.freeze && <button className="btn ghost small" style={{ alignSelf: 'flex-start' }} onClick={() => { dispatch({ type: 'pantryAdd', item: { name: r.title, recipeId: r.id, foodId: null, type: 'tk_rezept', qty: r.serv, unit: r.servLabel.split(' ')[0], preparedAt: L.todayISO(), frozenAt: L.todayISO() } }); toast('In der Vorratskammer als eingefroren vermerkt'); }}><Icon name="snow" size={16} />Als eingefroren vermerken</button>}
        </section>

        {similar.length > 0 && <section className="section"><h2 className="h2">Ähnliche Rezepte</h2><div className="hscroll">{similar.map(x => <RecipeCard key={x.id} r={x} />)}</div></section>}
        <Sources pages={r.src} src={['NGIL', ...(allergens.length ? ['EAACI'] : []), 'BFR']} />
      </Screen>
      <AddToPlanSheet open={planOpen} onClose={() => setPlanOpen(false)} recipeId={id} />
    </>
  );
}
