import React, { useContext, useEffect, useRef, useState } from 'react';
import { EVIDENCE, SOURCES } from '../data/knowledge.js';

export const AppCtx = React.createContext(null);
export const useApp = () => useContext(AppCtx);

// ——— Icons (1.5px Linie, 24er Raster) ———
const P = {
  today: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
  planner: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  explore: <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  journal: <><path d="M6 4h11a1.5 1.5 0 0 1 1.5 1.5v14H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z" /><path d="M5 17.5A2 2 0 0 1 7 15.5h11.5M9 8h6" /></>,
  profile: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" /></>,
  shield: <><path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z" /><path d="M12 9v4M12 16h.01" /></>,
  back: <path d="m14.5 5-7 7 7 7" />,
  chev: <path d="m9.5 5 7 7-7 7" />,
  down: <path d="m5 9.5 7 7 7-7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
  heart: <path d="M12 19.5s-7-4.3-7-9.5A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5z" />,
  cart: <><path d="M3.5 4.5h2.2l2 11h10.3l1.8-8H7" /><circle cx="9.5" cy="19" r="1.3" /><circle cx="16.5" cy="19" r="1.3" /></>,
  box: <><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" /><path d="M4 8.5 12 13l8-4.5M12 13v7" /></>,
  swap: <path d="M7 7h11l-3-3M17 17H6l3 3" />,
  trash: <path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7" />,
  move: <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" />,
  share: <><path d="M12 15V4M8 8l4-4 4 4" /><path d="M5 12v7.5h14V12" /></>,
  copy: <><rect x="8" y="8" width="11.5" height="11.5" rx="2" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></>,
  print: <><path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5V10.5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2" /><path d="M7 14h10v6H7z" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  alert: <><path d="M12 4 2.8 19.5h18.4z" /><path d="M12 10v4M12 17h.01" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14z" /><path d="M5 19 13 11" /></>,
  drop: <path d="M12 3.5c-3 4.4-6 7.6-6 11a6 6 0 0 0 12 0c0-3.4-3-6.6-6-11z" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  flame: <path d="M12 3.5c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z" />,
  snow: <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  sprout: <><path d="M12 20v-8" /><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 10c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5z" /></>,
  chair: <path d="M7 3.5v9h10v-9M5 12.5h14M7 12.5 6 20.5M17 12.5l1 8M8 16.5h8" />,
  wave: <path d="M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />,
  knife: <><path d="M4 20 16.5 7.5a2.5 2.5 0 0 1 3.5 3.5L8 20z" /><path d="M13 11l3 3" /></>,
  ban: <><circle cx="12" cy="12" r="8.5" /><path d="m6 6 12 12" /></>,
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  bell: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  download: <><path d="M12 4v11M8 11l4 4 4-4" /><path d="M5 19.5h14" /></>,
  upload: <><path d="M12 15V4M8 8l4-4 4 4" /><path d="M5 19.5h14" /></>,
  edit: <><path d="M4.5 19.5 5 15.5 15.5 5l3.5 3.5L8.5 19z" /><path d="m13.5 7 3.5 3.5" /></>,
  book: <><path d="M4 5.5C6.5 4 9.5 4 12 5.5v14c-2.5-1.5-5.5-1.5-8 0z" /><path d="M20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z" /></>,
  grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></>,
  sparkle: <path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2" />,
  refresh: <><path d="M19.5 8.5A8 8 0 0 0 5 9M4.5 15.5A8 8 0 0 0 19 15" /><path d="M19.5 4v4.5H15M4.5 20v-4.5H9" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />,
  scale: <path d="M4 18h16M6 18V9M10 18v-5M14 18V7M18 18v-8" />,
  more: <><circle cx="6" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></>
};
export function Icon({ name, size = 20, stroke = 1.6, style }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{P[name] || null}</svg>;
}

