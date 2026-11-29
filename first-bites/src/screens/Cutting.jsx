import React, { useState } from 'react';
import { useApp, TopBar, Screen, Seg, Evidence, Sources, Icon } from '../components/ui.jsx';
import { GRASP } from '../data/knowledge.js';
import { FOOD_MAP } from '../data/foods.js';
import { graspFor } from '../lib/logic.js';

// Maßstab: 1 cm = 10 Einheiten im SVG. Alle Schnittformen sind maßstabsgetreu gezeichnet.
const INK = 'var(--art-line)';
const S = { stroke: INK, strokeWidth: 1.2, strokeLinejoin: 'round', strokeLinecap: 'round' };

function Scale({ x = 10, y = 92, cm = 6 }) {
  return (
    <g>
      <path d={`M${x} ${y} H ${x + cm * 10}`} stroke={INK} strokeWidth="1" />
      {Array.from({ length: cm + 1 }, (_, i) => <path key={i} d={`M${x + i * 10} ${y - (i % 5 === 0 ? 4 : 2.5)} V ${y}`} stroke={INK} strokeWidth="1" />)}
      <text x={x + cm * 10 + 4} y={y + 1} fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">{cm} cm</text>
    </g>
  );
}
function Mark({ x, y, ok }) {
  return ok
    ? <g><circle cx={x} cy={y} r="7" fill="var(--ok)" /><path d={`M${x - 3.2} ${y} l2.3 2.4 l4.2 -4.6`} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" /></g>
    : <g><circle cx={x} cy={y} r="7" fill="var(--alarm)" /><path d={`M${x - 2.6} ${y - 2.6} l5.2 5.2 M${x + 2.6} ${y - 2.6} l-5.2 5.2`} stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></g>;
}
// Stick: Länge l cm, Breite w cm
function Stick({ x, y, l, w, fill, rot = 0, rx = 1.5 }) { return <rect x={x} y={y} width={l * 10} height={w * 10} rx={rx} fill={fill} {...S} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} />; }

