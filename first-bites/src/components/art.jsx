import React from 'react';

// Botanische Linien-Illustrationen. Jede Form ist im 100×100-Raster gezeichnet,
// mit feiner Kontur (Espresso bzw. im Dark Mode Oat Milk) und gedeckten Lebensmittelfarben.
const L = { stroke: 'var(--art-line)', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const HL = { fill: 'none', stroke: 'rgba(255,255,255,.55)', strokeWidth: 1.6, strokeLinecap: 'round' };
const leaf = (x, y, r, c, rot = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M0 0 C 6 -6 16 -6 22 0 C 16 6 6 6 0 0 Z" fill={c} {...L} />
    <path d="M2 0 L 19 0" fill="none" {...L} strokeWidth={0.8} />
  </g>
);

export function shape(kind, col = ['#B97D65', '#737E60']) {
  const [a, b] = col;
  switch (kind) {
    case 'apple': return <g><path d="M50 32 C 38 22 20 28 22 50 C 24 70 36 82 50 78 C 64 82 76 70 78 50 C 80 28 62 22 50 32 Z" fill={a} {...L} /><path d="M50 32 C 50 26 52 20 56 16" fill="none" {...L} />{leaf(55, 22, 1, b, -25)}<path d="M33 44 C 32 52 34 58 37 62" {...HL} /></g>;
    case 'pear': return <g><path d="M50 22 C 42 22 42 36 40 42 C 30 50 26 64 32 74 C 40 84 60 84 68 74 C 74 64 70 50 60 42 C 58 36 58 22 50 22 Z" fill={a} {...L} /><path d="M50 22 L 52 12" fill="none" {...L} />{leaf(52, 16, 1, b, -20)}<path d="M38 58 C 37 64 39 70 42 73" {...HL} /></g>;
    case 'round': return <g><circle cx="50" cy="54" r="26" fill={a} {...L} /><path d="M50 28 C 50 24 51 20 53 17" fill="none" {...L} />{leaf(52, 22, 1, b, -30)}<path d="M33 48 C 32 55 34 62 38 66" {...HL} /></g>;
    case 'long': return <g transform="rotate(-35 50 50)"><path d="M50 18 C 60 18 61 30 60 44 C 58 62 54 78 50 88 C 46 78 42 62 40 44 C 39 30 40 18 50 18 Z" fill={a} {...L} /><path d="M44 36 L 50 37 M45 52 L 52 53 M46 66 L 51 67" fill="none" {...L} strokeWidth={0.8} /><path d="M50 18 C 46 8 40 6 36 4 M50 18 C 50 8 52 4 54 2 M50 18 C 56 10 62 8 66 8" fill="none" stroke={b} strokeWidth={2} strokeLinecap="round" /></g>;
    case 'banana': return <g><path d="M24 30 C 22 54 40 76 74 74 C 78 73 80 70 76 68 C 50 66 36 52 32 30 C 31 26 25 26 24 30 Z" fill={a} {...L} /><path d="M24 30 L 22 24 L 28 23 L 30 28" fill={b} {...L} /><path d="M34 44 C 40 56 50 64 62 68" fill="none" {...L} strokeWidth={0.8} /></g>;
    case 'squash': return <g><path d="M50 30 C 30 26 16 40 20 58 C 24 74 40 80 50 76 C 60 80 76 74 80 58 C 84 40 70 26 50 30 Z" fill={a} {...L} /><path d="M50 30 C 42 44 42 64 50 76 M50 30 C 58 44 58 64 50 76 M36 32 C 28 46 30 64 38 76 M64 32 C 72 46 70 64 62 76" fill="none" {...L} strokeWidth={0.8} /><path d="M50 30 C 49 24 50 20 54 16" fill="none" stroke={b} strokeWidth={3} strokeLinecap="round" /></g>;
    case 'floret': return <g><path d="M44 58 L 42 84 L 58 84 L 56 58 Z" fill={b} {...L} />{[[34, 46, 12], [50, 38, 14], [66, 46, 12], [42, 56, 10], [58, 56, 10]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={a} {...L} />)}{[[46, 34], [56, 42], [36, 50], [64, 50]].map(([x, y], i) => <circle key={'d' + i} cx={x} cy={y} r={1.4} fill="var(--art-line)" opacity=".35" />)}</g>;
    case 'leaf': return <g><path d="M30 80 C 20 50 34 22 66 18 C 76 42 66 72 30 80 Z" fill={a} {...L} /><path d="M30 80 C 42 60 52 40 64 22 M42 60 L 34 52 M48 50 L 58 52 M52 42 L 46 34 M44 56 L 54 60" fill="none" {...L} strokeWidth={0.9} /><path d="M30 80 L 24 88" fill="none" stroke={b} strokeWidth={2.5} strokeLinecap="round" /></g>;
    case 'herb': return <g><path d="M50 88 C 50 64 48 40 52 14" fill="none" {...L} />{[[50, 74, -150], [50, 62, -30], [49, 50, -150], [50, 40, -35], [51, 28, -145], [52, 20, -40]].map(([x, y, r], i) => <g key={i}>{leaf(x, y, 1, i % 2 ? a : b, r)}</g>)}</g>;
    case 'pod': return <g transform="rotate(-20 50 50)"><path d="M18 52 C 30 34 70 34 84 46 C 70 62 30 66 18 52 Z" fill={b} {...L} />{[32, 44, 56, 68].map(x => <circle key={x} cx={x} cy={49} r={5.5} fill={a} {...L} />)}<path d="M84 46 C 88 42 90 38 92 34" fill="none" {...L} /></g>;
    case 'bulb': return <g><path d="M30 60 C 30 44 40 38 50 38 C 60 38 70 44 70 60 C 70 74 60 82 50 82 C 40 82 30 74 30 60 Z" fill={a} {...L} /><path d="M42 40 L 38 14 M50 38 L 50 10 M58 40 L 62 14" fill="none" stroke={b} strokeWidth={3} strokeLinecap="round" /><path d="M40 52 C 44 60 44 70 42 78 M60 52 C 56 60 56 70 58 78" fill="none" {...L} strokeWidth={0.8} /></g>;
    case 'root': return <g><circle cx="50" cy="56" r="22" fill={a} {...L} /><path d="M50 78 C 50 84 48 88 46 92" fill="none" {...L} /><path d="M46 34 C 40 22 34 18 28 16 M50 34 L 50 12 M54 34 C 60 22 66 18 72 16" fill="none" stroke={b} strokeWidth={2.6} strokeLinecap="round" /><path d="M36 50 C 35 56 37 62 40 66" {...HL} /></g>;
    case 'pepper': return <g><path d="M30 40 C 24 56 30 78 42 82 C 46 84 48 80 50 80 C 52 80 54 84 58 82 C 70 78 76 56 70 40 C 64 32 36 32 30 40 Z" fill={a} {...L} /><path d="M50 34 L 50 24 C 52 20 56 18 60 18" fill="none" stroke={b} strokeWidth={3} strokeLinecap="round" /><path d="M50 40 C 48 56 48 70 50 80" fill="none" {...L} strokeWidth={0.8} /><path d="M37 48 C 35 56 36 64 39 70" {...HL} /></g>;
    case 'mushroom': return <g><path d="M20 52 C 20 30 80 30 80 52 C 70 56 30 56 20 52 Z" fill={a} {...L} /><path d="M40 54 L 38 80 C 44 84 56 84 62 80 L 60 54" fill={b} {...L} /><path d="M32 44 C 38 38 46 36 52 36" {...HL} /></g>;
    case 'avocado': return <g><path d="M50 16 C 36 16 30 36 28 50 C 24 72 36 86 50 86 C 64 86 76 72 72 50 C 70 36 64 16 50 16 Z" fill={b} {...L} /><path d="M50 22 C 40 22 36 38 34 52 C 32 70 40 80 50 80 C 60 80 68 70 66 52 C 64 38 60 22 50 22 Z" fill="#D9D9A0" stroke="none" /><circle cx="50" cy="60" r="12" fill="#8A5A3A" {...L} /><path d="M45 55 C 46 52 48 51 50 51" {...HL} /></g>;
    case 'berry': return <g>{[[40, 58], [60, 58], [50, 42], [50, 70]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill={a} {...L} /><path d={`M${x - 2} ${y - 9} l 2 2 l 2 -2`} fill="none" {...L} strokeWidth={0.8} /></g>)}{leaf(58, 30, 1, b, -40)}</g>;
    case 'strawberry': return <g><path d="M30 40 C 30 64 44 84 50 84 C 56 84 70 64 70 40 C 62 34 38 34 30 40 Z" fill={a} {...L} /><path d="M32 38 L 40 30 L 44 38 L 50 28 L 56 38 L 60 30 L 68 38 Z" fill={b} {...L} />{[[40, 50], [50, 48], [60, 50], [44, 62], [56, 62], [50, 72]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={1.2} ry={2} fill="#F3E39A" />)}</g>;
    case 'kiwi': return <g><circle cx="50" cy="52" r="28" fill={b} {...L} /><circle cx="50" cy="52" r="23" fill={a} stroke="none" /><circle cx="50" cy="52" r="7" fill="#EDE6C0" />{Array.from({ length: 14 }, (_, i) => { const t = (i / 14) * Math.PI * 2; return <ellipse key={i} cx={50 + Math.cos(t) * 12} cy={52 + Math.sin(t) * 12} rx={1} ry={2} transform={`rotate(${(t * 180) / Math.PI + 90} ${50 + Math.cos(t) * 12} ${52 + Math.sin(t) * 12})`} fill="#2E2A22" />; })}</g>;
    case 'melon': return <g><path d="M14 46 C 22 76 78 76 86 46 Z" fill={b} {...L} /><path d="M20 46 C 28 70 72 70 80 46 Z" fill={a} stroke="none" />{[36, 46, 56, 64].map((x, i) => <ellipse key={i} cx={x} cy={56 + (i % 2) * 4} rx={1.3} ry={2.2} fill="#2E2A22" />)}</g>;
    case 'citrus': return <g><circle cx="50" cy="52" r="28" fill={b} {...L} /><circle cx="50" cy="52" r="24" fill={a} stroke="none" />{Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2; return <path key={i} d={`M50 52 L ${50 + Math.cos(t) * 23} ${52 + Math.sin(t) * 23}`} stroke={b} strokeWidth={1.6} />; })}<circle cx="50" cy="52" r="3" fill={b} /></g>;
    case 'grape': return <g>{[[40, 40], [52, 40], [64, 42], [46, 52], [58, 54], [52, 66], [40, 62]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={a} {...L} />)}<path d="M52 32 L 56 18" fill="none" {...L} />{leaf(56, 22, 1, b, -20)}</g>;
    case 'cherry': return <g><path d="M38 64 C 40 40 52 26 60 18 M64 62 C 62 40 60 28 60 18" fill="none" {...L} /><circle cx="38" cy="66" r="12" fill={a} {...L} /><circle cx="64" cy="64" r="12" fill={a} {...L} />{leaf(60, 18, 1, b, -10)}<path d="M32 62 C 32 66 34 69 36 70" {...HL} /></g>;
    case 'meat': return <g><path d="M22 50 C 20 32 44 22 62 28 C 80 34 84 54 74 66 C 64 78 40 80 30 70 C 26 66 24 58 22 50 Z" fill={a} {...L} /><path d="M30 44 C 40 40 50 44 56 52 M42 62 C 50 58 58 60 66 56" fill="none" stroke={b} strokeWidth={2.4} strokeLinecap="round" opacity=".8" /><path d="M62 28 C 72 30 80 38 82 48" fill="none" stroke="#F0DCC8" strokeWidth={3} strokeLinecap="round" /></g>;
    case 'drumstick': return <g><path d="M56 22 C 76 20 86 40 74 54 C 66 64 54 62 48 58 L 36 70 C 38 76 32 82 26 78 C 20 80 16 74 22 70 C 18 64 26 60 30 64 L 42 52 C 38 44 40 24 56 22 Z" fill={a} {...L} /><path d="M58 30 C 66 30 72 36 72 42" {...HL} /><path d="M36 70 L 42 52" fill="none" stroke={b} strokeWidth={1} /></g>;
    case 'fish': return <g><path d="M14 52 C 28 32 62 30 78 50 C 62 70 28 72 14 52 Z" fill={a} {...L} /><path d="M78 50 L 92 38 L 90 52 L 92 66 Z" fill={a} {...L} /><circle cx="28" cy="49" r="2.4" fill="var(--art-line)" /><path d="M38 40 C 42 48 42 56 38 64" fill="none" {...L} strokeWidth={0.8} /><path d="M46 46 C 54 44 62 46 68 50" fill="none" stroke={b} strokeWidth={1.4} strokeLinecap="round" /></g>;
    case 'shrimp': return <g><path d="M66 26 C 84 34 84 64 64 74 C 50 80 36 74 32 64 L 44 60 C 48 66 56 66 62 62 C 72 54 70 40 60 36 Z" fill={a} {...L} /><path d="M32 64 L 18 70 L 24 60 L 18 52 Z" fill={a} {...L} /><path d="M70 40 L 64 46 M72 52 L 64 54 M66 62 L 60 60" fill="none" {...L} strokeWidth={0.9} /><path d="M66 26 C 60 18 50 16 42 18" fill="none" {...L} strokeWidth={0.9} /></g>;
    case 'shell': return <g><path d="M50 18 C 34 30 28 52 34 72 C 40 84 60 84 66 72 C 72 52 66 30 50 18 Z" fill={a} {...L} /><path d="M50 18 C 44 36 44 60 50 82 M50 18 C 56 36 56 60 50 82" fill="none" stroke={b} strokeWidth={1.2} /></g>;
    case 'egg': return <g><path d="M50 18 C 32 18 24 46 26 60 C 28 76 38 84 50 84 C 62 84 72 76 74 60 C 76 46 68 18 50 18 Z" fill={a} {...L} /><circle cx="50" cy="60" r="13" fill={b} {...L} /><path d="M36 42 C 36 48 37 54 39 58" {...HL} /></g>;
    case 'grain': return <g><path d="M50 90 C 50 70 50 40 50 14" fill="none" {...L} />{Array.from({ length: 6 }, (_, i) => <g key={i}><ellipse cx={43} cy={24 + i * 9} rx={5} ry={7} transform={`rotate(-30 43 ${24 + i * 9})`} fill={a} {...L} /><ellipse cx={57} cy={24 + i * 9} rx={5} ry={7} transform={`rotate(30 57 ${24 + i * 9})`} fill={a} {...L} /></g>)}<ellipse cx="50" cy="16" rx="4" ry="7" fill={b} {...L} /></g>;
    case 'pasta': return <g transform="rotate(-25 50 50)"><path d="M22 44 C 30 36 38 36 44 44 C 50 52 58 52 64 44 C 70 36 78 36 82 44 L 82 58 C 78 50 70 50 64 58 C 58 66 50 66 44 58 C 38 50 30 50 22 58 Z" fill={a} {...L} /><path d="M33 40 C 36 50 36 56 33 62 M54 50 C 56 56 56 60 54 64 M73 40 C 76 48 76 54 73 60" fill="none" stroke={b} strokeWidth={1} /></g>;
    case 'bread': return <g><path d="M22 46 C 18 30 36 22 50 28 C 64 22 82 30 78 46 L 76 80 L 24 80 Z" fill={a} {...L} /><path d="M28 48 C 26 36 38 32 50 36 C 62 32 74 36 72 48 L 71 75 L 29 75 Z" fill={b} stroke="none" />{[[40, 50], [56, 56], [46, 64], [62, 68], [36, 66]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={2} ry={1.4} fill={a} opacity=".5" />)}</g>;
    case 'legume': return <g>{[[34, 62], [46, 58], [58, 60], [70, 64], [40, 72], [52, 70], [64, 74], [46, 48], [58, 48], [52, 38]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={7} ry={5.5} transform={`rotate(${i * 37} ${x} ${y})`} fill={i % 3 ? a : b} {...L} />)}</g>;
    case 'block': return <g><path d="M24 40 L 50 28 L 78 40 L 52 52 Z" fill={b} {...L} /><path d="M24 40 L 24 68 L 52 80 L 52 52 Z" fill={a} {...L} /><path d="M52 52 L 78 40 L 78 68 L 52 80 Z" fill={a} {...L} opacity=".85" /></g>;
    case 'nut': return <g><path d="M50 16 C 30 28 28 66 50 84 C 72 66 70 28 50 16 Z" fill={a} {...L} /><path d="M50 22 C 44 40 44 62 50 78" fill="none" stroke={b} strokeWidth={1} /><path d="M40 34 C 38 44 38 54 40 62" {...HL} /></g>;
    case 'coconut': return <g><path d="M18 52 C 18 30 82 30 82 52 C 82 76 18 76 18 52 Z" fill={b} {...L} /><ellipse cx="50" cy="48" rx="28" ry="16" fill={a} {...L} /><ellipse cx="50" cy="48" rx="20" ry="10" fill="#FFFDF5" stroke="none" opacity=".7" /></g>;
    case 'seed': return <g>{[[30, 40], [44, 34], [58, 38], [70, 46], [36, 54], [50, 50], [64, 58], [42, 66], [56, 70], [28, 66], [72, 70], [50, 82]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4.6} ry={3} transform={`rotate(${i * 47} ${x} ${y})`} fill={i % 2 ? a : b} {...L} strokeWidth={1} />)}</g>;
    case 'jar': return <g><path d="M30 34 L 70 34 L 72 78 C 72 84 28 84 28 78 Z" fill={a} {...L} /><rect x="28" y="24" width="44" height="10" rx="3" fill={b} {...L} /><path d="M36 44 C 35 54 35 64 36 72" {...HL} /><path d="M40 58 L 60 58" stroke={b} strokeWidth={1} /></g>;
    case 'butter': return <g><ellipse cx="50" cy="70" rx="34" ry="9" fill="var(--raised)" {...L} /><path d="M28 48 L 62 40 L 74 50 L 74 64 L 40 72 L 28 62 Z" fill={a} {...L} /><path d="M28 48 L 40 58 L 74 50 M40 58 L 40 72" fill="none" {...L} /><path d="M34 52 L 38 56" {...HL} /></g>;
    case 'cheese': return <g><path d="M20 66 L 78 40 L 80 70 L 22 82 Z" fill={a} {...L} /><path d="M20 66 L 78 40 L 62 34 Z" fill={b} {...L} /><circle cx="46" cy="66" r="4" fill={b} /><circle cx="64" cy="62" r="3" fill={b} /></g>;
    case 'drop': return <g><path d="M50 16 C 40 34 28 48 28 62 C 28 76 38 84 50 84 C 62 84 72 76 72 62 C 72 48 60 34 50 16 Z" fill={a} {...L} /><path d="M40 58 C 39 66 42 72 46 75" {...HL} /><path d="M50 30 C 52 34 54 38 56 40" fill="none" stroke={b} strokeWidth={1.2} /></g>;
    default: return <g><circle cx="50" cy="52" r="26" fill={a} {...L} /></g>;
  }
}

