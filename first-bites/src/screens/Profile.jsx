import React, { useRef, useState } from 'react';
import { useApp, TopBar, Screen, Icon, Chips, Seg, Toggle, ConfirmButton, Check, Evidence, copyText } from '../components/ui.jsx';
import { READINESS, READINESS_SRC, ALLERGENS, METHODS, GRASP, SOURCES, EVIDENCE } from '../data/knowledge.js';
import { FOODS, FOOD_MAP } from '../data/foods.js';
import * as L from '../lib/logic.js';
import { exportPayload, validateImport, migrate, localAvailable } from '../lib/store.js';

export function Profile() {
  const { state, dispatch, nav, toast, caps } = useApp();
  const c = state.child;
  const t = L.todayISO();
  const age = L.ageAt(c.birthDate, t, c.prematureWeeks);
  const set = patch => dispatch({ type: 'child', patch });
  const [excl, setExcl] = useState('');
  const errBirth = c.birthDate && c.birthDate > t ? 'Das Geburtsdatum liegt in der Zukunft.' : null;
  const errStart = c.startDate && c.birthDate && c.startDate < c.birthDate ? 'Der Start liegt vor dem Geburtsdatum.' : null;
  const rd = L.readiness(c, t);
  const cloudLabel = { off: '', loading: 'Wird geladen …', ok: 'Gesichert', error: 'Gerade nicht erreichbar – lokal gespeichert', unreachable: 'Noch nicht erreichbar – lokal gespeichert', toolarge: 'Zu groß für die Cloud-Sicherung – bitte Backup exportieren' }[caps.cloudStatus] || '';
  return (
    <>
      <TopBar title="Profile" />
      <Screen>
        <div className="stack"><span className="eyebrow">Profil</span><h1 className="h1">{c.name || 'Dein Baby'}</h1><p className="muted">{age ? `${L.ageLabel(age)} · ${L.PHASES[L.phaseFor(c, t)].name}` : 'Kein Geburtsdatum hinterlegt'}</p></div>
        <section className="section">
          <h2 className="h2">Kind</h2>
          <div className="field"><label htmlFor="p-name">Name</label><input id="p-name" className="input" value={c.name} onChange={e => set({ name: e.target.value.slice(0, 40) })} placeholder="optional" /></div>
          <div className="grid2">
            <div className="field"><label htmlFor="p-birth">Geburtsdatum</label><input id="p-birth" type="date" className="input" max={t} value={c.birthDate} onChange={e => set({ birthDate: e.target.value })} />{errBirth && <span className="error">{errBirth}</span>}</div>
            <div className="field"><label htmlFor="p-prem">Frühgeburt</label><select id="p-prem" className="input" value={c.prematureWeeks || 0} onChange={e => set({ prematureWeeks: Number(e.target.value) })}>{Array.from({ length: 13 }, (_, n) => <option key={n} value={n}>{n ? `${n} Wo. früher` : 'Nein'}</option>)}</select></div>
          </div>
          <div className="field"><label htmlFor="p-start">Beikoststart</label><input id="p-start" type="date" className="input" value={c.startDate} onChange={e => { if (e.target.value && e.target.value > t && !rd.allCore) { toast('Ein künftiger Start lässt sich erst planen, wenn alle Hauptreifezeichen erfüllt sind'); return; } set({ startDate: e.target.value }); }} />{errStart ? <span className="error">{errStart}</span> : <span className="hint">{c.startDate ? (L.started(c, t) ? `Woche ${L.beikostWeek(c, t)}` : `Geplant in ${L.diffDays(c.startDate, t)} Tagen`) : 'Noch nicht gestartet'}</span>}</div>
          {c.startDate && <button className="textbtn" style={{ alignSelf: 'flex-start' }} onClick={() => set({ startDate: '' })}>Startdatum entfernen</button>}
          <button className="row" style={{ borderTop: '1px solid var(--line)' }} onClick={() => nav.push('readiness')}><Icon name="sprout" /><span className="grow"><span className="title">Beikostreifezeichen</span><span className="sub" style={{ display: 'block' }}>{rd.met.length} von 3 Hauptzeichen</span></span><Icon name="chev" /></button>
        </section>
        <section className="section">
          <h2 className="h2">Entwicklung & Ernährung</h2>
          <div className="label">Greifen</div>
          <Chips value={c.grasp} onChange={v => set({ grasp: v || 'auto' })} options={[{ id: 'auto', name: 'Nach Alter' }, ...GRASP.map(g => ({ id: g.id, name: g.name }))]} label="Greifen" />
          <div className="label">Milch</div>
          <Chips value={c.milk} onChange={v => set({ milk: v || '' })} options={[{ id: 'stillen', name: 'Stillen' }, { id: 'pre', name: 'Pre-Nahrung' }, { id: 'beides', name: 'Beides' }]} label="Milch" />
          <div className="label">Methode</div>
          <Seg value={c.method} onChange={v => set({ method: v })} options={Object.entries(METHODS).map(([id, m]) => ({ id, name: m.name }))} label="Methode" />
          <div className="label">Ernährungsweise</div>
          <Chips value={c.diet} onChange={v => set({ diet: v || 'omni' })} options={[{ id: 'omni', name: 'Alles' }, { id: 'pescetarisch', name: 'Pescetarisch' }, { id: 'vegetarisch', name: 'Vegetarisch' }, { id: 'vegan', name: 'Vegan' }]} label="Ernährungsweise" />
          {c.diet === 'vegan' && <p className="callout warn small">Vegane Säuglingsernährung nur mit ärztlicher Begleitung und gezielter Nährstoffergänzung (u. a. B12, Jod, DHA, Eisen).</p>}
          <div className="label">Bekannte Allergien</div>
          <Chips multi value={c.allergies || []} onChange={v => set({ allergies: v })} options={ALLERGENS.map(a => ({ id: a.id, name: a.name }))} label="Allergien" />
          <div className="field"><label htmlFor="p-int">Unverträglichkeiten & Hinweise</label><textarea id="p-int" className="input" value={c.intolerances} onChange={e => set({ intolerances: e.target.value.slice(0, 400) })} /></div>
          <div className="field"><label htmlFor="p-excl">Lebensmittel ausschließen</label><input id="p-excl" className="input" list="excl-foods" value={excl} onChange={e => { const f = FOODS.find(x => x.name.toLowerCase() === e.target.value.toLowerCase()); if (f) { set({ excludeFoods: [...new Set([...(c.excludeFoods || []), f.id])] }); setExcl(''); toast(f.name + ' ausgeschlossen'); } else setExcl(e.target.value); }} placeholder="Lebensmittel suchen" /><datalist id="excl-foods">{FOODS.map(f => <option key={f.id} value={f.name} />)}</datalist></div>
          {(c.excludeFoods || []).length > 0 && <div className="chips">{c.excludeFoods.map(id => <button key={id} className="chip" onClick={() => set({ excludeFoods: c.excludeFoods.filter(x => x !== id) })}>{FOOD_MAP[id]?.name}<Icon name="close" size={14} /></button>)}</div>}
        </section>
        <section className="section">
          <h2 className="h2">Einstellungen</h2>
          <div className="label">Darstellung</div>
          <Seg value={state.settings.theme} onChange={v => dispatch({ type: 'settings', patch: { theme: v } })} options={[{ id: 'system', name: 'System' }, { id: 'light', name: 'Hell' }, { id: 'dark', name: 'Dunkel' }]} label="Darstellung" />
          <div className="row"><span className="grow"><span className="title">Allergen-Erinnerungen</span><span className="sub" style={{ display: 'block' }}>In-App-Hinweise auf „Today“ und im Journal, wenn eine Wiederholung fällig ist.</span></span><Toggle checked={state.settings.reminders} onChange={v => dispatch({ type: 'settings', patch: { reminders: v } })} label="Allergen-Erinnerungen" /></div>
          <div className="row"><span className="grow"><span className="title">Wochenplan automatisch füllen</span><span className="sub" style={{ display: 'block' }}>Leere Tage der aktuellen Woche werden vorgeschlagen.</span></span><Toggle checked={!state.settings.autoPlanOff} onChange={v => dispatch({ type: 'settings', patch: { autoPlanOff: !v } })} label="Automatisch planen" /></div>
          {caps.db ? <div className="row"><span className="grow"><span className="title">Private Cloud-Sicherung</span><span className="sub" style={{ display: 'block' }}>Speichert eine Kopie in deinem claude.ai-Konto, nur für dich lesbar. {cloudLabel}</span></span><Toggle checked={!!state.settings.cloud} onChange={v => { dispatch({ type: 'settings', patch: { cloud: v } }); toast(v ? 'Cloud-Sicherung aktiviert' : 'Cloud-Sicherung deaktiviert – lokale Daten bleiben'); }} label="Cloud-Sicherung" /></div>
            : <p className="hint">Speicherort: {localAvailable() ? 'nur lokal in diesem Browser.' : 'Lokale Speicherung blockiert – bitte regelmäßig ein Backup exportieren.'}</p>}
        </section>
        <section className="list">
          <button className="row" onClick={() => nav.push('backup')}><Icon name="download" /><span className="grow"><span className="title">Backup exportieren & importieren</span></span><Icon name="chev" /></button>
          <button className="row" onClick={() => nav.push('sources')}><Icon name="book" /><span className="grow"><span className="title">Quellen & wissenschaftliche Transparenz</span></span><Icon name="chev" /></button>
          <button className="row" onClick={() => nav.push('safety')}><Icon name="shield" /><span className="grow"><span className="title">Safety Center</span></span><Icon name="chev" /></button>
          <button className="row" onClick={() => nav.push('pantry')}><Icon name="box" /><span className="grow"><span className="title">Vorratskammer</span></span><Icon name="chev" /></button>
          <button className="row" onClick={() => nav.push('shopping')}><Icon name="cart" /><span className="grow"><span className="title">Einkaufsliste</span></span><Icon name="chev" /></button>
        </section>
        <section className="section">
          <h2 className="h2">Persönliche Daten zurücksetzen</h2>
          <p className="small muted">Löscht Profil, Plan, Journal, Vorrat und Einkaufsliste auf diesem Gerät{state.settings.cloud ? ' (die Cloud-Kopie wird mit dem leeren Stand überschrieben)' : ''}. Exportiere vorher ein Backup, wenn du die Daten behalten möchtest.</p>
          <ConfirmButton label="Alle Daten löschen" confirmLabel="Ja, endgültig löschen" icon="trash" className="btn ghost" onConfirm={() => { dispatch({ type: 'reset' }); }} />
        </section>
        <p className="small muted prose">FIRST BITES ersetzt keine kinderärztliche Beratung, keinen Säuglings-Erste-Hilfe-Kurs und stellt keine Diagnosen. Inhalte basieren auf dem Beikoststart-Guide (C. Balsies) und wurden an aktuellen Leitlinien geprüft. Version 1.0</p>
      </Screen>
    </>
  );
}