// ——— Figuren ———
const FIGS = {
  stick: { title: 'Sticks statt Rädchen', food: 'suesskartoffel', stage: ['palmar', 'rechen'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Geeignet: zeigefingerlanger Stick von 6 × 1,8 cm. Ungeeignet: Scheiben und harte kleine Würfel.">
      <Stick x={14} y={20} l={6} w={1.8} fill="#C9754A" /><Mark x={10} y={14} ok />
      <text x="14" y="52" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">ca. 6 × 1,5–2 cm, butterweich</text>
      {[0, 1, 2].map(i => <ellipse key={i} cx={140 + i * 20} cy={29} rx={8} ry={8} fill="#D98A4E" {...S} />)}<Mark x={128} y={14} ok={false} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={136 + i * 14} y={48} width={8} height={8} rx={1} fill="#D98A4E" {...S} />)}
      <text x="130" y="72" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Rädchen & harte Würfel</text>
      <Scale x={14} y={88} />
    </svg>) },
  avocado: { title: 'Avocado: Streifen mit Grip', food: 'avocado', stage: ['palmar', 'rechen'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Avocado als dicker Streifen, gewälzt in gemahlenen Kürbiskernen; kleine glitschige Würfel sind für den Faustgriff ungeeignet.">
      <path d="M14 22 C 14 18 18 16 22 16 L 72 18 C 78 18 80 22 80 28 C 80 34 76 37 70 37 L 22 36 C 17 36 14 32 14 27 Z" fill="#B9C27A" {...S} />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={20 + (i * 3.4)} cy={20 + (i % 4) * 4.6} r="0.9" fill="#5E7A45" />)}<Mark x={10} y={12} ok />
      <text x="14" y="52" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Streifen 1,5–2 cm dick</text><text x="14" y="61" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">in gemahlenen Kernen gewälzt</text>
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={134 + (i % 3) * 16} y={20 + Math.floor(i / 3) * 14} width={9} height={9} rx={2} fill="#B9C27A" {...S} />)}<Mark x={128} y={12} ok={false} />
      <text x="130" y="60" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Kleine Würfel rutschen</text>
      <text x="130" y="69" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">(erst ab Pinzettengriff, weich)</text>
      <Scale x={14} y={88} />
    </svg>) },
  round: { title: 'Runde Lebensmittel: längs vierteln', food: 'weintraube', stage: ['pinzette'], draw: () => (
    <svg viewBox="0 0 220 110" role="img" aria-label="Trauben und Kirschtomaten nie ganz und nie quer in Scheiben schneiden, sondern immer längs vierteln.">
      <ellipse cx="30" cy="34" rx="9" ry="11" fill="#9C7AA0" {...S} /><Mark x={16} y={16} ok={false} />
      <text x="16" y="58" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Ganz</text>
      {[0, 1, 2].map(i => <ellipse key={i} cx={84 + i * 10} cy={34} rx={3} ry={9} fill="#9C7AA0" {...S} />)}<Mark x={74} y={16} ok={false} />
      <text x="74" y="58" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Quer in Scheiben</text>
      <g transform="translate(150 22)">
        <path d="M0 12 C 0 2 4 0 8 0 L 8 12 Z" fill="#9C7AA0" {...S} /><path d="M12 12 L 12 0 C 16 0 20 2 20 12 Z" fill="#9C7AA0" {...S} />
        <path d="M0 16 L 8 16 L 8 28 C 4 28 0 26 0 16 Z" fill="#9C7AA0" {...S} /><path d="M12 16 L 20 16 C 20 26 16 28 12 28 Z" fill="#9C7AA0" {...S} />
      </g><Mark x={142} y={16} ok />
      <text x="142" y="62" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Längs geviertelt</text>
      <text x="16" y="80" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Auch Kirschtomaten, große Heidelbeeren, Oliven, Wachteleier. Erst ab Pinzettengriff.</text>
      <Scale x={16} y={98} cm={3} />
    </svg>) },
  berry: { title: 'Kleine Beeren & Hülsenfrüchte: flach drücken', food: 'heidelbeere', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Heidelbeeren und Kichererbsen mit der Gabel flach drücken statt ganz anbieten.">
      {[0, 1, 2].map(i => <circle key={i} cx={22 + i * 13} cy={30} r={5.5} fill="#3E4C7A" {...S} />)}<Mark x={12} y={14} ok={false} />
      <text x="12" y="52" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Ganz und rund</text>
      {[0, 1, 2].map(i => <ellipse key={i} cx={134 + i * 18} cy={30} rx={8} ry={4} fill="#3E4C7A" {...S} />)}<Mark x={124} y={14} ok />
      <text x="124" y="52" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Mit der Gabel flachgedrückt</text>
      <text x="12" y="70" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Gilt auch für Kichererbsen, Erbsen, Edamame, Maiskörner.</text>
      <Scale x={12} y={88} cm={3} />
    </svg>) },
  broccoli: { title: 'Brokkoli: der Stiel ist der Griff', food: 'brokkoli', stage: ['palmar', 'rechen'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Großes Brokkoliröschen mit langem Stiel, weich gedämpft, als Griff.">
      <rect x="14" y="26" width="34" height="8" rx="3" fill="#7F9A5C" {...S} />
      {[[54, 20], [60, 30], [54, 38], [64, 22], [66, 36]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#4E6B3A" {...S} />)}<Mark x={10} y={14} ok />
      <text x="14" y="58" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Großes Röschen mit langem Stiel</text>
      <text x="14" y="67" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">6–8 Min. gedämpft, Röschen zerdrückbar</text>
      <text x="130" y="30" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Ab Pinzettengriff:</text>
      {[0, 1, 2].map(i => <circle key={i} cx={136 + i * 12} cy={44} r={4.5} fill="#4E6B3A" {...S} />)}
      <text x="130" y="60" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">kleine weiche Stücke</text>
      <Scale x={14} y={88} />
    </svg>) },
  apple: { title: 'Apfel: nie roh in Stücken', food: 'apfel', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Rohe Apfelspalten sind ungeeignet; gedünstete Spalten oder fein geriebener Apfel sind geeignet.">
      <path d="M14 34 C 20 20 50 16 66 22 L 66 30 C 50 26 26 30 18 40 Z" fill="#EDE0B8" {...S} /><path d="M14 34 L 18 40" {...S} /><Mark x={10} y={14} ok={false} />
      <text x="12" y="56" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Roh, hart, in Spalten</text>
      <path d="M120 34 C 126 22 156 18 172 24 L 172 34 C 156 30 132 32 124 42 Z" fill="#E8D7A8" {...S} /><Mark x={116} y={14} ok />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${182 + (i % 5) * 6} ${22 + Math.floor(i / 5) * 10} l4 2`} stroke="#C9B07A" strokeWidth="1.6" strokeLinecap="round" />)}
      <text x="118" y="56" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Gedünstet (Druck-Test)</text><text x="118" y="65" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">oder fein gerieben</text>
      <Scale x={14} y={88} />
    </svg>) },
  meat: { title: 'Fleisch: groß, zart oder länglich geformt', food: 'rind', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 110" role="img" aria-label="Geeignet: breiter Fleischstreifen und längliche Kofta-Sticks. Ungeeignet: kleine zähe Würfel und kleine runde Bällchen.">
      <rect x="14" y="16" width="60" height="16" rx="5" fill="#9A4A3E" {...S} /><path d="M20 22 L 68 22 M22 27 L 66 27" stroke="#C98A7A" strokeWidth="1" /><Mark x={10} y={12} ok />
      <rect x="14" y="40" width="65" height="15" rx="7.5" fill="#8E5A44" {...S} />
      <text x="14" y="68" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Streifen / Kofta 6–7 cm, saftig</text>
      {[0, 1, 2, 3].map(i => <rect key={i} x={132 + i * 13} y={22} width={8} height={8} rx={1} fill="#9A4A3E" {...S} />)}
      {[0, 1, 2].map(i => <circle key={i} cx={138 + i * 16} cy={46} r={6} fill="#8E5A44" {...S} />)}<Mark x={126} y={12} ok={false} />
      <text x="128" y="68" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Zähe Würfel · Bällchen</text>
      <Scale x={14} y={96} />
    </svg>) },
  spread: { title: 'Nussmus: hauchdünn statt Klecks', food: 'erdnuss', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Nussmus nie als Klecks vom Löffel und keine ganzen Nüsse; hauchdünn auf einen Toaststreifen gestrichen oder verdünnt im Brei.">
      <path d="M14 30 C 20 22 40 22 46 30 C 44 36 16 36 14 30 Z" fill="var(--raised)" {...S} /><path d="M46 30 L 66 26" {...S} /><path d="M24 26 C 24 18 36 18 36 26 Z" fill="#B8844A" {...S} />
      {[0, 1].map(i => <ellipse key={i} cx={22 + i * 14} cy={48} rx={6} ry={4} fill="#C9925A" {...S} />)}<Mark x={10} y={14} ok={false} />
      <text x="12" y="66" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Klecks pur · ganze Nüsse</text>
      <rect x="124" y="22" width="60" height="18" rx="2" fill="#E8D0A0" {...S} /><rect x="126" y="24" width="56" height="4" rx="1" fill="#B8844A" opacity=".85" /><Mark x={120} y={14} ok />
      <text x="122" y="56" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Hauchdünn auf Toaststreifen</text>
      <text x="122" y="65" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">oder verdünnt in Brei</text>
      <Scale x={12} y={88} />
    </svg>) },
  bread: { title: 'Brot: getoastet, ohne Rinde, in Streifen', food: 'sauerteigbrot', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Frisches weiches Brot kann verklumpen; leicht getoastete Streifen ohne Rinde sind geeignet.">
      <path d="M14 46 C 10 24 64 20 62 46 L 62 62 L 14 62 Z" fill="#B8844A" {...S} /><path d="M18 46 C 16 30 58 28 58 46 L 58 58 L 18 58 Z" fill="#F0E0C0" stroke="none" /><Mark x={10} y={16} ok={false} />
      <text x="12" y="76" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Ganze Scheibe mit Rinde</text>
      {[0, 1, 2].map(i => <rect key={i} x={124} y={22 + i * 11} width={60} height={8} rx={1.5} fill="#E8C98A" {...S} />)}<Mark x={120} y={16} ok />
      <text x="122" y="70" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Toaststreifen ca. 6 × 2 cm</text>
      <Scale x={12} y={90} />
    </svg>) },
  egg: { title: 'Ei: hartgekocht geviertelt oder als Omelettstreifen', food: 'ei', stage: ['palmar', 'rechen', 'pinzette'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Hartgekochtes Ei längs geviertelt oder Omelett in zeigefingerdicken Streifen; nie weich oder roh.">
      {[0, 1].map(i => <g key={i} transform={`translate(${16 + i * 22} 18)`}><path d="M8 0 C 2 0 0 12 0 20 C 0 28 4 32 8 32 Z" fill="#F0E6D2" {...S} /><path d="M8 8 C 5 10 4 16 4 20 C 4 24 6 26 8 26 Z" fill="#E0A93A" /></g>)}<Mark x={12} y={12} ok />
      <rect x="80" y="20" width="60" height="14" rx="3" fill="#E8C24A" {...S} /><rect x="80" y="38" width="60" height="14" rx="3" fill="#E8C24A" {...S} />
      <text x="16" y="68" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Längs geviertelt · Omelett in Streifen – vollständig gegart</text>
      <Scale x={16} y={88} />
    </svg>) },
  banana: { title: 'Banane: mit Schalen-Griff', food: 'banane', stage: ['palmar'], draw: () => (
    <svg viewBox="0 0 220 100" role="img" aria-label="Halbe Banane, unteres Ende mit Schale als Griff, oberes Ende geschält.">
      <path d="M14 30 C 30 22 60 22 84 28 C 86 32 84 36 82 36 C 60 32 32 34 16 40 Z" fill="#F0E2A8" {...S} />
      <path d="M14 30 C 20 27 34 25 44 25 L 46 36 C 34 36 22 37 16 40 Z" fill="#E8D07A" {...S} /><path d="M44 25 L 52 18 M46 36 L 54 42" {...S} />
      <Mark x={10} y={16} ok /><text x="14" y="56" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">Halbe Banane: unten ca. 2 cm Schale als Griff,</text><text x="14" y="65" fontSize="7" fill="var(--fg)" fontFamily="var(--font-ui)">oben geschält zum Abbeißen</text>
      <Scale x={14} y={84} cm={8} />
    </svg>) }
};

// Faust-Check & Druck-Test
function FistCheck() {
  return (
    <svg viewBox="0 0 220 120" role="img" aria-label="Faust-Check: Die Babyfaust ist etwa 4 cm breit. Ein 6 cm langer Stick ragt oben und unten heraus.">
      <rect x="40" y="52" width="60" height="18" rx="4" fill="#C9754A" {...S} />
      <path d="M58 44 C 56 36 64 34 68 40 C 70 34 78 34 79 41 C 82 36 90 38 88 46 L 88 74 C 88 82 82 86 74 86 L 64 86 C 56 86 52 80 52 74 L 52 60 C 46 58 46 50 52 50 Z" fill="#E8C9B0" {...S} />
      <path d="M62 52 L 62 60 M70 50 L 70 60 M78 50 L 78 60" stroke={INK} strokeWidth="0.9" />
      <path d="M40 98 H 52 M88 98 H 100" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" /><path d="M52 98 H 88" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="2 2" />
      <text x="40" y="110" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">frei · Faust ca. 4 cm · frei</text>
      <text x="118" y="44" fontSize="8" fill="var(--fg)" fontFamily="var(--font-display)">Faust-Check</text>
      <text x="118" y="56" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Oben muss genug Essen</text>
      <text x="118" y="65" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">herausschauen, damit dein</text>
      <text x="118" y="74" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Baby abbeißen kann.</text>
    </svg>
  );
}
function PressTest() {
  return (
    <svg viewBox="0 0 220 110" role="img" aria-label="Druck-Test: Lässt sich das Stück zwischen Daumen und Zeigefinger mühelos zerdrücken, ist es weich genug.">
      <path d="M20 40 C 40 30 64 32 76 40 L 76 50 C 64 46 44 46 22 52 Z" fill="#E8C9B0" {...S} />
      <path d="M20 80 C 40 90 64 88 76 80 L 76 70 C 64 74 44 74 22 68 Z" fill="#E8C9B0" {...S} />
      <path d="M70 52 C 80 50 92 52 98 60 C 92 68 80 70 70 68 Z" fill="#C9754A" {...S} />
      <path d="M84 52 C 86 56 86 64 84 68" stroke={INK} strokeWidth="0.8" fill="none" />
      <text x="118" y="44" fontSize="8" fill="var(--fg)" fontFamily="var(--font-display)">Druck-Test</text>
      <text x="118" y="56" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Zwischen Daumen und</text>
      <text x="118" y="65" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Zeigefinger mühelos</text>
      <text x="118" y="74" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">zerdrückbar? Dann passt es.</text>
      <text x="20" y="102" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">Im Zweifel: lieber zu weich und zu groß als zu hart und zu klein.</text>
    </svg>
  );
}
function GraspFig({ id }) {
  const hand = '#E8C9B0';
  if (id === 'palmar') return (
    <svg viewBox="0 0 120 80" role="img" aria-label="Palmarer Griff: die ganze Hand umschließt einen langen Stick.">
      <rect x="18" y="34" width="84" height="14" rx="4" fill="#C9754A" {...S} />
      <path d="M40 30 C 40 22 48 22 50 28 C 52 22 60 22 61 29 C 64 24 72 26 70 34 L 70 54 C 70 62 64 66 56 66 L 48 66 C 42 66 36 60 36 54 L 36 40 C 30 38 30 30 36 30 Z" fill={hand} {...S} />
    </svg>);
  if (id === 'rechen') return (
    <svg viewBox="0 0 120 80" role="img" aria-label="Rechender Griff: die Finger ziehen Essen wie eine Harke heran.">
      <path d="M20 20 C 30 16 60 18 70 26 L 70 44 C 60 40 40 40 24 44 Z" fill={hand} {...S} />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${32 + i * 10} 42 C ${30 + i * 10} 52 ${34 + i * 10} 60 ${38 + i * 10} 62`} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".18" />)}
      {[0, 1, 2].map(i => <rect key={i} x={50 + i * 16} y={62} width={11} height={9} rx={2} fill="#C9754A" {...S} />)}
      <path d="M96 66 L 84 66" stroke={INK} strokeWidth="1" markerEnd="" /><path d="M86 63 L 83 66 L 86 69" fill="none" stroke={INK} strokeWidth="1" />
    </svg>);
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label="Pinzettengriff: Daumen und Zeigefinger greifen ein kleines Stück.">
      <path d="M20 30 C 40 18 70 20 84 34 C 88 40 84 44 78 42 C 70 38 62 38 56 42 Z" fill={hand} {...S} />
      <path d="M22 56 C 40 62 64 62 78 54 C 84 50 82 46 76 46 C 68 50 62 50 56 48 Z" fill={hand} {...S} />
      <rect x="80" y="40" width="10" height="10" rx="2.5" fill="#C9754A" {...S} />
      <text x="72" y="72" fontSize="6.5" fill="var(--muted)" fontFamily="var(--font-ui)">ca. 1–1,5 cm</text>
    </svg>);
}

