import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { AppCtx, Icon } from './components/ui.jsx';
import { reducer, emptyState, loadLocal, saveLocal, migrate } from './lib/store.js';
import { allergenStatus } from './lib/logic.js';
import { ALLERGENS } from './data/knowledge.js';
import { Onboarding } from './screens/Onboarding.jsx';
import { Today } from './screens/Today.jsx';
import { Planner } from './screens/Planner.jsx';
import { Explore, Recipes, RecipeDetail, Foods, FoodDetail } from './screens/Explore.jsx';
import { CuttingGuide } from './screens/Cutting.jsx';
import { NutrientAtlas, NutrientDetail } from './screens/Nutrients.jsx';
import { Journal, FirstFoods, Allergens, AllergenDetail, GutJournal } from './screens/Journal.jsx';
import { Profile, Backup, Sources as SourcesScreen, Readiness } from './screens/Profile.jsx';
import { Shopping, Pantry } from './screens/Kitchen.jsx';
import { Safety } from './screens/Safety.jsx';

const TABS = [
  { id: 'today', name: 'Today', icon: 'today' },
  { id: 'planner', name: 'Planner', icon: 'planner' },
  { id: 'explore', name: 'Explore', icon: 'explore' },
  { id: 'journal', name: 'Journal', icon: 'journal' },
  { id: 'profile', name: 'Profile', icon: 'profile' }
];
const SCREENS = {
  today: Today, planner: Planner, explore: Explore, journal: Journal, profile: Profile,
  recipes: Recipes, recipe: RecipeDetail, foods: Foods, food: FoodDetail, cutting: CuttingGuide,
  nutrients: NutrientAtlas, nutrient: NutrientDetail, firstfoods: FirstFoods, allergens: Allergens, allergen: AllergenDetail,
  gut: GutJournal, shopping: Shopping, pantry: Pantry, safety: Safety, backup: Backup, sources: SourcesScreen, readiness: Readiness
};

function initialTab() { const h = (location.hash || '').replace('#', ''); return TABS.some(t => t.id === h) ? h : 'today'; }
const hostTheme = document.documentElement.getAttribute('data-theme');