export function Readiness() {
  const { state, dispatch } = useApp();
  const c = state.child;
  const rd = L.readiness(c);
  return (
    <>
      <TopBar title="Reifezeichen" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Beikostreife</span><h1 className="h1">Bereit, wenn der <em>Körper</em> es zeigt</h1><p className="muted prose">Alle drei Hauptzeichen müssen gleichzeitig erfüllt sein – egal ob Brei oder BLW. Die meisten Babys sind zwischen 5,5 und 7 Monaten so weit.</p></div>
        <div className="list">
          {READINESS.map(r => <Check key={r.id} id={'rd-' + r.id} checked={!!c.readiness?.[r.id]} onChange={v => dispatch({ type: 'child', patch: { readiness: { ...c.readiness, [r.id]: v } } })}><div className="inline"><b>{r.title}</b>{r.core ? <span className="tag">Hauptzeichen</span> : <span className="tag ev-red">Bonus</span>}</div><div className="small muted">{r.text}{r.why ? ' ' + r.why : ''}</div></Check>)}
        </div>
        <div className={'panel tinted small'}>
          {rd.tooEarly ? <><b>Noch zu früh.</b> Vor der 17. Lebenswoche ist Beikost nicht empfohlen.</> : rd.allCore ? <><b>Alle Hauptzeichen erfüllt.</b> {rd.early ? 'Fachstellen empfehlen den Start meist um den 6. Monat – im Zweifel mit der Kinderarztpraxis abstimmen.' : 'Ihr könnt starten, wenn es für euch passt.'}</> : <><b>{rd.met.length} von 3 Hauptzeichen.</b> FIRST BITES empfiehlt noch keinen Start.{rd.late ? ' Mit etwa 7 Monaten ohne Reifezeichen bitte ärztlich abklären.' : ''}</>}
        </div>
        <div className="inline"><Evidence ev="hb" /><Evidence ev="leit" /></div>
        <p className="small muted prose">{READINESS_SRC.note}</p>
        <p className="src"><b>Quellen</b> · Handbuch S. {READINESS_SRC.pages.join(', ')} · ESPGHAN, WHO, Netzwerk Gesund ins Leben</p>
      </Screen>
    </>
  );
}

