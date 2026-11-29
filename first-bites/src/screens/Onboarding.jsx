import React, { useMemo, useState } from 'react';
import { useApp, Icon, Seg, Chips, Check, Toggle } from '../components/ui.jsx';
import { FoodArt } from '../components/art.jsx';
import { READINESS, ALLERGENS, METHODS, GRASP } from '../data/knowledge.js';
import { FOODS, FOOD_MAP } from '../data/foods.js';
import { readiness, todayISO, diffDays, addDays, ageAt, ageLabel, planRange, weekDays, fmtDate } from '../lib/logic.js';
import { demoState, localAvailable } from '../lib/store.js';

const QUICK = ['avocado', 'banane', 'karotte', 'kuerbis', 'suesskartoffel', 'kartoffel', 'pastinake', 'brokkoli', 'zucchini', 'birne', 'apfel', 'haehnchenkeule', 'rind', 'ei', 'hafer', 'hirse', 'joghurt', 'butter', 'lachs', 'kabeljau', 'erdnuss', 'tahini', 'linsen', 'erbsen'];

export function Onboarding() {
  const { dispatch, caps, toast } = useApp();
  const [step, setStep] = useState(0);
  const [c, setC] = useState({ name: '', birthDate: '', prematureWeeks: 0, readiness: {}, startMode: 'not', startDate: '', grasp: 'auto', milk: '', method: 'mix', allergies: [], intolerances: '', diet: 'omni', known: [], cloud: false });
  const set = patch => setC(x => ({ ...x, ...patch }));
  const today = todayISO();
  const ready = readiness(c, today);
  const age = c.birthDate ? ageAt(c.birthDate, today, c.prematureWeeks) : null;
  const storageOk = useMemo(() => localAvailable(), []);

  const errors = {};
  if (c.birthDate) {
    if (diffDays(c.birthDate, today) > 0) errors.birthDate = 'Das Geburtsdatum liegt in der Zukunft.';
    else if (diffDays(today, c.birthDate) > 365 * 4) errors.birthDate = 'FIRST BITES ist für die ersten Lebensjahre gedacht – bitte Datum prüfen.';
  }
  if (c.startMode === 'since') {
    if (!c.startDate) errors.startDate = 'Bitte ein Startdatum wählen.';
    else if (diffDays(c.startDate, today) > 0) errors.startDate = 'Das Datum liegt in der Zukunft – wähle „Geplant“.';
    else if (c.birthDate && diffDays(c.startDate, c.birthDate) < 0) errors.startDate = 'Der Beikoststart liegt vor dem Geburtsdatum.';
  }
  if (c.startMode === 'planned') {
    if (!c.startDate) errors.startDate = 'Bitte ein Datum wählen.';
    else if (diffDays(c.startDate, today) < 0) errors.startDate = 'Das Datum liegt in der Vergangenheit – wähle „Bereits gestartet“.';
  }
  const steps = ['welcome', 'kind', 'reife', 'start', 'methode', 'allergien', 'bekannt', 'daten'];
  const cur = steps[step];
  const canNext = {
    kind: !errors.birthDate,
    start: !errors.startDate && !(c.startMode === 'planned' && !ready.allCore),
    default: true
  };
  const ok = canNext[cur] ?? canNext.default;

  function finish() {
    const child = {
      name: c.name.trim(), birthDate: c.birthDate, prematureWeeks: Number(c.prematureWeeks) || 0, readiness: c.readiness,
      startDate: c.startMode === 'not' ? '' : c.startDate, grasp: c.grasp, milk: c.milk, method: c.method,
      allergies: c.allergies, intolerances: c.intolerances.trim(), diet: c.diet, excludeFoods: [], mealsOverride: null
    };
    dispatch({ type: 'child', patch: child });
    if (c.known.length) dispatch({ type: 'bulkFoods', ids: c.known, status: 'tolerated', date: child.startDate && diffDays(child.startDate, today) <= 0 ? child.startDate : today });
    dispatch({ type: 'settings', patch: { cloud: !!c.cloud } });
    // Bereits eingeführte Allergene als vertragen dokumentieren (je 3 Gaben, damit sie als eingeführt gelten)
    c.known.forEach(id => { const a = FOOD_MAP[id]?.a; if (a && !c.allergies.includes(a)) [0, 1, 2].forEach(() => dispatch({ type: 'exposure', allergen: a, date: addDays(today, -1), form: 'Vor Nutzung der App eingeführt', reaction: 'none' })); });
    dispatch({ type: 'onboarded' });
    toast(child.name ? `Willkommen, ${child.name}!` : 'Profil angelegt');
  }
  function useDemo() { const s = demoState(); s.plan = planRange(s, weekDays(today)); dispatch({ type: 'replace', state: s }); toast('Beispielprofil geladen – Daten sind Beispiele'); }

  return (
    <div className="ob">
      {step > 0 && (
        <div className="stack" style={{ gap: 14 }}>
          <div className="between">
            <button className="iconbtn" onClick={() => setStep(step - 1)} aria-label="Zurück"><Icon name="back" /></button>
            <span className="eyebrow">Schritt {step} von {steps.length - 1}</span>
            <button className="textbtn" onClick={() => setStep(steps.length - 1)}>Überspringen</button>
          </div>
          <div className="step-dots" aria-hidden="true">{steps.slice(1).map((s, i) => <i key={s} className={i < step ? 'on' : ''} />)}</div>
        </div>
      )}

      {cur === 'welcome' && (
        <>
          <div style={{ paddingTop: 24 }} className="stack">
            <span className="eyebrow">FIRST BITES</span>
            <h1 className="display">Discover.<br /><em>Nourish.</em><br />Grow.</h1>
            <p className="lead prose">Dein ruhiger Begleiter vom ersten Bissen bis zum Familientisch – mit Plan, Wissen und einem Blick auf das, was wirklich zählt.</p>
          </div>
          <div className="grid3" aria-hidden="true">
            {['avocado', 'kuerbis', 'ei', 'lachs', 'birne', 'brokkoli'].map(id => <FoodArt key={id} food={FOOD_MAP[id]} size="100%" />)}
          </div>
          <div className="stack small muted">
            <div className="inline"><Icon name="shield" size={16} />Fachlich geprüft an aktuellen Leitlinien</div>
            <div className="inline"><Icon name="box" size={16} />Deine Daten bleiben auf deinem Gerät</div>
          </div>
          {!storageOk && <p className="callout warn small">Dein Browser blockiert gerade die lokale Speicherung (z. B. privates Fenster). Die App funktioniert, Eingaben gehen aber beim Schließen verloren – exportiere dann ein Backup.</p>}
          <div className="ob-foot" style={{ flexDirection: 'column' }}>
            <button className="btn block" onClick={() => setStep(1)}>Profil anlegen</button>
            <button className="btn ghost block" onClick={useDemo}>Mit Beispielprofil ansehen</button>
          </div>
        </>
      )}

      {cur === 'kind' && (
        <>
          <div className="stack"><h1 className="h1">Wer isst mit?</h1><p className="muted">Alle Angaben sind freiwillig. Mit dem Geburtsdatum kann FIRST BITES Alter und Entwicklungsphase berücksichtigen.</p></div>
          <div className="field"><label htmlFor="ob-name">Name oder Spitzname</label><input id="ob-name" className="input" value={c.name} onChange={e => set({ name: e.target.value.slice(0, 40) })} placeholder="optional" autoComplete="off" /></div>
          <div className="field"><label htmlFor="ob-birth">Geburtsdatum</label><input id="ob-birth" className="input" type="date" max={today} value={c.birthDate} onChange={e => set({ birthDate: e.target.value })} />{errors.birthDate ? <span className="error">{errors.birthDate}</span> : age && <span className="hint">Heute: {ageLabel(age)}</span>}</div>
          <div className="field"><label htmlFor="ob-prem">Zu früh geboren? (Wochen vor dem Termin)</label>
            <select id="ob-prem" className="input" value={c.prematureWeeks} onChange={e => set({ prematureWeeks: Number(e.target.value) })}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => <option key={n} value={n}>{n === 0 ? 'Nein / termingerecht' : `${n} Wochen`}</option>)}</select>
            {c.prematureWeeks >= 3 && <span className="hint">FIRST BITES rechnet mit dem korrigierten Alter. Besprich den Beikoststart bitte mit der Kinderarztpraxis.</span>}
          </div>
        </>
      )}

      {cur === 'reife' && (
        <>
          <div className="stack"><h1 className="h1">Zeigt dein Baby die <em>Reifezeichen?</em></h1><p className="muted">Das Alter allein sagt nicht, ob dein Baby bereit ist. Alle drei Hauptzeichen sollten gleichzeitig erfüllt sein.</p></div>
          <div className="list">
            <div className="eyebrow" style={{ paddingBottom: 6 }}>Hauptzeichen</div>
            {READINESS.filter(r => r.core).map(r => <Check key={r.id} id={'r-' + r.id} checked={!!c.readiness[r.id]} onChange={v => set({ readiness: { ...c.readiness, [r.id]: v } })}><div className="title" style={{ fontWeight: 600 }}>{r.title}</div><div className="small muted">{r.text}</div></Check>)}
            <div className="eyebrow" style={{ padding: '16px 0 6px' }}>Zusätzliche Signale</div>
            {READINESS.filter(r => !r.core).map(r => <Check key={r.id} id={'r-' + r.id} checked={!!c.readiness[r.id]} onChange={v => set({ readiness: { ...c.readiness, [r.id]: v } })}><div style={{ fontWeight: 600 }}>{r.title}</div></Check>)}
          </div>
          <ReadyVerdict r={ready} />
        </>
      )}

      {cur === 'start' && (
        <>
          <div className="stack"><h1 className="h1">Beikoststart</h1><p className="muted">Habt ihr schon begonnen?</p></div>
          <Seg value={c.startMode} onChange={v => set({ startMode: v })} options={[{ id: 'not', name: 'Noch nicht' }, { id: 'planned', name: 'Geplant' }, { id: 'since', name: 'Gestartet' }]} label="Beikoststart" />
          {c.startMode === 'planned' && !ready.allCore && <p className="callout warn small">Ein Startdatum lässt sich planen, sobald alle drei Hauptreifezeichen erfüllt sind. Du kannst die Reifezeichen später jederzeit im Profil aktualisieren.</p>}
          {c.startMode !== 'not' && (c.startMode === 'since' || ready.allCore) && (
            <div className="field"><label htmlFor="ob-start">{c.startMode === 'since' ? 'Gestartet am' : 'Geplanter Start'}</label><input id="ob-start" className="input" type="date" value={c.startDate} min={c.startMode === 'planned' ? today : c.birthDate || undefined} max={c.startMode === 'since' ? today : undefined} onChange={e => set({ startDate: e.target.value })} />{errors.startDate && <span className="error">{errors.startDate}</span>}</div>
          )}
          {c.startMode === 'since' && !ready.allCore && <p className="callout small">Ihr habt schon begonnen – prima. FIRST BITES erinnert dich trotzdem an die Reifezeichen, damit Sitzposition und Konsistenzen sicher bleiben.</p>}
          <div className="stack">
            <div className="label">Wie greift dein Baby?</div>
            <Chips value={c.grasp} onChange={v => set({ grasp: v || 'auto' })} options={[{ id: 'auto', name: 'Nach Alter schätzen' }, ...GRASP.map(g => ({ id: g.id, name: g.name }))]} label="Greifentwicklung" />
            <p className="hint">{c.grasp === 'auto' ? 'FIRST BITES schätzt den Griff aus dem Alter – du kannst ihn jederzeit anpassen.' : GRASP.find(g => g.id === c.grasp)?.text}</p>
          </div>
        </>
      )}

      {cur === 'methode' && (
        <>
          <div className="stack"><h1 className="h1">Milch & Methode</h1></div>
          <div className="stack"><div className="label">Hauptmilch</div><Chips value={c.milk} onChange={v => set({ milk: v || '' })} options={[{ id: 'stillen', name: 'Stillen' }, { id: 'pre', name: 'Pre-Nahrung' }, { id: 'beides', name: 'Beides' }]} label="Milch" /></div>
          <div className="stack">
            <div className="label">Bevorzugte Methode</div>
            {Object.entries(METHODS).map(([id, m]) => (
              <button key={id} className="row" onClick={() => set({ method: id })} aria-pressed={c.method === id} style={{ alignItems: 'flex-start' }}>
                <span className="box" style={{ borderRadius: 999, background: c.method === id ? 'var(--primary)' : 'transparent', borderColor: c.method === id ? 'var(--primary)' : undefined, color: 'var(--on-primary)' }}>{c.method === id && <Icon name="check" size={14} stroke={2.4} />}</span>
                <span className="grow"><span className="title">{m.name} · <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: 'italic' }}>{m.long}</span></span><span className="sub" style={{ display: 'block' }}>{m.text}</span></span>
              </button>
            ))}
          </div>
        </>
      )}

      {cur === 'allergien' && (
        <>
          <div className="stack"><h1 className="h1">Allergien & Vorlieben</h1><p className="muted">Bekannte, ärztlich festgestellte Allergien werden im Plan ausgeschlossen.</p></div>
          <div className="stack"><div className="label">Bekannte Allergien</div><Chips multi value={c.allergies} onChange={v => set({ allergies: v })} options={ALLERGENS.map(a => ({ id: a.id, name: a.name }))} label="Allergien" /></div>
          <div className="field"><label htmlFor="ob-intol">Unverträglichkeiten oder Hinweise</label><textarea id="ob-intol" className="input" value={c.intolerances} onChange={e => set({ intolerances: e.target.value.slice(0, 400) })} placeholder="z. B. Laktoseintoleranz in der Familie" /></div>
          <div className="stack"><div className="label">Ernährungsweise</div><Chips value={c.diet} onChange={v => set({ diet: v || 'omni' })} options={[{ id: 'omni', name: 'Alles' }, { id: 'pescetarisch', name: 'Pescetarisch' }, { id: 'vegetarisch', name: 'Vegetarisch' }, { id: 'vegan', name: 'Vegan' }]} label="Ernährungsweise" />
            {c.diet === 'vegan' && <p className="callout warn small">Eine vegane Ernährung im Säuglingsalter wird von deutschen Fachgesellschaften nicht empfohlen. Wenn ihr euch dafür entscheidet, dann nur mit ärztlicher Begleitung und gezielter Nährstoffergänzung (u. a. Vitamin B12, Jod, DHA, Eisen).</p>}
            {c.diet === 'vegetarisch' && <p className="hint">Vegetarisch: achte besonders auf Eisen (Hülsenfrüchte, Hirse + Vitamin C) und auf DHA (z. B. Algenöl nach Rücksprache).</p>}
          </div>
        </>
      )}

      {cur === 'bekannt' && (
        <>
          <div className="stack"><h1 className="h1">Was kennt dein Baby schon?</h1><p className="muted">Tippe an, was bereits gut vertragen wurde. Den Rest kannst du später in der Food Library ergänzen.</p></div>
          <div className="food-grid">
            {QUICK.map(id => { const f = FOOD_MAP[id]; const on = c.known.includes(id); return (
              <button key={id} className="food-tile" aria-pressed={on} onClick={() => set({ known: on ? c.known.filter(x => x !== id) : [...c.known, id] })}>
                <span style={{ position: 'relative', display: 'block', outline: on ? '2px solid var(--fg)' : 'none', borderRadius: 14 }}><FoodArt food={f} size="100%" locked={!on && c.known.length > 0} />{on && <span style={{ position: 'absolute', top: 6, right: 6, background: 'var(--fg)', color: 'var(--bg)', borderRadius: 99, width: 22, height: 22, display: 'grid', placeItems: 'center' }}><Icon name="check" size={14} stroke={2.4} /></span>}</span>
                <span className="nm">{f.name}</span>
              </button>
            ); })}
          </div>
        </>
      )}

      {cur === 'daten' && (
        <>
          <div className="stack"><h1 className="h1">Deine Daten, <em>deine Entscheidung</em></h1></div>
          <div className="stack">
            <div className="row" style={{ borderTop: '1px solid var(--line)' }}><Icon name="box" /><div className="grow"><div className="title">Lokal auf diesem Gerät</div><div className="sub">Standard. Kein Tracking, keine Werbung, keine Weitergabe.</div></div></div>
            {caps.db ? (
              <div className="row"><Icon name="upload" /><div className="grow"><div className="title">Private Cloud-Sicherung</div><div className="sub">Zusätzlich in deinem eigenen claude.ai-Konto speichern – privat, nur für dich lesbar. Damit bleibt dein Stand auf anderen Geräten erhalten.</div></div><Toggle checked={c.cloud} onChange={v => set({ cloud: v })} label="Cloud-Sicherung" /></div>
            ) : (
              <div className="row"><Icon name="download" /><div className="grow"><div className="title">Backup jederzeit</div><div className="sub">Im Profil kannst du deine Daten als Datei exportieren und wieder importieren.</div></div></div>
            )}
          </div>
          <p className="small muted prose">FIRST BITES ersetzt keine kinderärztliche Beratung und keinen Erste-Hilfe-Kurs. Die App stellt keine Diagnosen. Im Notfall: 112.</p>
          <Summary c={c} ready={ready} />
        </>
      )}

      {cur !== 'welcome' && (
        <div className="ob-foot">
          {cur === 'daten' ? <button className="btn block" onClick={finish}>Los geht’s</button> : <button className="btn block" disabled={!ok} onClick={() => setStep(step + 1)}>Weiter</button>}
        </div>
      )}
    </div>
  );
}