function App() {
  const [state, dispatch] = useReducer(reducer, null, () => loadLocal() || emptyState());
  const [nav, setNav] = useState(() => ({ tab: initialTab(), stacks: Object.fromEntries(TABS.map(t => [t.id, [{ s: t.id }]])) }));
  const [navDir, setNavDir] = useState('fwd');
  const [toastMsg, setToast] = useState(null);
  const [caps, setCaps] = useState({ db: null, uid: null, downloads: null, cloudStatus: 'off' });
  const toastTimer = useRef(null);

  const toast = useCallback(msg => { setToast(msg); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(null), 2600); }, []);

  // ——— Navigation ———
  const api = useMemo(() => ({
    push: (s, p = {}) => { setNavDir('fwd'); setNav(n => ({ ...n, stacks: { ...n.stacks, [n.tab]: [...n.stacks[n.tab], { s, p }] } })); window.scrollTo(0, 0); },
    back: () => { setNavDir('back'); setNav(n => ({ ...n, stacks: { ...n.stacks, [n.tab]: n.stacks[n.tab].length > 1 ? n.stacks[n.tab].slice(0, -1) : n.stacks[n.tab] } })); window.scrollTo(0, 0); },
    tab: id => { setNavDir('fwd'); setNav(n => ({ tab: id, stacks: n.tab === id ? { ...n.stacks, [id]: [{ s: id }] } : n.stacks })); window.scrollTo(0, 0); try { history.replaceState(null, '', '#' + id); } catch (e) { /* Hash nicht setzbar */ } },
    go: (tab, s, p = {}) => { setNavDir('fwd'); setNav(n => ({ tab, stacks: { ...n.stacks, [tab]: [{ s: tab }, ...(s && s !== tab ? [{ s, p }] : [])] } })); window.scrollTo(0, 0); }
  }), []);
  useEffect(() => { const on = () => { const h = initialTab(); setNav(n => (n.tab === h ? n : { ...n, tab: h })); }; window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on); }, []);

  // ——— Theme ———
  useEffect(() => {
    const t = state.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else if (hostTheme) document.documentElement.setAttribute('data-theme', hostTheme);
    else document.documentElement.removeAttribute('data-theme');
  }, [state.settings.theme]);

  // ——— Persistenz lokal ———
  const saveT = useRef(null);
  useEffect(() => { clearTimeout(saveT.current); saveT.current = setTimeout(() => saveLocal(state), 300); }, [state]);

  // ——— Optionale Fähigkeiten des Artifact-Viewers (Cloud-Sicherung, Datei-Download) ———
  useEffect(() => {
    let alive = true;
    const c = window.claude;
    if (!c || typeof c.use !== 'function') return;
    Promise.all([c.use('db').catch(() => null), c.use('user').catch(() => null), c.use('downloads').catch(() => null)]).then(async ([db, user, downloads]) => {
      let id = null;
      try { id = user ? await user.id() : null; } catch (e) { id = null; }
      if (alive) setCaps(x => ({ ...x, db: db && id ? db : null, uid: id, downloads }));
    });
    return () => { alive = false; };
  }, []);
  const cloudBusy = useRef(false);
  const cloudPending = useRef(null);
  const cloudLoaded = useRef(false);
  useEffect(() => {
    if (!caps.db || !caps.uid || !state.settings.cloud || cloudLoaded.current) return;
    cloudLoaded.current = true;
    setCaps(x => ({ ...x, cloudStatus: 'loading' }));
    const ref = caps.db.doc('data/users/' + caps.uid + '/state');
    const t = setTimeout(() => setCaps(x => (x.cloudStatus === 'loading' ? { ...x, cloudStatus: 'unreachable' } : x)), 10000);
    ref.get().then(snap => {
      clearTimeout(t);
      if (snap.exists) {
        const d = snap.data();
        if (d && d.updatedAt > (state.updatedAt || 0) && typeof d.json === 'string') {
          try { dispatch({ type: 'replace', state: { ...JSON.parse(d.json), settings: { ...JSON.parse(d.json).settings, cloud: true } } }); toast('Neuerer Stand aus der Cloud-Sicherung geladen'); } catch (e) { /* defekte Sicherung ignorieren */ }
        }
      }
      setCaps(x => ({ ...x, cloudStatus: 'ok' }));
    }).catch(() => { clearTimeout(t); setCaps(x => ({ ...x, cloudStatus: 'error' })); });
  }, [caps.db, caps.uid, state.settings.cloud]);
  const cloudT = useRef(null);
  useEffect(() => {
    if (!caps.db || !caps.uid || !state.settings.cloud || !cloudLoaded.current || !state.updatedAt) return;
    clearTimeout(cloudT.current);
    cloudT.current = setTimeout(async () => {
      const payload = { json: JSON.stringify(state), updatedAt: state.updatedAt };
      if (payload.json.length > 240000) { setCaps(x => ({ ...x, cloudStatus: 'toolarge' })); return; }
      if (cloudBusy.current) { cloudPending.current = payload; return; }
      cloudBusy.current = true;
      try {
        let p = payload;
        while (p) { cloudPending.current = null; await caps.db.doc('data/users/' + caps.uid + '/state').set(p); p = cloudPending.current; }
        setCaps(x => ({ ...x, cloudStatus: 'ok', savedAt: Date.now() }));
      } catch (e) { setCaps(x => ({ ...x, cloudStatus: 'error' })); }
      cloudBusy.current = false;
    }, 2500);
  }, [state, caps.db, caps.uid]);

  const dueCount = useMemo(() => (state.settings.reminders ? ALLERGENS.filter(a => { const s = allergenStatus(state, a.id); return s.due && state.allergens[a.id]?.reminder !== false; }).length : 0), [state]);

  const ctx = { state, dispatch, nav: api, navDir, toast, caps, setCaps };

  if (!state.onboarded) {
    return <AppCtx.Provider value={ctx}><div className="app"><div className="col"><Onboarding /></div></div>{toastMsg && <div className="toast" role="status">{toastMsg}</div>}</AppCtx.Provider>;
  }
  const stack = nav.stacks[nav.tab];
  const top = stack[stack.length - 1];
  const Cmp = SCREENS[top.s] || Today;
  return (
    <AppCtx.Provider value={ctx}>
      <div className="app"><div className="col">
        <Cmp key={nav.tab + stack.length + top.s + JSON.stringify(top.p || {})} {...(top.p || {})} />
      </div></div>
      <nav className="nav no-print" aria-label="Hauptnavigation">
        <div className="nav-in">
          {TABS.map(t => (
            <button key={t.id} aria-current={nav.tab === t.id ? 'page' : undefined} onClick={() => api.tab(t.id)}>
              <Icon name={t.icon} size={22} stroke={nav.tab === t.id ? 1.9 : 1.5} />{t.name}
              {t.id === 'journal' && dueCount > 0 && <span className="dot" aria-label={dueCount + ' Allergen-Wiederholungen fällig'} />}
            </button>
          ))}
        </div>
      </nav>
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </AppCtx.Provider>
  );
}

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="screen" style={{ paddingTop: 40 }}>
        <h1 className="h1">Etwas ist schiefgelaufen.</h1>
        <p className="muted">Deine Daten sind lokal gespeichert und nicht verloren. Lade die App neu. Hilft das nicht, kannst du im Profil ein Backup exportieren.</p>
        <p className="small muted">{String(this.state.err && this.state.err.message)}</p>
        <button className="btn" onClick={() => location.reload()}>Neu laden</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(<Boundary><App /></Boundary>);
export { migrate };