export function Backup() {
  const { state, dispatch, toast, caps } = useApp();
  const [showText, setShowText] = useState(false);
  const [paste, setPaste] = useState('');
  const [preview, setPreview] = useState(null);
  const [err, setErr] = useState(null);
  const fileRef = useRef(null);
  const payload = exportPayload(state);
  function parse(text) {
    setErr(null); setPreview(null);
    try { const obj = JSON.parse(text); const e = validateImport(obj); if (e) setErr(e); else setPreview(obj); } catch (e) { setErr('Die Datei ist kein gültiges JSON. Bitte ein unverändertes FIRST-BITES-Backup verwenden.'); }
  }
  return (
    <>
      <TopBar title="Backup" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Datenexport & -import</span><h1 className="h1">Backup</h1><p className="muted prose">Deine Daten gehören dir. Das Backup enthält Profil, Plan, Journal, Vorrat und Einkaufsliste als JSON.</p></div>
        <section className="section">
          <h2 className="h2">Exportieren</h2>
          {caps.downloads && <button className="btn block" onClick={async () => { try { await caps.downloads.save({ filename: `first-bites-backup-${L.todayISO()}.json`, data: payload }); toast('Backup gespeichert'); } catch (e) { toast(e && e.code === 'declined' ? 'Speichern abgebrochen' : 'Speichern hier nicht möglich – nutze „Kopieren“'); } }}><Icon name="download" size={18} />Als Datei speichern</button>}
          {!caps.downloads && typeof Blob !== 'undefined' && window.self === window.top && <a className="btn block" href={URL.createObjectURL(new Blob([payload], { type: 'application/json' }))} download={`first-bites-backup-${L.todayISO()}.json`}><Icon name="download" size={18} />Als Datei speichern</a>}
          <button className="btn ghost block" onClick={async () => toast((await copyText(payload)) ? 'Backup in die Zwischenablage kopiert' : 'Kopieren nicht möglich – Text unten markieren')}><Icon name="copy" size={18} />Als Text kopieren</button>
          <button className="textbtn" style={{ alignSelf: 'flex-start' }} onClick={() => setShowText(!showText)}>{showText ? 'Text ausblenden' : 'Text anzeigen'}</button>
          {showText && <textarea className="input" readOnly value={payload} style={{ minHeight: 160, fontFamily: 'ui-monospace, monospace', fontSize: 12 }} onFocus={e => e.target.select()} aria-label="Backup-Text" />}
          <p className="hint">{(payload.length / 1024).toFixed(1)} KB · keine Daten werden an Dritte gesendet.</p>
        </section>
        <section className="section">
          <h2 className="h2">Importieren</h2>
          <input ref={fileRef} type="file" accept="application/json,.json,text/plain" style={{ display: 'none' }} onChange={e => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) { setErr('Die Datei ist zu groß.'); return; } const rd = new FileReader(); rd.onload = () => parse(String(rd.result)); rd.onerror = () => setErr('Die Datei konnte nicht gelesen werden.'); rd.readAsText(f); e.target.value = ''; }} />
          <button className="btn ghost block" onClick={() => fileRef.current?.click()}><Icon name="upload" size={18} />Datei auswählen</button>
          <div className="field"><label htmlFor="bk-paste">oder Backup-Text einfügen</label><textarea id="bk-paste" className="input" value={paste} onChange={e => setPaste(e.target.value)} style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }} /></div>
          <button className="btn ghost small" disabled={!paste.trim()} onClick={() => parse(paste)} style={{ alignSelf: 'flex-start' }}>Prüfen</button>
          {err && <p className="error">{err}</p>}
          {preview && (
            <div className="panel stack">
              <div className="small"><b>Backup vom {new Date(preview.exportedAt).toLocaleString('de-DE')}</b><br />Profil: {preview.data.child?.name || 'ohne Namen'} · {Object.keys(preview.data.foods || {}).length} Lebensmittel · {(preview.data.gut || []).length} Journal-Einträge</div>
              <p className="small muted">Der Import ersetzt alle aktuellen Daten auf diesem Gerät.</p>
              <ConfirmButton label="Backup importieren" confirmLabel="Aktuelle Daten ersetzen?" className="btn" onConfirm={() => { dispatch({ type: 'replace', state: migrate({ ...preview.data, onboarded: true }) }); setPreview(null); setPaste(''); toast('Backup importiert'); }} />
            </div>
          )}
        </section>
      </Screen>
    </>
  );
}

