import React, { useMemo, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Sheet, Chips, Seg, Toggle, Evidence, Sources, Empty, ConfirmButton, Check } from '../components/ui.jsx';
import { FoodArt } from '../components/art.jsx';
import { ReactionAdvice } from '../components/meal.jsx';
import { Ring } from './Today.jsx';
import { FOODS, FOOD_MAP, CATEGORIES } from '../data/foods.js';
import { ALLERGENS, ALLERGEN_MAP, ALLERGEN_RULES, REACTION_LEVELS, STOOL_COLORS, STOOL_CONSISTENCY, GUT_WARNINGS, GUT_NORMAL, CONSTIPATION } from '../data/knowledge.js';
import * as L from '../lib/logic.js';

export function Journal() {
  const { state, nav } = useApp();
  const stats = L.firstFoodsStats(state);
  const t = L.todayISO();
  const statuses = ALLERGENS.map(a => L.allergenStatus(state, a.id, t));
  const est = statuses.filter(s => s.status === 'etabliert').length;
  const due = statuses.filter(s => s.due).length;
  const lastGut = state.gut[0];
  return (
    <>
      <TopBar title="Journal" />
      <Screen>
        <div className="stack"><span className="eyebrow">Journal</span><h1 className="h1">Eure <em>Geschichte</em> am Tisch</h1></div>
        <div className="list">
          <button className="row" style={{ padding: '18px 0' }} onClick={() => nav.push('firstfoods')}>
            <Ring value={stats.count} max={100} />
            <span className="grow"><span className="h3" style={{ display: 'block' }}>100 First Foods</span><span className="sub" style={{ display: 'block' }}>{stats.groups.size} Gruppen · {stats.favs.length} Favoriten</span></span><Icon name="chev" />
          </button>
          <button className="row" style={{ padding: '18px 0' }} onClick={() => nav.push('allergens')}>
            <span style={{ width: 120, display: 'flex', flexWrap: 'wrap', gap: 4 }}>{ALLERGENS.map((a, i) => <span key={a.id} title={a.name} style={{ width: 20, height: 20, borderRadius: 99, background: statuses[i].status === 'etabliert' ? 'var(--accent)' : statuses[i].status === 'einfuehrung' ? 'var(--butter)' : statuses[i].status === 'pausiert' || statuses[i].status === 'bekannt' ? 'var(--alarm)' : 'var(--tint)' }} />)}</span>
            <span className="grow"><span className="h3" style={{ display: 'block' }}>Allergen-Tracker</span><span className="sub" style={{ display: 'block' }}>{est} von 9 eingeführt{due ? ` · ${due} Wiederholung${due > 1 ? 'en' : ''} fällig` : ''}</span></span><Icon name="chev" />
          </button>
          <button className="row" style={{ padding: '18px 0' }} onClick={() => nav.push('gut')}>
            <span style={{ width: 120, display: 'flex', gap: 6 }}>{STOOL_COLORS.slice(0, 5).map(c => <span key={c.id} className="swatch" style={{ background: c.hex, width: 18, height: 18 }} />)}</span>
            <span className="grow"><span className="h3" style={{ display: 'block' }}>Gut Health Journal</span><span className="sub" style={{ display: 'block' }}>{lastGut ? `Zuletzt: ${L.fmtDay(lastGut.date)}` : 'Verdauung & Stuhlgang dokumentieren'}</span></span><Icon name="chev" />
          </button>
        </div>
        <p className="small muted prose">Das Journal hält fest, was du beobachtest. Es stellt keine Diagnosen und leitet keine Ursachen ab.</p>
      </Screen>
    </>
  );
}

