import React, { useMemo, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Sheet, Toggle, Empty, ConfirmButton, Evidence, Sources, copyText, isFramed } from '../components/ui.jsx';
import { FoodArt } from '../components/art.jsx';
import { RecipeCard } from '../components/meal.jsx';
import { FOODS, FOOD_MAP, SHOP_SECTIONS, SHOP_SECTION } from '../data/foods.js';
import { RECIPES } from '../data/recipes.js';
import { PANTRY_TYPES } from '../data/knowledge.js';
import * as L from '../lib/logic.js';

const UNITS = ['Stk', 'g', 'ml', 'EL', 'TL', 'Dose', 'Packung', 'Bund', 'Würfel', 'Portion'];

export function Shopping({ week = null }) {
  const { state, dispatch, toast, caps } = useApp();
  const [ws, setWs] = useState(week || state.shopping.weekStart || L.weekStart(L.todayISO()));
  const [adding, setAdding] = useState(false);
  const [edit, setEdit] = useState(null);
  const [item, setItem] = useState({ name: '', qty: '', unit: 'Stk', section: 'obstgemuese' });
  const items = state.shopping.items;
  const usePantry = state.shopping.usePantry;
  const days = L.weekDays(ws);
  const planned = days.reduce((a, d) => a + (state.plan[d] || []).length, 0);

  function generate() {
    const gen = L.buildShopping(state, days);
    const prev = Object.fromEntries(items.filter(i => !i.custom).map(i => [i.key, i]));
    const merged = [...items.filter(i => i.custom), ...gen.map(g => ({ id: prev[g.key]?.id || L.uid(), ...g, checked: prev[g.key]?.checked || false, custom: false }))];
    dispatch({ type: 'shopping', patch: { items: merged, weekStart: ws } });
    toast(gen.length ? `${gen.length} Zutaten aus ${planned} Mahlzeiten` : 'Diese Woche enthält noch keine Mahlzeiten');
  }
  const inPantry = i => usePantry && i.foodId && L.pantryHas(state, i.foodId);
  const text = L.shoppingText(items.filter(i => !inPantry(i)));
  async function share() {
    if (navigator.share && !isFramed) { try { await navigator.share({ title: 'Einkaufsliste', text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const ok = await copyText(text);
    toast(ok ? 'Teilen ist hier nicht verfügbar – Liste wurde kopiert' : 'Kopieren nicht möglich');
  }
  async function saveFile() {
    if (!caps.downloads) return;
    try { await caps.downloads.save({ filename: `einkaufsliste-${ws}.txt`, data: text }); toast('Datei gespeichert'); } catch (e) { toast(e && e.code === 'declined' ? 'Speichern abgebrochen' : 'Speichern ist hier nicht möglich'); }
  }
  const open = items.filter(i => !i.checked && !inPantry(i)).length;
  return (
    <>
      <TopBar title="Einkaufsliste" back />
      <Screen>
        <div className="print-only"><h1>FIRST BITES – Einkaufsliste {L.fmtDate(days[0])}–{L.fmtDate(days[6])}</h1></div>
        <div className="stack no-print"><span className="eyebrow">Smart Shopping List</span><h1 className="h1">Einkaufs&shy;liste</h1></div>
        <div className="panel stack no-print">
          <div className="between"><button className="iconbtn" onClick={() => setWs(L.addDays(ws, -7))} aria-label="Vorige Woche"><Icon name="back" /></button><span className="small"><b>{L.fmtDate(days[0])} – {L.fmtDate(days[6])}</b><br /><span className="muted">{planned} geplante Mahlzeiten</span></span><button className="iconbtn" onClick={() => setWs(L.addDays(ws, 7))} aria-label="Nächste Woche"><Icon name="chev" /></button></div>
          <button className="btn block" onClick={generate}><Icon name="refresh" size={18} />Aus Wochenplan {items.some(i => !i.custom) ? 'aktualisieren' : 'erstellen'}</button>
          <div className="between"><span className="small"><b>Vorrat berücksichtigen</b><br /><span className="muted">Zutaten aus der Vorratskammer ausblenden</span></span><Toggle checked={usePantry} onChange={v => dispatch({ type: 'shopping', patch: { usePantry: v } })} label="Vorrat berücksichtigen" /></div>
        </div>

        {items.length === 0 ? <Empty icon="cart" title="Die Liste ist leer" text="Erstelle sie aus dem Wochenplan oder füge eigene Produkte hinzu." /> : (
          <>
            <div className="between no-print"><span className="small muted">{open} offen · {items.length} gesamt</span><ConfirmButton label="Erledigte entfernen" confirmLabel="Entfernen?" onConfirm={() => { dispatch({ type: 'shopping', patch: { items: items.filter(i => !i.checked) } }); toast('Erledigte entfernt'); }} /></div>
            {SHOP_SECTIONS.map(sec => { const its = items.filter(i => i.section === sec.id && !inPantry(i)); if (!its.length) return null; return (
              <section key={sec.id} className="section">
                <h2 className="eyebrow">{sec.name}</h2>
                <div className="list">{its.map(i => (
                  <div key={i.id} className="row" style={{ padding: '10px 0' }}>
                    <button className="box" style={{ background: i.checked ? 'var(--primary)' : 'transparent', borderColor: i.checked ? 'var(--primary)' : undefined, color: 'var(--on-primary)', borderRadius: 7 }} onClick={() => dispatch({ type: 'shopItem', id: i.id, patch: { checked: !i.checked } })} aria-label={(i.checked ? 'Nicht erledigt: ' : 'Erledigt: ') + i.name} aria-pressed={i.checked}>{i.checked && <Icon name="check" size={16} stroke={2.2} />}</button>
                    <span className="grow" style={{ textDecoration: i.checked ? 'line-through' : 'none', color: i.checked ? 'var(--muted)' : undefined }}><span>{i.name}</span>{i.recipes?.length > 0 && <span className="sub" style={{ display: 'block' }}>{i.recipes.slice(0, 2).join(', ')}{i.recipes.length > 2 ? ` +${i.recipes.length - 2}` : ''}</span>}</span>
                    <button className="chip" onClick={() => setEdit({ ...i })} aria-label={`Menge bearbeiten: ${i.name}`}>{i.qty !== '' && i.qty != null ? L.fmtQty(i.qty, i.unit) : 'Menge'}</button>
                  </div>
                ))}</div>
              </section>
            ); })}
            {usePantry && items.some(inPantry) && (
              <section className="section"><h2 className="eyebrow">Bereits im Vorrat</h2><div className="chips">{items.filter(inPantry).map(i => <span key={i.id} className="chip" style={{ opacity: .7 }}><Icon name="box" size={14} />{i.name}</span>)}</div></section>
            )}
          </>
        )}

        <div className="stack no-print">
          <button className="btn soft block" onClick={() => setAdding(true)}><Icon name="plus" size={18} />Eigenes Produkt</button>
          <div className="grid3">
            <button className="btn ghost small" disabled={!items.length} onClick={async () => toast((await copyText(text)) ? 'Liste kopiert' : 'Kopieren nicht möglich')}><Icon name="copy" size={16} />Kopieren</button>
            <button className="btn ghost small" disabled={!items.length} onClick={share}><Icon name="share" size={16} />Teilen</button>
            {!isFramed ? <button className="btn ghost small" disabled={!items.length} onClick={() => window.print()}><Icon name="print" size={16} />Drucken</button>
              : caps.downloads ? <button className="btn ghost small" disabled={!items.length} onClick={saveFile}><Icon name="download" size={16} />Als Datei</button> : null}
          </div>
          {isFramed && <p className="hint">In dieser Ansicht sind Drucken und das System-Teilen blockiert. „Kopieren“ und „Als Datei“ funktionieren; in der installierten App (PWA) stehen Drucken und Teilen direkt zur Verfügung.</p>}
        </div>
      </Screen>

      <Sheet open={adding} onClose={() => setAdding(false)} title="Eigenes Produkt">
        <div className="field"><label htmlFor="si-name">Produkt</label><input id="si-name" className="input" list="food-names" value={item.name} onChange={e => { const f = FOODS.find(x => x.name.toLowerCase() === e.target.value.toLowerCase()); setItem({ ...item, name: e.target.value, section: f ? SHOP_SECTION[f.cat] : item.section }); }} placeholder="z. B. Feuchttücher, Avocado" /></div>
        <datalist id="food-names">{FOODS.map(f => <option key={f.id} value={f.name} />)}</datalist>
        <div className="grid2"><div className="field"><label htmlFor="si-qty">Menge</label><input id="si-qty" className="input" inputMode="decimal" value={item.qty} onChange={e => setItem({ ...item, qty: e.target.value.replace(',', '.').replace(/[^0-9.]/g, '') })} /></div><div className="field"><label htmlFor="si-unit">Einheit</label><select id="si-unit" className="input" value={item.unit} onChange={e => setItem({ ...item, unit: e.target.value })}>{UNITS.map(u => <option key={u}>{u}</option>)}</select></div></div>
        <div className="field"><label htmlFor="si-sec">Abteilung</label><select id="si-sec" className="input" value={item.section} onChange={e => setItem({ ...item, section: e.target.value })}>{SHOP_SECTIONS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <button className="btn block" disabled={!item.name.trim()} onClick={() => { const f = FOODS.find(x => x.name.toLowerCase() === item.name.trim().toLowerCase()); dispatch({ type: 'shopAdd', item: { name: item.name.trim(), qty: item.qty === '' ? '' : Number(item.qty), unit: item.unit, section: item.section, foodId: f?.id || null, key: 'custom|' + L.uid() } }); setItem({ name: '', qty: '', unit: 'Stk', section: item.section }); setAdding(false); toast('Hinzugefügt'); }}>Hinzufügen</button>
      </Sheet>
      <Sheet open={!!edit} onClose={() => setEdit(null)} title={edit?.name || ''}>
        {edit && <>
          <div className="grid2"><div className="field"><label htmlFor="se-qty">Menge</label><input id="se-qty" className="input" inputMode="decimal" value={edit.qty ?? ''} onChange={e => setEdit({ ...edit, qty: e.target.value.replace(',', '.').replace(/[^0-9.]/g, '') })} /></div><div className="field"><label htmlFor="se-unit">Einheit</label><select id="se-unit" className="input" value={edit.unit} onChange={e => setEdit({ ...edit, unit: e.target.value })}>{[...new Set([edit.unit, ...UNITS])].map(u => <option key={u}>{u}</option>)}</select></div></div>
          <button className="btn block" onClick={() => { dispatch({ type: 'shopItem', id: edit.id, patch: { qty: edit.qty === '' ? '' : Number(edit.qty), unit: edit.unit, custom: true } }); setEdit(null); toast('Gespeichert'); }}>Speichern</button>
          <ConfirmButton label="Produkt entfernen" confirmLabel="Wirklich entfernen?" icon="trash" className="btn ghost block" onConfirm={() => { dispatch({ type: 'shopRemove', id: edit.id }); setEdit(null); toast('Entfernt'); }} />
        </>}
      </Sheet>
    </>
  );
}

export function Pantry() {
  const { state, dispatch, toast } = useApp();
  const t = L.todayISO();
  const [open, setOpen] = useState(false);
  const blank = { type: 'tk_portion', name: '', qty: 1, unit: 'Würfel', preparedAt: t, frozenAt: t, recipeId: '' };
  const [p, setP] = useState(blank);
  const sugg = L.pantryRecipes(state, t);
  const err = !p.name.trim() ? 'Bitte einen Namen eingeben.' : p.preparedAt > t ? 'Das Zubereitungsdatum liegt in der Zukunft.' : null;
  function save() {
    const f = FOODS.find(x => x.name.toLowerCase() === p.name.trim().toLowerCase()) || FOODS.find(x => p.name.toLowerCase().includes(x.name.toLowerCase().split(' ')[0]));
    const r = RECIPES.find(x => x.id === p.recipeId);
    dispatch({ type: 'pantryAdd', item: { ...p, name: p.name.trim(), foodId: f?.id || (r ? L.recipeFoods(r)[0] : null), recipeId: p.recipeId || null, qty: Number(p.qty) || 1, frozenAt: p.type.startsWith('tk') ? p.frozenAt : null } });
    setOpen(false); setP(blank); toast('Im Vorrat gespeichert');
  }
  return (
    <>
      <TopBar title="Vorratskammer" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Baby Food Pantry</span><h1 className="h1">Vorrats&shy;kammer</h1><p className="muted prose">Frisches, Eingefrorenes und Vorgekochtes im Blick – mit Haltbarkeits-Orientierung.</p></div>
        <button className="btn block" onClick={() => { setP(blank); setOpen(true); }}><Icon name="plus" size={18} />Hinzufügen</button>
        {state.pantry.length === 0 ? <Empty icon="box" title="Noch leer" text="Trage Fleischbrei-Würfel, Gemüsepüree oder Vorräte ein. FIRST BITES schlägt dann passende Rezepte vor." /> : PANTRY_TYPES.map(type => { const its = state.pantry.filter(x => x.type === type.id); if (!its.length) return null; return (
          <section key={type.id} className="section">
            <h2 className="eyebrow">{type.name}</h2>
            <div className="list">{its.map(x => { const st = L.pantryStatus(x, t); return (
              <div key={x.id} className="row" style={{ alignItems: 'flex-start' }}>
                {x.foodId && FOOD_MAP[x.foodId] ? <FoodArt food={FOOD_MAP[x.foodId]} size={40} rounded={10} /> : <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--art-bg)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name={type.id.startsWith('tk') ? 'snow' : 'box'} size={18} /></span>}
                <div className="grow">
                  <div className="title">{x.name}</div>
                  <div className="sub">{x.qty} {x.unit}{x.preparedAt ? ` · ${type.id.startsWith('tk') ? 'eingefroren' : 'zubereitet'} ${L.fmtDate(x.frozenAt || x.preparedAt)}` : ''}</div>
                  {st.until && <span className={'tag ' + (st.level === 'expired' ? 'alarm' : st.level === 'soon' ? 'warn' : 'ok')}>{st.level === 'expired' ? 'Orientierungszeit überschritten' : st.left === 0 ? 'Heute verbrauchen' : `noch ca. ${st.left} Tage`}</span>}
                </div>
                <div className="stack-s" style={{ alignItems: 'flex-end' }}>
                  <div className="qty"><button onClick={() => (x.qty <= 1 ? dispatch({ type: 'pantryRemove', id: x.id }) : dispatch({ type: 'pantryUpdate', id: x.id, patch: { qty: x.qty - 1 } }))} aria-label="Eins verbraucht">−</button><span className="num" style={{ minWidth: 30 }}>{x.qty}</span><button onClick={() => dispatch({ type: 'pantryUpdate', id: x.id, patch: { qty: x.qty + 1 } })} aria-label="Eins mehr">+</button></div>
                  <ConfirmButton label="Entfernen" confirmLabel="Entfernen?" onConfirm={() => { dispatch({ type: 'pantryRemove', id: x.id }); toast('Entfernt'); }} />
                </div>
              </div>
            ); })}</div>
            <p className="hint">{type.hint}</p>
          </section>
        ); })}
        {sugg.length > 0 && (
          <section className="section">
            <h2 className="h2">Passt zu deinem Vorrat</h2>
            <div className="hscroll">{sugg.map(({ r }) => <RecipeCard key={r.id} r={r} />)}</div>
          </section>
        )}
        <section className="section">
          <div className="inline"><h2 className="h2">Aufbewahrung</h2><Evidence ev="red" /></div>
          <div className="list">
            {[['Kühlschrank', 'Selbstgekochte Babymahlzeiten abgedeckt bei höchstens 4 °C und innerhalb von etwa 24 Stunden verbrauchen.'], ['Einfrieren', 'Rasch abkühlen und portionsweise (Eiswürfelform) einfrieren. Mit Datum beschriften.'], ['Auftauen', 'Über Nacht im Kühlschrank oder direkt im Topf unter Rühren erhitzen.'], ['Aufwärmen', 'Nur einmal und gründlich erhitzen, dann auf Esstemperatur abkühlen lassen. Reste aus dem Schälchen nicht aufheben.'], ['Nicht erneut einfrieren', 'Aufgetaute, gekochte Speisen nicht wieder einfrieren.'], ['TK-Beeren', 'Für Babys immer mindestens 2 Minuten bei 90 °C erhitzen.']].map(([a, b]) => <div key={a} className="row" style={{ alignItems: 'flex-start' }}><Icon name={a === 'Einfrieren' ? 'snow' : a === 'Aufwärmen' ? 'flame' : 'clock'} size={18} /><div className="grow"><div className="title">{a}</div><div className="sub">{b}</div></div></div>)}
          </div>
          <p className="hint">Die Tage sind Orientierungswerte nach allgemeinen Hygieneempfehlungen. Riecht, sieht oder schmeckt etwas ungewöhnlich, nicht mehr verwenden.</p>
          <Sources pages={[75, 76, 103, 106]} src={['BFR', 'NGIL']} />
        </section>
      </Screen>
      <Sheet open={open} onClose={() => setOpen(false)} title="In den Vorrat">
        <div className="field"><label htmlFor="pa-type">Art</label><select id="pa-type" className="input" value={p.type} onChange={e => setP({ ...p, type: e.target.value })}>{PANTRY_TYPES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select><span className="hint">{PANTRY_TYPES.find(x => x.id === p.type).hint}</span></div>
        <div className="field"><label htmlFor="pa-rec">Aus Rezept (optional)</label><select id="pa-rec" className="input" value={p.recipeId} onChange={e => { const r = RECIPES.find(x => x.id === e.target.value); setP({ ...p, recipeId: e.target.value, name: r ? r.title : p.name }); }}><option value="">–</option>{RECIPES.filter(r => r.freeze || r.store).map(r => <option key={r.id} value={r.id}>{r.title}</option>)}</select></div>
        <div className="field"><label htmlFor="pa-name">Bezeichnung</label><input id="pa-name" className="input" list="pantry-foods" value={p.name} onChange={e => setP({ ...p, name: e.target.value.slice(0, 60) })} placeholder="z. B. Kürbispüree" /></div>
        <datalist id="pantry-foods">{FOODS.map(f => <option key={f.id} value={f.name} />)}</datalist>
        <div className="grid2"><div className="field"><label htmlFor="pa-qty">Menge</label><input id="pa-qty" className="input" type="number" min="1" value={p.qty} onChange={e => setP({ ...p, qty: e.target.value })} /></div><div className="field"><label htmlFor="pa-unit">Einheit</label><select id="pa-unit" className="input" value={p.unit} onChange={e => setP({ ...p, unit: e.target.value })}>{UNITS.map(u => <option key={u}>{u}</option>)}</select></div></div>
        <div className="grid2"><div className="field"><label htmlFor="pa-prep">Zubereitet / gekauft</label><input id="pa-prep" type="date" className="input" max={t} value={p.preparedAt} onChange={e => setP({ ...p, preparedAt: e.target.value })} /></div>{p.type.startsWith('tk') && <div className="field"><label htmlFor="pa-frz">Eingefroren am</label><input id="pa-frz" type="date" className="input" max={t} value={p.frozenAt} onChange={e => setP({ ...p, frozenAt: e.target.value })} /></div>}</div>
        {err && p.name && <span className="error">{err}</span>}
        <button className="btn block" disabled={!!err} onClick={save}>Speichern</button>
      </Sheet>
    </>
  );
}