const CRITICAL = [
  ['Leber', 'Handbuch: ab 6 Monaten 1–2×/Woche. Schon kleine Mengen können die tolerierbare Vitamin-A-Höchstmenge für Säuglinge überschreiten. → Im 1. Lebensjahr nicht empfohlen, wird nicht eingeplant.', 'kont', [10, 44, 110]],
  ['Knochenmark', 'Als „Brei-Booster“ empfohlen. Überwiegend gesättigtes Fett, kein belegter Zusatznutzen. → Nicht notwendig, nicht automatisch eingeplant; Alltagsfett: Rapsöl/Butter.', 'kont', [10, 100]],
  ['Ghee', 'Als bevorzugtes Fett genannt. In Maßen unbedenklich, aber Fachstellen empfehlen als Basis pflanzliche Öle (z. B. Rapsöl).', 'kont', [36, 94]],
  ['Knochenbrühe', 'Als „darmheilend“ beschrieben. Kein belastbarer Beleg bei Säuglingen; als ungesalzene Kochflüssigkeit gut geeignet.', 'kont', [92, 93]],
  ['Chiasamen', 'Für Pudding und gegen Verstopfung. Stark quellend: nur vollständig gequollen, kleine Mengen, ausreichend Flüssigkeit. Liefern ALA, kein DHA.', 'kont', [70, 71, 124, 125]],
  ['Fermentierte Lebensmittel', 'Kefir/Joghurt (pasteurisiert) sind gut geeignet. Unpasteurisiertes Sauerkraut ist sehr salzig; probiotische Effekte beim Baby nicht ausreichend belegt → nur Kostproben.', 'kont', [49, 50]],
  ['Hanfsamen', 'Handbuch hält den Herstellerwarnhinweis für reine Haftungsfrage. BfR fand wiederholt relevante THC-Gehalte → im 1. Lebensjahr nicht empfohlen.', 'kont', [88]],
  ['Rapsöl', 'Handbuch rät ab. Netzwerk Gesund ins Leben und DGE empfehlen es für Beikost. Richtig ist: ALA ersetzt kein DHA – Fisch bzw. Algenöl ergänzen.', 'kont', [37, 38]],
  ['Salz', 'Handbuch sieht kleine Salzmengen entspannt. Fachstellen: im 1. Lebensjahr kein Salz zusetzen. FIRST BITES folgt der Leitlinie.', 'kont', [39, 40]],
  ['Allergen-Zeitplan', 'Handbuch: Weizen ab 11., Kuhmilch ab 12. Monat. Leitlinien sehen keinen Grund für einen so späten Start; Milchprodukte in Breien und Weizen in kleinen Mengen sind früher möglich. Kuhmilch als Getränk: ab 12 Monaten.', 'kont', [54]],
  ['„Aktivierte“ Kürbiskerne', 'Einweichen und Trocknen sind optional; ein relevanter Vorteil ist nicht gut belegt. Entscheidend ist das feine Mahlen.', 'kont', [90]]
];