function ReadyVerdict({ r }) {
  if (r.tooEarly) return <div className="panel tinted small"><b>Noch zu früh.</b> Vor Beginn des 5. Lebensmonats (17. Woche) ist Beikost nicht empfohlen – unabhängig von den Zeichen. Milch deckt jetzt alles ab.</div>;
  if (r.allCore) return <div className="panel tinted small"><b>Alle Hauptzeichen erfüllt.</b> {r.early ? 'Dein Baby ist noch etwas jünger als 6 Monate – die meisten Fachstellen empfehlen den Start um den 6. Monat; sprich bei Unsicherheit mit der Kinderarztpraxis.' : 'Ihr könnt starten, wenn es für euch passt.'}</div>;
  return <div className="panel tinted small"><b>{r.met.length} von 3 Hauptzeichen.</b> FIRST BITES empfiehlt noch keinen Start. Gib deinem Baby Zeit – die Zeichen kommen oft innerhalb weniger Wochen.{r.late && ' Fehlen sie mit etwa 7 Monaten noch, sprich mit der Kinderarztpraxis.'}</div>;
}

function Summary({ c, ready }) {
  return (
    <dl className="kv">
      <dt>Name</dt><dd>{c.name || '–'}</dd>
      <dt>Geburtsdatum</dt><dd>{c.birthDate ? fmtDate(c.birthDate, true) : '–'}</dd>
      <dt>Reifezeichen</dt><dd>{ready.met.length} von 3</dd>
      <dt>Beikoststart</dt><dd>{c.startMode === 'not' || !c.startDate ? 'Noch nicht' : (c.startMode === 'planned' ? 'Geplant: ' : 'Seit ') + fmtDate(c.startDate, true)}</dd>
      <dt>Methode</dt><dd>{METHODS[c.method]?.name}</dd>
      <dt>Allergien</dt><dd>{c.allergies.length ? c.allergies.map(id => ALLERGENS.find(a => a.id === id).name).join(', ') : 'Keine bekannt'}</dd>
      <dt>Schon bekannt</dt><dd>{c.known.length} Lebensmittel</dd>
    </dl>
  );
}