export function FoodArt({ food, size = 64, rounded = 14, locked = false, label }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="art" style={{ borderRadius: rounded, width: size === '100%' ? '100%' : size, height: size === '100%' ? 'auto' : size }} role="img" aria-label={label || food?.name || 'Lebensmittel'}>
      <rect width="100" height="100" fill="var(--art-bg)" />
      <circle cx="50" cy="56" r="34" fill="var(--tint)" opacity=".45" />
      <g opacity={locked ? 0.25 : 1} style={locked ? { filter: 'grayscale(1)' } : undefined}>{shape(food?.shape, food?.col)}</g>
    </svg>
  );
}

// Keramikteller auf Leinen – Komposition aus den Hauptzutaten eines Rezepts
export function PlateArt({ foods = [], seed = 0, ratio = '4/3', label }) {
  const pick = foods.slice(0, 3);
  const pos = pick.length === 1 ? [[100, 75, 0.7]] : pick.length === 2 ? [[80, 70, 0.52], [122, 84, 0.5]] : [[76, 64, 0.46], [124, 66, 0.44], [100, 96, 0.44]];
  const linen = [];
  for (let i = 0; i < 16; i++) linen.push(<path key={i} d={`M0 ${i * 10 + 2} L 200 ${i * 10 + 2 + ((seed + i) % 3)}`} stroke="var(--line)" strokeWidth="0.6" />);
  return (
    <svg viewBox="0 0 200 150" className="art" style={{ width: '100%', height: 'auto', aspectRatio: ratio }} role="img" aria-label={label || 'Rezeptillustration'}>
      <rect width="200" height="150" fill="var(--art-bg)" />
      {linen}
      <path d={`M${150 + (seed % 20)} 0 L 200 0 L 200 150 L ${170 + (seed % 15)} 150 Z`} fill="var(--tint)" opacity=".6" />
      <ellipse cx="102" cy="82" rx="66" ry="60" fill="rgba(64,55,47,.08)" />
      <circle cx="100" cy="78" r="64" fill="var(--raised)" stroke="var(--line-strong)" strokeWidth="1" />
      <circle cx="100" cy="78" r="50" fill="none" stroke="var(--line)" strokeWidth="1" />
      {pick.map((f, i) => (
        <g key={i} transform={`translate(${pos[i][0] - 50 * pos[i][2]} ${pos[i][1] - 50 * pos[i][2]}) scale(${pos[i][2]})`}>{shape(f.shape, f.col)}</g>
      ))}
      <path d="M176 28 L 182 120" stroke="var(--art-line)" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
      <ellipse cx="175" cy="24" rx="5" ry="8" fill="none" stroke="var(--art-line)" strokeWidth="1.2" opacity=".55" />
    </svg>
  );
}