// ——— 100 First Foods ———
export function FirstFoods() {
  const { state, nav } = useApp();
  const [cat, setCat] = useState(null);
  const stats = L.firstFoodsStats(state);
  const list = FOODS.filter(f => !cat || f.cat === cat);
  const byCat = CATEGORIES.map(c => ({ c, total: FOODS.filter(f => f.cat === c.id).length, done: FOODS.filter(f => f.cat === c.id && L.tried(state, f.id)).length }));
  return (
    <>
      <TopBar title="100 First Foods" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Sammlung</span><h1 className="h1">100 First <em>Foods</em></h1><p className="muted prose">Jedes probierte Lebensmittel erblüht in der Sammlung. Kein Wettlauf, keine Frist – auch zehnmal dasselbe ist Fortschritt.</p></div>
        <div className="inline" style={{ gap: 20, flexWrap: 'nowrap' }}>
          <Ring value={stats.count} max={100} />
          <div className="stack-s small"><div><b className="num">{stats.count}</b> entdeckt</div><div><b className="num">{stats.groups.size}</b> von {CATEGORIES.length} Gruppen</div><div><b className="num">{stats.colors}</b> verschiedene Farben auf dem Teller</div></div>
        </div>
        <section className="section">
          <h2 className="h2">Lebensmittelgruppen</h2>
          <div className="atlas-bars">{byCat.map(({ c, total, done }) => (
            <button key={c.id} className="abar" onClick={() => setCat(cat === c.id ? null : c.id)} aria-pressed={cat === c.id} style={{ gridTemplateColumns: '110px 1fr 40px' }}>
              <span className="lbl" style={{ color: cat === c.id ? 'var(--accent)' : undefined }}>{c.name}</span>
              <span className="dots" style={{ gap: 2 }}>{Array.from({ length: total }, (_, i) => <i key={i} className={i < done ? 'on' : ''} />)}</span>
              <span className="n num">{done}/{total}</span>
            </button>
          ))}</div>
        </section>
        {stats.favs.length > 0 && <section className="section"><h2 className="h2">Favoriten</h2><div className="chips">{stats.favs.map(f => <button key={f.id} className="chip" onClick={() => nav.push('food', { id: f.id })}><Icon name="heart" size={14} />{f.name}</button>)}</div></section>}
        {stats.recent.length > 0 && <section className="section"><h2 className="h2">Zuletzt probiert</h2><div className="hscroll">{stats.recent.map(f => <button key={f.id} className="food-tile" style={{ width: 84 }} onClick={() => nav.push('food', { id: f.id })}><FoodArt food={f} size="100%" /><span className="nm">{f.name}</span><span className="small muted" style={{ fontSize: '.7rem' }}>{L.fmtDay(state.foods[f.id].firstTried)}</span></button>)}</div></section>}
        <section className="section">
          <div className="section-head"><h2 className="h2">{cat ? CATEGORIES.find(c => c.id === cat).name : 'Die Sammlung'}</h2>{cat && <button className="link" onClick={() => setCat(null)}>Alle</button>}</div>
          <div className="collection">
            {list.map(f => { const st = state.foods[f.id]?.status; const on = L.tried(state, f.id); return (
              <button key={f.id} className={(on ? '' : 'locked ') + (st === 'favorite' ? 'fav' : '')} onClick={() => nav.push('food', { id: f.id })} aria-label={`${f.name}${on ? ' – entdeckt' : ' – noch nicht probiert'}`}>
                <FoodArt food={f} size="100%" rounded={12} locked={!on} />
              </button>
            ); })}
          </div>
          <p className="hint">Tippe ein Lebensmittel an, um den Status zu setzen. Ausgegraut = noch nicht probiert.</p>
        </section>
      </Screen>
    </>
  );
}