export function CuttingGuide({ focus = null }) {
  const { state, nav } = useApp();
  const [g, setG] = useState(graspFor(state.child));
  const focusFig = focus ? Object.entries(FIGS).find(([, f]) => f.food === focus || (focus === 'karotte' && f.food === 'suesskartoffel')) : null;
  const figs = Object.entries(FIGS).filter(([, f]) => f.stage.includes(g));
  const grasp = GRASP.find(x => x.id === g);
  return (
    <>
      <TopBar title="Cutting Guide" back />
      <Screen>
        <div className="stack"><span className="eyebrow">Visual Cutting Guide</span><h1 className="h1">Größe, Form, <em>Textur</em></h1><p className="muted prose">Die Hand deines Babys bestimmt das Format. Alle Darstellungen sind maßstabsgetreu (Skala in cm) und von Hand gezeichnet – nicht generiert.</p></div>
        <Seg value={g} onChange={setG} options={GRASP.map(x => ({ id: x.id, name: x.name.replace(' Griff', '').replace('griff', '') }))} label="Griffentwicklung" />
        <section className="section">
          <div className="cut-figure" style={{ alignItems: 'center' }}><div style={{ width: '100%', maxWidth: 280 }}><GraspFig id={g} /></div></div>
          <h2 className="h2">{grasp.name}</h2>
          <span className="eyebrow">{grasp.sub}</span>
          <p className="prose">{grasp.text}</p>
          <p className="prose"><b>Format:</b> {grasp.format}</p>
        </section>
        {focusFig && focusFig[1].stage.includes(g) === false && (
          <section className="section"><span className="eyebrow">Gesucht: {FOOD_MAP[focus]?.name}</span><div className="cut-figure"><div className="h3">{focusFig[1].title}</div>{focusFig[1].draw()}</div></section>
        )}
        <div className="grid2" style={{ gridTemplateColumns: '1fr' }}>
          {figs.sort(([a], [b]) => (focusFig && a === focusFig[0] ? -1 : focusFig && b === focusFig[0] ? 1 : 0)).map(([k, f]) => (
            <figure key={k} className="cut-figure" style={{ margin: 0 }}>
              <figcaption className="between"><span className="h3">{f.title}</span><button className="textbtn small" onClick={() => nav.push('food', { id: f.food })}>{FOOD_MAP[f.food].name}</button></figcaption>
              {f.draw()}
            </figure>
          ))}
        </div>
        <section className="section">
          <h2 className="h2">Die zwei Checks</h2>
          <div className="cut-figure"><FistCheck /></div>
          <div className="cut-figure"><PressTest /></div>
        </section>
        <section className="section">
          <h2 className="h2">Textur-Regeln</h2>
          <div className="list">
            {[['Hartes Gemüse & Obst', 'Karotte, Apfel, Pastinake: nie roh – dämpfen oder backen, bis butterweich.'], ['Weiches Rohes', 'Gurke (geschält), reife Melone, Avocado, Banane: roh als dicke Sticks.'], ['Faseriges', 'Staudensellerie, grüne Bohnen: sehr weich garen oder anfangs meiden.'], ['Steine, Kerne, Gräten', 'Restlos entfernen – auch bei Kirschen, Pfirsichen, Fisch.'], ['Klebriges', 'Nussmus, Tahini, frisches weiches Brot: verdünnen, dünn streichen, toasten.'], ['Tabu im 1. Jahr', 'Ganze Nüsse, Popcorn, harte Bonbons, ganze Würstchen, Eiswürfel.']].map(([t, d]) => <div key={t} className="row" style={{ alignItems: 'flex-start' }}><Icon name="knife" size={18} /><div className="grow"><div className="title">{t}</div><div className="sub">{d}</div></div></div>)}
          </div>
        </section>
        <div className="inline"><Evidence ev="hb" /><Evidence ev="leit" /></div>
        <Sources pages={[12, 17, 18, 19, 88, 109]} src={['ERC', 'BLISS']} />
      </Screen>
    </>
  );
}