export function Sources() {
  return (
    <>
      <TopBar title="Quellen" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Scientific Integrity</span><h1 className="h1">Transparenz</h1><p className="muted prose">Grundlage ist der Beikoststart-Guide von Cathrin Balsies (nourish.baby.kitchen). Alle Inhalte sind in eigenen Worten formuliert, mit Seitenangaben versehen und an aktuellen Empfehlungen geprüft. Weichen Handbuch und Leitlinien voneinander ab, haben Sicherheit und etablierte Erkenntnisse Vorrang.</p></div>
        <section className="section">
          <h2 className="h2">Kennzeichnung</h2>
          <div className="list">{Object.entries(EVIDENCE).map(([k, e]) => <div key={k} className="row"><Evidence ev={k} /><span className="grow small">{e.long}</span></div>)}</div>
        </section>
        <section className="section">
          <h2 className="h2">Kritisch geprüft</h2>
          <div className="list">{CRITICAL.map(([t, d, ev, p]) => <div key={t} className="row" style={{ alignItems: 'flex-start' }}><div className="grow"><div className="inline"><b>{t}</b><Evidence ev={ev} /></div><p className="small" style={{ marginTop: 4 }}>{d}</p><span className="src">Handbuch S. {p.join(', ')}</span></div></div>)}</div>
        </section>
        <section className="section">
          <h2 className="h2">Literatur & Leitlinien</h2>
          <ol className="stack-s small" style={{ margin: 0, paddingLeft: 18 }}>{Object.entries(SOURCES).map(([k, s]) => <li key={k}><b>{k}</b> – {s}</li>)}</ol>
          <p className="hint">Nährstoffangaben sind qualitativ. FIRST BITES erfindet keine Studien oder Nährwerte; Zahlen werden nur genannt, wenn sie einer Quelle zugeordnet sind.</p>
        </section>
        <section className="section">
          <h2 className="h2">Technische Hinweise</h2>
          <ul className="stack-s small" style={{ margin: 0, paddingLeft: 18 }}>
            <li>Daten werden lokal im Browser gespeichert; optional zusätzlich privat im claude.ai-Konto.</li>
            <li>Erinnerungen erscheinen in der App (Today, Journal-Badge). System-Push-Benachrichtigungen sind in dieser Umgebung nicht möglich und werden nicht vorgetäuscht.</li>
            <li>Drucken und System-Teilen sind im eingebetteten Viewer blockiert; dort stehen Kopieren und Datei-Export zur Verfügung.</li>
            <li>Illustrationen sind von Hand gezeichnete Vektorgrafiken; Schneidebeispiele sind maßstabsgetreu und nicht generiert.</li>
          </ul>
        </section>
      </Screen>
    </>
  );
}