// ——— Allergen-Tracker ———
const STATUS_TAG = { neu: '', einfuehrung: 'warn', etabliert: 'ok', pausiert: 'alarm', bekannt: 'alarm' };
export function Allergens() {
  const { state, nav } = useApp();
  const t = L.todayISO();
  const intro = L.nextAllergen(state, t);
  return (
    <>
      <TopBar title="Allergen-Tracker" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Smart Allergen Tracker</span><h1 className="h1">Die Top 9 <em>Schritt für Schritt</em></h1></div>
        {intro && <div className="panel tinted small"><b>Als Nächstes:</b> {ALLERGEN_MAP[intro].name}. Immer nur ein neues Allergen gleichzeitig, vormittags, in kleiner Menge.</div>}
        <div className="list">
          {ALLERGENS.map(a => { const s = L.allergenStatus(state, a.id, t); return (
            <button key={a.id} className="row" onClick={() => nav.push('allergen', { id: a.id })}>
              <span className="grow"><span className="title">{a.name}</span><span className="sub" style={{ display: 'block' }}>{s.first ? `Erstmals ${L.fmtDate(s.first)} · ${s.count} Gaben` : 'Noch keine Gabe dokumentiert'}{s.next ? ` · nächste ${L.diffDays(s.next, t) <= 0 ? 'fällig' : 'ab ' + L.fmtDay(s.next)}` : ''}</span></span>
              <span className={'tag ' + STATUS_TAG[s.status]}>{L.ALLERGEN_STATUS_LABEL[s.status]}</span>
            </button>
          ); })}
        </div>
        <section className="section">
          <h2 className="h2">Sechs Grundregeln</h2>
          <div className="list">{ALLERGEN_RULES.map(r => <div key={r.t} className="row" style={{ alignItems: 'flex-start' }}><Icon name="check" size={18} /><div className="grow"><div className="title">{r.t}</div><div className="sub">{r.d}</div></div></div>)}</div>
          <p className="small muted prose">Die frühe Einführung allergener Lebensmittel im ersten Lebensjahr wird von EAACI und der S3-Leitlinie Allergieprävention empfohlen. Bei schwerer Neurodermitis oder bekannter Allergie vorher die Kinderarztpraxis einbeziehen.</p>
          <div className="inline"><Evidence ev="hb" /><Evidence ev="leit" /></div>
          <Sources pages={[53, 54, 55, 56]} src={['EAACI', 'S3', 'LEAP']} />
        </section>
      </Screen>
    </>
  );
}

