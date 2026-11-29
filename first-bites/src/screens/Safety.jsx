import React, { useState } from 'react';
import { useApp, TopBar, Screen, Icon, Evidence, Sources, copyText } from '../components/ui.jsx';
import { SAFETY, ANAPHYLAXIS_SIGNS } from '../data/knowledge.js';

export function Safety() {
  const { toast } = useApp();
  const [open, setOpen] = useState('erstehilfe');
  return (
    <>
      <TopBar title="Safety Center" back />
      <Screen>
        <div className="emergency" role="region" aria-label="Notruf">
          <div className="between"><span className="eyebrow" style={{ color: '#fff' }}>Notruf Europa</span><Icon name="phone" /></div>
          <div className="big num">112</div>
          <p>Bei Atemnot, Bewusstlosigkeit, Blaufärbung oder Verdacht auf allergischen Schock sofort anrufen. Telefon auf Lautsprecher, Baby nicht allein lassen.</p>
          <div className="inline">
            <a className="btn light small" href="tel:112"><Icon name="phone" size={16} />112 anrufen</a>
            <button className="btn small" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,.6)', color: '#fff' }} onClick={async () => toast((await copyText('112')) ? 'Nummer kopiert' : '112')}><Icon name="copy" size={16} />Kopieren</button>
          </div>
          <p className="small" style={{ opacity: .85 }}>Giftnotruf: über die regionalen Giftinformationszentren (z. B. Berlin 030 19240).</p>
        </div>

        <section className="section">
          <h2 className="h2">Würgen oder verschlucken?</h2>
          <div className="grid2">
            <div className="panel tinted stack-s"><span className="tag ok" style={{ alignSelf: 'flex-start' }}>Würgen</span><b>Laut – Luft fließt</b><span className="small">Husten, Geräusche, rotes Gesicht. Ruhig bleiben, nicht in den Mund greifen. <b>Step back.</b></span></div>
            <div className="panel stack-s" style={{ borderColor: 'var(--alarm)' }}><span className="tag alarm" style={{ alignSelf: 'flex-start' }}>Verschlucken</span><b>Still – keine Luft</b><span className="small">Kein Husten, kein Weinen, panischer Blick, Lippen blass/bläulich. <b>Sofort handeln.</b></span></div>
          </div>
        </section>

        <div className="list">
          {SAFETY.map(s => (
            <div key={s.id} style={{ borderBottom: '1px solid var(--line)' }}>
              <button className="row" style={{ borderBottom: 0 }} onClick={() => setOpen(open === s.id ? null : s.id)} aria-expanded={open === s.id}>
                <Icon name={s.icon} />
                <span className="grow"><span className="title" style={{ color: s.urgent ? 'var(--alarm)' : undefined }}>{s.title}</span></span>
                <Icon name={open === s.id ? 'down' : 'chev'} />
              </button>
              {open === s.id && (
                <div className="stack" style={{ padding: '0 0 16px 34px' }}>
                  {s.urgent ? <ol className="stack-s" style={{ margin: 0, paddingLeft: 18 }}>{s.items.map((x, i) => <li key={i}>{x}</li>)}</ol> : <ul className="stack-s" style={{ margin: 0, paddingLeft: 18 }}>{s.items.map((x, i) => <li key={i}>{x}</li>)}</ul>}
                  {s.id === 'erstehilfe' && <BackBlowFig />}
                  {s.id === 'allergie' && <div className="callout alarm small"><b>Sofort 112 bei:</b> {ANAPHYLAXIS_SIGNS.join(' · ')}</div>}
                  {s.note && <p className="callout warn small">{s.note}</p>}
                  <div className="inline"><Evidence ev="leit" /></div>
                  <Sources pages={s.pages || []} src={s.src} />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="small muted prose">Diese Übersicht ersetzt keinen Säuglings-Erste-Hilfe-Kurs und keine ärztliche Beratung. Die Erste-Hilfe-Schritte folgen den Leitlinien des European Resuscitation Council (2021).</p>
      </Screen>
    </>
  );
}

// Schematische Darstellung Rückenschläge / Brustkompressionen (Säugling)
function BackBlowFig() {
  const S = { stroke: 'var(--art-line)', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <div className="cut-figure">
      <svg viewBox="0 0 260 110" role="img" aria-label="Links: Baby bäuchlings auf dem Unterarm, Kopf tiefer, Rückenschläge zwischen die Schulterblätter. Rechts: Baby auf dem Rücken, Kopf tiefer, Brustkompressionen mit zwei Fingern auf das untere Brustbein.">
        <path d="M10 70 L 120 54" stroke="var(--art-line)" strokeWidth="9" strokeLinecap="round" opacity=".18" />
        <ellipse cx="38" cy="58" rx="12" ry="11" fill="#E8C9B0" {...S} />
        <path d="M48 56 C 60 46 92 44 104 50 C 108 56 100 62 92 62 L 52 66 Z" fill="#E8C9B0" {...S} />
        <path d="M70 34 L 74 46" stroke="var(--alarm)" strokeWidth="2" strokeLinecap="round" /><path d="M66 36 l4 -3 l2 5" fill="none" stroke="var(--alarm)" strokeWidth="1.6" />
        <text x="10" y="96" fontSize="8" fill="var(--fg)" fontFamily="var(--font-ui)">1 · bis zu 5 Rückenschläge</text>
        <text x="10" y="106" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Kopf tiefer, Kiefer stützen</text>
        <path d="M140 70 L 250 54" stroke="var(--art-line)" strokeWidth="9" strokeLinecap="round" opacity=".18" />
        <ellipse cx="168" cy="58" rx="12" ry="11" fill="#E8C9B0" {...S} />
        <path d="M178 58 C 190 66 222 66 234 60 C 238 54 230 48 222 48 L 182 52 Z" fill="#E8C9B0" {...S} />
        <path d="M200 36 L 200 48 M206 36 L 206 48" stroke="var(--alarm)" strokeWidth="2" strokeLinecap="round" />
        <text x="140" y="96" fontSize="8" fill="var(--fg)" fontFamily="var(--font-ui)">2 · bis zu 5 Brustkompressionen</text>
        <text x="140" y="106" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">zwei Finger, unteres Brustbein</text>
      </svg>
    </div>
  );
}