// ——— Topbar ———
export function TopBar({ title, back = false, right = null, brand = false }) {
  const { nav } = useApp();
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 4); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);
  return (
    <header className={'topbar no-print' + (scrolled ? ' scrolled' : '')} ref={ref}>
      {back && <button className="iconbtn" onClick={nav.back} aria-label="Zurück"><Icon name="back" /></button>}
      {brand ? <div className="brandmark"><b>FIRST BITES</b><span>Discover. Nourish. Grow.</span></div> : <div className="t">{title}</div>}
      {right}
      <button className="sos" onClick={() => nav.push('safety')} aria-label="Safety Center öffnen"><Icon name="shield" size={16} stroke={1.8} />SAFETY</button>
    </header>
  );
}

export function Screen({ children, className = '' }) {
  const { navDir } = useApp();
  return <main className={'screen ' + (navDir === 'back' ? 'back-anim ' : '') + className}>{children}</main>;
}

// ——— Sheet ———
export function Sheet({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const on = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', on);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', on); document.body.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="grab" />
        <div className="between"><h2 className="h2">{title}</h2><button className="iconbtn" onClick={onClose} aria-label="Schließen"><Icon name="close" /></button></div>
        {children}
        {footer}
      </div>
    </>
  );
}

// Zweistufige Bestätigung (der Viewer blendet confirm()-Dialoge aus)
export function ConfirmButton({ label, confirmLabel = 'Wirklich?', onConfirm, className = 'btn ghost small', icon }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);
  return <button className={className + (armed ? ' danger' : '')} onClick={() => (armed ? (setArmed(false), onConfirm()) : setArmed(true))}>{icon && <Icon name={icon} size={16} />}{armed ? confirmLabel : label}</button>;
}

export function Seg({ value, onChange, options, label }) {
  return <div className="seg" role="group" aria-label={label}>{options.map(o => <button key={o.id} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.name}</button>)}</div>;
}
export function Chips({ value, onChange, options, multi = false, scroll = false, label }) {
  const on = id => (multi ? value.includes(id) : value === id);
  const toggle = id => (multi ? onChange(on(id) ? value.filter(x => x !== id) : [...value, id]) : onChange(value === id ? null : id));
  return <div className={'chips' + (scroll ? ' scroll' : '')} role="group" aria-label={label}>{options.map(o => <button key={o.id} className="chip" aria-pressed={on(o.id)} onClick={() => toggle(o.id)}>{o.name}</button>)}</div>;
}
export function Toggle({ checked, onChange, label }) {
  return <button className="toggle" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} />;
}
export function Check({ checked, onChange, children, id }) {
  return (
    <label className="check" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="box">{checked && <Icon name="check" size={16} stroke={2.2} />}</span>
      <span style={{ flex: 1, minWidth: 0 }}>{children}</span>
    </label>
  );
}

export function Evidence({ ev }) {
  if (!ev || !EVIDENCE[ev]) return null;
  return <span className={'tag ev-' + ev} title={EVIDENCE[ev].long}>{EVIDENCE[ev].label}</span>;
}
export function Sources({ pages = [], src = [], extra }) {
  if (!pages.length && !src.length && !extra) return null;
  return (
    <div className="src">
      <b>Quellen</b>{' · '}
      {pages.length > 0 && <>Handbuch S. {pages.join(', ')}{src.length ? ' · ' : ''}</>}
      {src.map((k, i) => <span key={k} title={SOURCES[k]}>{k === 'NGIL' ? 'Netzwerk Gesund ins Leben' : k === 'BFR' ? 'BfR' : k === 'S3' ? 'S3-LL Allergieprävention' : k === 'NUTRDB' ? 'BLS/USDA' : k}{i < src.length - 1 ? ', ' : ''}</span>)}
      {extra && <> · {extra}</>}
    </div>
  );
}

export function Empty({ icon = 'leaf', title, text, action }) {
  return <div className="empty"><Icon name={icon} size={30} stroke={1.3} /><div className="h3" style={{ color: 'var(--fg)' }}>{title}</div>{text && <p className="small prose">{text}</p>}{action}</div>;
}

export function NutrientDots({ level }) {
  return <i>{[1, 2].map(n => <b key={n} className={level >= n ? 'on' : ''} />)}</i>;
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
    } catch (e2) { return false; }
  }
}
export const isFramed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