export function AllergenDetail({ id }) {
  const { state, dispatch, toast, nav } = useApp();
  const a = ALLERGEN_MAP[id] || ALLERGENS[0];
  const t = L.todayISO();
  const s = L.allergenStatus(state, a.id, t);
  const cur = state.allergens[a.id] || {};
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ date: t, form: a.forms[0], reaction: 'none', note: '' });
  const skip = (state.settings.skipAllergens || []).includes(a.id);
  const reactions = s.exposures.filter(e => e.reaction === 'mild' || e.reaction === 'severe');
  const err = f.date > t ? 'Das Datum liegt in der Zukunft.' : null;
  return (
    <>
      <TopBar title={a.name} back />
      <Screen>
        <div className="stack"><span className="eyebrow">Allergen</span><h1 className="h1">{a.name}</h1><span className={'tag ' + STATUS_TAG[s.status]} style={{ alignSelf: 'flex-start' }}>{L.ALLERGEN_STATUS_LABEL[s.status]}</span></div>
        {(s.status === 'pausiert' || s.status === 'bekannt') && <div className="callout alarm small">{s.status === 'bekannt' ? 'Als bekannte Allergie im Profil hinterlegt – wird nicht eingeplant. Folge dem ärztlichen Plan.' : 'Nach einer dokumentierten Reaktion pausiert. Bitte mit der Kinderarztpraxis besprechen, bevor du es erneut anbietest.'}</div>}
        <dl className="kv">
          <dt>Erste Gabe</dt><dd>{s.first ? L.fmtDate(s.first, true) : '–'}</dd>
          <dt>Verträglichkeit</dt><dd>{s.count === 0 ? 'Noch nicht beobachtet' : reactions.length ? `${reactions.length} mögliche Reaktion(en) dokumentiert` : `${s.count} Gaben ohne Auffälligkeit`}</dd>
          <dt>Letzte Gabe</dt><dd>{s.last ? L.fmtDay(s.last) : '–'}</dd>
          <dt>Nächste möglich</dt><dd>{s.next ? (L.diffDays(s.next, t) <= 0 ? 'Jetzt fällig' : L.fmtDay(s.next)) : s.status === 'neu' ? 'Wenn es an der Reihe ist' : '–'}</dd>
        </dl>
        {s.status !== 'bekannt' && <button className="btn block" onClick={() => setOpen(true)}><Icon name="plus" size={18} />Gabe dokumentieren</button>}

        <section className="section">
          <h2 className="h2">Sichere Darreichung</h2>
          <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{a.forms.map(x => <li key={x}>{x}</li>)}</ul>
          <h3 className="h3">Einführung</h3><p className="prose">{a.intro}</p>
          <p className="prose small muted">{a.keep}</p>
        </section>
        <section className="section">
          <div className="inline"><h2 className="h2">Empfehlungen</h2><Evidence ev="leit" /></div>
          <p className="prose">{a.science}</p>
          <div className={'callout ' + (a.ev === 'kont' ? 'warn' : '')}><div className="inline"><b>Handbuch</b><Evidence ev={a.ev === 'kont' ? 'kont' : 'hb'} /></div><p className="small">{a.hb}</p></div>
        </section>

        <section className="section">
          <h2 className="h2">Verlauf</h2>
          {s.exposures.length === 0 ? <p className="small muted">Noch keine Gaben dokumentiert.</p> : (
            <div className="timeline">{[...s.exposures].reverse().map(e => (
              <div key={e.id || e.date} className="tl">
                <span className="d num">{L.fmtDate(e.date)}</span>
                <div className="between" style={{ alignItems: 'flex-start' }}>
                  <div><div>{e.form || 'Gabe'}</div><div className={'small ' + (e.reaction === 'mild' || e.reaction === 'severe' ? '' : 'muted')} style={{ color: e.reaction === 'severe' || e.reaction === 'mild' ? 'var(--alarm)' : undefined }}>{REACTION_LEVELS.find(r => r.id === e.reaction)?.name}</div>{e.note && <div className="small muted">{e.note}</div>}</div>
                  {e.id && <ConfirmButton label="Löschen" confirmLabel="Löschen?" className="btn ghost small" onConfirm={() => { dispatch({ type: 'deleteExposure', allergen: a.id, id: e.id }); toast('Eintrag gelöscht'); }} />}
                </div>
              </div>
            ))}</div>
          )}
        </section>

        <section className="section">
          <h2 className="h2">Einstellungen</h2>
          <div className="row"><span className="grow"><span className="title">Erinnerung an Wiederholung</span><span className="sub" style={{ display: 'block' }}>Erscheint auf „Today“ und im Journal, wenn eine Gabe fällig ist.</span></span><Toggle checked={cur.reminder !== false} onChange={v => dispatch({ type: 'allergenFlag', allergen: a.id, patch: { reminder: v } })} label="Erinnerung" /></div>
          {s.status === 'pausiert' && cur.paused !== false && reactions.length > 0 && <div className="row"><span className="grow"><span className="title">Nach ärztlicher Rücksprache freigeben</span><span className="sub" style={{ display: 'block' }}>Nur, wenn die Kinderarztpraxis ein erneutes Anbieten empfohlen hat.</span></span><ConfirmButton label="Freigeben" confirmLabel="Freigeben?" onConfirm={() => { (state.allergens[a.id].exposures || []).filter(e => e.reaction === 'mild' || e.reaction === 'severe').forEach(e => dispatch({ type: 'deleteExposure', allergen: a.id, id: e.id })); dispatch({ type: 'exposure', allergen: a.id, date: t, form: 'Freigabe nach ärztlicher Rücksprache', reaction: 'unsure', note: 'Frühere Reaktion ärztlich besprochen' }); toast('Freigegeben – wieder in Einführung'); }} /></div>}
          <div className="row"><span className="grow"><span className="title">Vorerst nicht einplanen</span><span className="sub" style={{ display: 'block' }}>Der Planer überspringt dieses Allergen bei der Einführung.</span></span><Toggle checked={skip} onChange={v => dispatch({ type: 'settings', patch: { skipAllergens: v ? [...(state.settings.skipAllergens || []), a.id] : (state.settings.skipAllergens || []).filter(x => x !== a.id) } })} label="Nicht einplanen" /></div>
        </section>
        <div className="stack-s"><div className="label">Lebensmittel mit {a.name}</div><div className="chips">{a.foods.map(fid => <button key={fid} className="chip" onClick={() => nav.go('explore', 'food', { id: fid })}>{FOOD_MAP[fid].name}</button>)}</div></div>
        <Sources pages={a.pages} src={a.src} />
      </Screen>
      <Sheet open={open} onClose={() => setOpen(false)} title={`${a.name}: Gabe dokumentieren`}>
        <div className="field"><label htmlFor="ex-date">Datum</label><input id="ex-date" type="date" className="input" value={f.date} max={t} onChange={e => setF({ ...f, date: e.target.value })} />{err && <span className="error">{err}</span>}</div>
        <div className="field"><label htmlFor="ex-form">Darreichung</label><select id="ex-form" className="input" value={f.form} onChange={e => setF({ ...f, form: e.target.value })}>{a.forms.map(x => <option key={x}>{x}</option>)}<option>Andere Darreichung</option></select></div>
        <div className="field"><label htmlFor="ex-rx">Beobachtung</label><select id="ex-rx" className="input" value={f.reaction} onChange={e => setF({ ...f, reaction: e.target.value })}>{REACTION_LEVELS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></div>
        <ReactionAdvice level={f.reaction} />
        <div className="field"><label htmlFor="ex-note">Notiz</label><input id="ex-note" className="input" value={f.note} onChange={e => setF({ ...f, note: e.target.value.slice(0, 300) })} placeholder="z. B. ½ TL im Kürbisbrei" /></div>
        <button className="btn block" disabled={!!err || !f.date} onClick={() => {
          dispatch({ type: 'exposure', allergen: a.id, ...f });
          a.foods.filter(fid => !state.foods[fid]?.status || state.foods[fid].status === 'new').slice(0, 1).forEach(fid => dispatch({ type: 'foodStatus', foodId: fid, status: f.reaction === 'mild' || f.reaction === 'severe' ? 'reaction' : 'offered', date: f.date }));
          setOpen(false); toast('Gabe dokumentiert');
        }}>Speichern</button>
      </Sheet>
    </>
  );
}

// ——— Gut Health Journal ———
const LEVEL_TAG = { ok: 'ok', watch: 'warn', alarm: 'alarm' };
export function GutJournal() {
  const { state, dispatch, toast, nav } = useApp();
  const t = L.todayISO();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('log');
  const blank = { date: t, time: new Date().toTimeString().slice(0, 5), kind: 'stool', consistency: 'weich', color: 'senf', bloating: false, constipation: false, mucus: false, blood: false, pain: false, note: '' };
  const [e, setE] = useState(blank);
  const set = p => setE(x => ({ ...x, ...p }));
  const color = STOOL_COLORS.find(c => c.id === e.color);
  const alarm = e.kind === 'stool' && (color?.level === 'alarm' || e.blood || e.mucus);
  const last14 = Array.from({ length: 14 }, (_, i) => L.addDays(t, i - 13));
  const counts = last14.map(d => state.gut.filter(g => g.date === d && g.kind === 'stool').length);
  const max = Math.max(2, ...counts);
  const newFoodDays = new Set(Object.values(state.foods).map(f => f.firstTried).filter(Boolean));
  const err = e.date > t ? 'Das Datum liegt in der Zukunft.' : null;
  return (
    <>
      <TopBar title="Gut Health" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Gut Health Journal</span><h1 className="h1">Was die Windel <em>erzählt</em></h1></div>
        <Seg value={tab} onChange={setTab} options={[{ id: 'log', name: 'Tagebuch' }, { id: 'guide', name: 'Stuhl-Guide' }, { id: 'help', name: 'Verstopfung' }]} label="Bereich" />

        {tab === 'log' && (
          <>
            <button className="btn block" onClick={() => { setE(blank); setOpen(true); }}><Icon name="plus" size={18} />Eintrag hinzufügen</button>
            <section className="section">
              <div className="section-head"><h2 className="h2">Stuhlfrequenz</h2><span className="small muted">14 Tage</span></div>
              <svg viewBox="0 0 280 92" role="img" aria-label={`Stuhlgänge pro Tag in den letzten 14 Tagen: ${counts.join(', ')}`} style={{ width: '100%', height: 'auto' }}>
                {[0, Math.ceil(max / 2), max].map(v => <g key={v}><path d={`M18 ${72 - (v / max) * 60} H 280`} stroke="var(--line)" strokeWidth="1" /><text x="12" y={75 - (v / max) * 60} fontSize="8" fill="var(--muted)" textAnchor="end" fontFamily="var(--font-ui)">{v}</text></g>)}
                {counts.map((c, i) => { const x = 22 + i * 18.5; const h = (c / max) * 60; return <g key={i}><rect x={x} y={72 - h} width="12" height={Math.max(h, 0)} rx="3" fill={i === 13 ? 'var(--fg)' : 'var(--accent)'} />{newFoodDays.has(last14[i]) && <circle cx={x + 6} cy="82" r="2.4" fill="var(--warm)" />}</g>; })}
                <text x="22" y="91" fontSize="7.5" fill="var(--muted)" fontFamily="var(--font-ui)">{L.fmtDate(last14[0])}</text><text x="276" y="91" fontSize="7.5" fill="var(--muted)" textAnchor="end" fontFamily="var(--font-ui)">Heute</text>
              </svg>
              <p className="hint"><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 9, background: 'var(--warm)' }} /> Tag mit einem neu eingeführten Lebensmittel.</p>
            </section>
            <section className="section">
              <h2 className="h2">Einträge</h2>
              {state.gut.length === 0 ? <Empty icon="drop" title="Noch keine Einträge" text="Notiere Stuhlgang, Blähungen oder Beobachtungen. FIRST BITES zeigt dir, welche Lebensmittel in den 72 Stunden davor neu waren." /> : (
                <div className="timeline">
                  {state.gut.map(g => { const c = STOOL_COLORS.find(x => x.id === g.color); const cons = STOOL_CONSISTENCY.find(x => x.id === g.consistency); const near = L.newFoodsBefore(state, g.date); const warn = g.kind === 'stool' && (c?.level === 'alarm' || g.blood || g.mucus); return (
                    <div key={g.id} className="tl">
                      <span className="d num">{L.fmtDate(g.date)}<br />{g.time}</span>
                      <div className="stack-s">
                        <div className="between" style={{ alignItems: 'flex-start' }}>
                          <div className="inline">{g.kind === 'stool' && c && <span className="swatch" style={{ background: c.hex, width: 20, height: 20 }} />}<b>{g.kind === 'stool' ? `${cons?.name || ''}${c ? ' · ' + c.name : ''}` : 'Beobachtung'}</b></div>
                          <ConfirmButton label="Löschen" confirmLabel="Löschen?" className="btn ghost small" onConfirm={() => { dispatch({ type: 'gutRemove', id: g.id }); toast('Eintrag gelöscht'); }} />
                        </div>
                        <div className="inline">{g.bloating && <span className="tag">Blähungen</span>}{g.constipation && <span className="tag warn">Verstopfung</span>}{g.pain && <span className="tag warn">Schmerzen</span>}{g.mucus && <span className="tag alarm">Schleim</span>}{g.blood && <span className="tag alarm">Blut</span>}</div>
                        {g.note && <p className="small">{g.note}</p>}
                        {warn && <p className="small" style={{ color: 'var(--alarm)' }}>Warnzeichen – bitte zeitnah ärztlich abklären lassen.</p>}
                        {(near.foods.length > 0 || near.allergens.length > 0) && <p className="small muted">Neu in den 72 Std. davor: {[...near.foods.map(id => FOOD_MAP[id].name), ...near.allergens.map(id => ALLERGEN_MAP[id].name + ' (Allergen)')].join(', ')}</p>}
                      </div>
                    </div>
                  ); })}
                </div>
              )}
              <p className="hint">Zeitliche Nähe ist kein Beweis für eine Ursache. Verdauung verändert sich mit der Beikost ohnehin – sprich bei Auffälligkeiten mit der Kinderarztpraxis.</p>
            </section>
          </>
        )}

        {tab === 'guide' && (
          <>
            <section className="section">
              <h2 className="h2">Farben deuten</h2>
              <div className="list">{STOOL_COLORS.map(c => <div key={c.id} className="row" style={{ alignItems: 'flex-start' }}><span className="swatch" style={{ background: c.hex }} /><div className="grow"><div className="between"><span className="title">{c.name}</span><span className={'tag ' + LEVEL_TAG[c.level]}>{c.level === 'ok' ? 'Normal' : 'Abklären'}</span></div><div className="sub">{c.text}</div></div></div>)}</div>
            </section>
            <section className="section">
              <h2 className="h2">Konsistenz</h2>
              <svg viewBox="0 0 300 60" role="img" aria-label="Konsistenzskala von wässrig über breiig, cremig und fest bis hart" style={{ width: '100%', height: 'auto' }}>
                <path d="M10 34 C 20 30 40 38 50 34" stroke="#C9A04A" strokeWidth="3" fill="none" strokeLinecap="round" />
                <ellipse cx="90" cy="34" rx="18" ry="7" fill="#B8904A" />
                <path d="M136 38 C 140 26 168 26 172 38 Z" fill="#9C6E3A" />
                <rect x="198" y="28" width="34" height="12" rx="6" fill="#7A5230" />
                {[0, 1, 2, 3].map(i => <circle key={i} cx={252 + i * 11} cy={34} r={4.5} fill="#5A3A22" />)}
                {STOOL_CONSISTENCY.map((s, i) => <text key={s.id} x={[30, 90, 154, 215, 268][i]} y="56" fontSize="8" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-ui)">{s.name.split(' ')[0]}</text>)}
              </svg>
              <div className="list">{STOOL_CONSISTENCY.map(s => <div key={s.id} className="row" style={{ alignItems: 'flex-start' }}><div className="grow"><div className="between"><span className="title">{s.name}</span><span className={'tag ' + LEVEL_TAG[s.level]}>{s.level === 'ok' ? 'Normal' : 'Beobachten'}</span></div><div className="sub">{s.text}</div></div></div>)}</div>
            </section>
            <section className="section"><h2 className="h2">Normal mit Beikost</h2><ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{GUT_NORMAL.map(x => <li key={x}>{x}</li>)}</ul></section>
            <section className="section"><h2 className="h2" style={{ color: 'var(--alarm)' }}>Warnzeichen</h2><ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{GUT_WARNINGS.map(x => <li key={x}>{x}</li>)}</ul><p className="small">Bei Warnzeichen die Kinderarztpraxis kontaktieren – bei Atemnot, Teilnahmslosigkeit oder Austrocknung den Notruf 112.</p></section>
            <Sources pages={[66, 67, 68]} src={['NGIL']} />
          </>
        )}

        {tab === 'help' && (
          <>
            <section className="section"><h2 className="h2">Verstopfung erkennen</h2><p className="prose">Entscheidend ist die Konsistenz: harter, trockener oder kugeliger Stuhl mit Unwohlsein. Drücken und ein rotes Gesicht sind normal, solange der Stuhl danach weich ist. Weitere Anzeichen: weniger als drei Stuhlgänge pro Woche, harter Bauch, Appetitlosigkeit.</p></section>
            <section className="section"><h2 className="h2">Was helfen kann</h2><ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{CONSTIPATION.helps.map(x => <li key={x}>{x}</li>)}</ul></section>
            <section className="section"><h2 className="h2">Vorübergehend reduzieren</h2><ul style={{ margin: 0, paddingLeft: 18 }} className="stack-s">{CONSTIPATION.reduce.map(x => <li key={x}>{x}</li>)}</ul></section>
            <p className="callout small">{CONSTIPATION.note}</p>
            <button className="btn ghost" onClick={() => nav.go('explore', 'recipe', { id: 'sos_verstopfung' })}>Rezept: Pflaumen-Birnen-Mus</button>
            <div className="inline"><Evidence ev="hb" /></div>
            <Sources pages={CONSTIPATION.pages} src={['BFR']} />
          </>
        )}
      </Screen>
      <Sheet open={open} onClose={() => setOpen(false)} title="Neuer Eintrag">
        <Seg value={e.kind} onChange={v => set({ kind: v })} options={[{ id: 'stool', name: 'Stuhlgang' }, { id: 'obs', name: 'Beobachtung' }]} label="Art" />
        <div className="grid2">
          <div className="field"><label htmlFor="g-date">Datum</label><input id="g-date" type="date" className="input" value={e.date} max={t} onChange={x => set({ date: x.target.value })} /></div>
          <div className="field"><label htmlFor="g-time">Uhrzeit</label><input id="g-time" type="time" className="input" value={e.time} onChange={x => set({ time: x.target.value })} /></div>
        </div>
        {err && <span className="error">{err}</span>}
        {e.kind === 'stool' && (
          <>
            <div className="stack-s"><div className="label">Konsistenz</div><Chips value={e.consistency} onChange={v => set({ consistency: v || 'weich' })} options={STOOL_CONSISTENCY} label="Konsistenz" /></div>
            <div className="stack-s"><div className="label">Farbe</div><div className="swatches">{STOOL_COLORS.map(c => <button key={c.id} className="swatch-btn" aria-pressed={e.color === c.id} onClick={() => set({ color: c.id })}><span className="swatch" style={{ background: c.hex }} />{c.name}</button>)}</div></div>
          </>
        )}
        <div className="stack-s">
          <Check id="g-bl" checked={e.bloating} onChange={v => set({ bloating: v })}>Blähungen</Check>
          <Check id="g-co" checked={e.constipation} onChange={v => set({ constipation: v })}>Verstopfung / starkes Pressen</Check>
          <Check id="g-pa" checked={e.pain} onChange={v => set({ pain: v })}>Wirkt schmerzhaft</Check>
          {e.kind === 'stool' && <Check id="g-mu" checked={e.mucus} onChange={v => set({ mucus: v })}>Viel Schleim</Check>}
          {e.kind === 'stool' && <Check id="g-bo" checked={e.blood} onChange={v => set({ blood: v })}>Blut sichtbar</Check>}
        </div>
        {alarm && <div className="callout alarm small" role="alert"><b>Warnzeichen.</b> {color?.level === 'alarm' ? color.text + ' ' : ''}{e.blood || e.mucus ? 'Blut oder viel Schleim im Stuhl bitte zeitnah in der Kinderarztpraxis abklären lassen.' : ''}</div>}
        <div className="field"><label htmlFor="g-note">Notiz</label><textarea id="g-note" className="input" value={e.note} onChange={x => set({ note: x.target.value.slice(0, 500) })} placeholder="z. B. nach Karotte, wirkte zufrieden" /></div>
        <button className="btn block" disabled={!!err} onClick={() => { dispatch({ type: 'gutAdd', entry: e }); setOpen(false); toast('Eintrag gespeichert'); }}>Speichern</button>
      </Sheet>
    </>
  );
}
