// FIRST BITES – Lebensmitteldatenbank
// Nährstoffangaben sind bewusst QUALITATIV (2 = gute Quelle, 1 = nennenswerter Beitrag).
// Grundlage der Einordnung: allgemeine Nährwertdatenbanken (Bundeslebensmittelschlüssel, USDA FoodData Central).
// Es werden keine exakten Mengen angegeben, da Portionsgrößen und tatsächlich verzehrte Mengen unbekannt sind.
// src: Seitenangaben im Handbuch „Beikoststart-Guide“ (C. Balsies) – redaktionell in eigenen Worten.
// stage: 1 = ab Beikoststart (Reifezeichen), 2 = ab ca. 8 Monaten / sichereres Kauen,
//        3 = ab Pinzettengriff (ca. 9–10 Monate), 4 = ab 12 Monaten.
// r (Verschluckungsrisiko): 0 gering · 1 mittel (richtige Form nötig) · 2 hoch (nur modifiziert anbieten)

export const CATEGORIES = [
  { id: 'gemuese', name: 'Gemüse' },
  { id: 'obst', name: 'Obst' },
  { id: 'fleisch', name: 'Fleisch' },
  { id: 'gefluegel', name: 'Geflügel' },
  { id: 'fisch', name: 'Fisch' },
  { id: 'meeresfruechte', name: 'Meeresfrüchte' },
  { id: 'eier', name: 'Eier' },
  { id: 'getreide', name: 'Getreide' },
  { id: 'huelsen', name: 'Hülsenfrüchte' },
  { id: 'nuesse', name: 'Nüsse' },
  { id: 'samen', name: 'Samen' },
  { id: 'milch', name: 'Milchprodukte' },
  { id: 'fette', name: 'Öle & Fette' },
  { id: 'fermentiert', name: 'Fermentiert' }
];

export const NUTRIENT_KEYS = ['fe', 'zn', 'dha', 'o3', 'ch', 'i', 'ca', 'd', 'a', 'c', 'b12', 'fi', 'fa'];

export const PREP = {
  roh: 'Roh (weich/reif)', daempfen: 'Dämpfen', kochen: 'Kochen', backen: 'Backen', pfanne: 'Pfanne',
  schmoren: 'Schmoren', puerieren: 'Pürieren', einweichen: 'Einweichen', mahlen: 'Fein mahlen', ruehren: 'Unterrühren'
};

export const STAGE_LABEL = {
  1: 'Ab Beikoststart',
  2: 'Ab ca. 8 Monaten',
  3: 'Ab Pinzettengriff (ca. 9–10 M.)',
  4: 'Ab 12 Monaten'
};

// Standardtexte je Kategorie (werden genutzt, wenn ein Lebensmittel keine eigenen Angaben hat)
const CAT_DEFAULTS = {
  gemuese: { p: ['daempfen', 'backen', 'puerieren'], t: '8–15 Min. dämpfen', store: 'Gegart im Kühlschrank bis 24 Std. (abgedeckt); als Püree portionsweise einfrierbar.', brei: 'Weich garen und mit etwas Garwasser und 1 TL Öl fein pürieren.' },
  obst: { p: ['roh', 'daempfen', 'puerieren'], t: 'Roh oder 3–8 Min. dünsten', store: 'Geschnitten abgedeckt im Kühlschrank, am selben Tag verbrauchen.', brei: 'Reif zerdrücken oder kurz gedünstet fein pürieren.' },
  fleisch: { p: ['schmoren', 'kochen', 'backen', 'puerieren'], t: 'Vollständig durchgaren (Kern ≥ 72 °C)', store: 'Gegart im Kühlschrank max. 24 Std.; als Püree bis ca. 3 Monate einfrierbar.', brei: 'Durchgegart mit Garflüssigkeit sehr fein pürieren.' },
  gefluegel: { p: ['schmoren', 'kochen', 'backen', 'puerieren'], t: 'Vollständig durchgaren (Kern ≥ 72 °C, kein rosa Fleisch)', store: 'Gegart im Kühlschrank max. 24 Std.; als Püree bis ca. 3 Monate einfrierbar.', brei: 'Durchgegart mit Brühe oder Wasser fein pürieren.' },
  fisch: { p: ['backen', 'daempfen', 'puerieren'], t: '10–15 Min. dämpfen/backen, bis er sich blättrig löst', store: 'Gegart im Kühlschrank max. 24 Std.; gegart bis ca. 2 Monate einfrierbar.', brei: 'Gegart, sorgfältig entgrätet, unter ein bekanntes Gemüsepüree mischen.' },
  meeresfruechte: { p: ['kochen', 'daempfen', 'puerieren'], t: 'Vollständig durchgaren', store: 'Gegart im Kühlschrank max. 24 Std.', brei: 'Gegart fein pürieren und unter bekanntes Püree mischen.' },
  eier: { p: ['kochen', 'pfanne', 'backen'], t: 'Hart kochen (≥ 8–10 Min.) bzw. vollständig stocken lassen', store: 'Hartgekocht und geschält im Kühlschrank bis 2 Tage.', brei: 'Hartgekocht zerdrücken und mit Milch/Wasser cremig rühren.' },
  getreide: { p: ['einweichen', 'kochen'], t: 'Nach Sorte 5–25 Min. weich kochen', store: 'Gekocht im Kühlschrank bis 24 Std.; als Brei portionsweise einfrierbar.', brei: 'Als Flocken- oder Grießbrei weich kochen.' },
  huelsen: { p: ['einweichen', 'kochen', 'puerieren'], t: 'Eingeweicht weich kochen (Dose: abspülen)', store: 'Gekocht im Kühlschrank bis 2 Tage; einfrierbar.', brei: 'Sehr weich gekocht fein pürieren, Schalen ggf. durch ein Sieb streichen.' },
  nuesse: { p: ['mahlen', 'ruehren'], t: 'Kein Garen nötig', store: 'Nussmus kühl und dunkel; nach Öffnen im Kühlschrank.', brei: 'Als feines Mus oder Mehl (nie ganz/gehackt) in Brei rühren.' },
  samen: { p: ['mahlen', 'ruehren'], t: 'Kein Garen nötig (Ausnahme Chia: vollständig quellen)', store: 'Gemahlen luftdicht im Kühlschrank, zügig verbrauchen.', brei: 'Fein gemahlen oder als Mus unterrühren.' },
  milch: { p: ['ruehren'], t: 'Pasteurisierte Produkte verwenden', store: 'Gekühlt, nach Öffnen zügig verbrauchen.', brei: 'In kleinen Mengen unter Brei rühren.' },
  fette: { p: ['ruehren'], t: 'Nach dem Garen zugeben', store: 'Kühl, dunkel und verschlossen lagern.', brei: '1 TL in die fertige Breiportion rühren.' },
  fermentiert: { p: ['ruehren'], t: 'Pasteurisiert bzw. hygienisch einwandfrei', store: 'Gekühlt lagern.', brei: 'In sehr kleinen Mengen unter Bekanntes mischen.' }
};

const BLW_DEFAULT = {
  gemuese: 'Butterweich gegart als zeigefingerlange, gut fingerdicke Sticks (Druck-Test!). Ab Pinzettengriff in weichen, erbsengroßen Würfeln.',
  obst: 'Reif und weich als dicke Spalten oder Sticks; feste Sorten vorher dünsten. Kleine runde Früchte immer längs vierteln oder zerdrücken.',
  fleisch: 'Zart geschmort als breite, lange Fleischstreifen gegen die Faser oder als längliche Hackfleisch-Sticks (Kofta).',
  gefluegel: 'Weich geschmortes Keulenfleisch in langen, gezupften Streifen; Knochen, Haut und Knorpel entfernen.',
  fisch: 'Als große, weiche Flocken oder Streifen. Gräten restlos entfernen (mit den Fingern abtasten).',
  meeresfruechte: 'Gegart fein gehackt in Bratlingen oder als Püree; ganze, gummiartige Stücke vermeiden.',
  eier: 'Omelett in Streifen, hartgekochtes Ei längs geviertelt oder zerdrückt.',
  getreide: 'Als Pfannkuchen-, Waffel- oder Toaststreifen, weiche Bratlinge oder dicke Getreidebrei-Konsistenz.',
  huelsen: 'Zerdrückt (z. B. auf Toaststreifen) oder in weichen Bratlingen; ganze Kichererbsen immer zerdrücken.',
  nuesse: 'Nur hauchdünn auf Fingerfood gestrichen oder fein gemahlen – nie ganz, gehackt oder als Klecks.',
  samen: 'Fein gemahlen über Fingerfood streuen oder als verdünntes Mus hauchdünn aufstreichen.',
  milch: 'Als Dip oder vom Vorladelöffel; Käse in dünnen, breiten Streifen oder gerieben.',
  fette: 'Über gegartes Gemüse träufeln oder Sticks darin schwenken.',
  fermentiert: 'Als Dip oder kleine, untergemischte Mengen.'
};

function parseN(s) {
  const o = {};
  (s || '').replace(/(b12|o3) ([12])/g, '$1:$2').split(/\s+/).filter(Boolean).forEach(t => {
    const m = t.match(/^(b12|o3|dha|fe|zn|ch|ca|fi|fa|i|d|a|c):?([12])?$/);
    if (m) o[m[1]] = Number(m[2] || 1);
  });
  return o;
}

// F(id, Name, Kategorie, Stufe, Nährstoffe, Details)
function F(id, name, cat, stage, n, o = {}) {
  const def = CAT_DEFAULTS[cat];
  return {
    id, name, cat, stage,
    n: parseN(n),
    d: o.d || '',
    p: o.p || def.p,
    t: o.t || def.t,
    blw: o.blw || BLW_DEFAULT[cat],
    blw3: o.blw3 || null,
    brei: o.brei || def.brei,
    r: o.r ?? 0,
    rn: o.rn || '',
    a: o.a || null,
    gl: !!o.gl,
    store: o.store || def.store,
    pair: o.pair || [],
    shape: o.shape || 'round',
    col: o.col || ['#B97D65', '#737E60'],
    s: o.s || null, // Saison [von, bis] in Monaten (1–12), null = ganzjährig verfügbar
    src: o.src || [],
    warn: o.warn || null, // Hinweis aus Leitlinien (Sicherheit hat Vorrang)
    ev: o.ev || null, // 'kontrovers' | null
    diet: o.diet || (['fleisch', 'gefluegel'].includes(cat) ? 'meat' : ['fisch', 'meeresfruechte'].includes(cat) ? 'fish' : ['eier', 'milch'].includes(cat) ? 'animal' : 'plant'),
    shop: o.shop || null
  };
}

export const FOODS = [
  // ——— GEMÜSE ———
  F('karotte', 'Karotte', 'gemuese', 1, 'a2 fi1', { d: 'Mild-süßliche Wurzel, reich an Beta-Carotin (Vorstufe von Vitamin A). Roh zu hart – immer weich garen.', t: '12–15 Min. dämpfen', r: 2, rn: 'Roh und in Scheiben (Rädchen) gefährlich. Nur butterweich gegart, längs als dicke Sticks.', pair: ['pastinake', 'kabeljau', 'rind', 'rapsoel'], shape: 'long', col: ['#D98A4E', '#6E8B4E'], s: [6, 3], src: [17, 18, 80] }),
  F('pastinake', 'Pastinake', 'gemuese', 1, 'fi1 c1', { d: 'Nussig-süße Wurzel, die gegart sehr cremig wird – ideal für erste Breie.', t: '10–15 Min. dämpfen', r: 1, rn: 'Roh zu hart; gegart als lange, dicke Sticks.', pair: ['fenchel', 'ei', 'haehnchenkeule'], shape: 'long', col: ['#E9DDBF', '#8A9A6B'], s: [10, 3], src: [77, 104] }),
  F('suesskartoffel', 'Süßkartoffel', 'gemuese', 1, 'a2 fi1 c1', { d: 'Sättigende, süßliche Knolle mit viel Beta-Carotin. Gebacken außen griffig, innen weich.', p: ['backen', 'daempfen', 'puerieren'], t: '20–25 Min. backen (180 °C)', blw: 'Als zeigefingerdicke Pommes-Sticks gebacken oder gedämpft, bis sie sich leicht zerdrücken lassen.', pair: ['lachs', 'brokkoli', 'rind', 'ei'], shape: 'long', col: ['#C9754A', '#8E5A4A'], src: [27, 109, 120] }),
  F('kartoffel', 'Kartoffel', 'gemuese', 1, 'c1 fi1', { d: 'Neutraler Energielieferant. Grüne Stellen und Keime großzügig entfernen.', p: ['kochen', 'backen', 'puerieren'], t: '15–20 Min. kochen', brei: 'Weich kochen und nur kurz unterheben oder zerdrücken – zu langes Pürieren macht Kartoffel klebrig.', pair: ['brokkoli', 'kabeljau', 'rind', 'rapsoel'], shape: 'round', col: ['#D8B98A', '#9C7B55'], src: [27, 117, 132] }),
  F('kuerbis', 'Kürbis (Hokkaido)', 'gemuese', 1, 'a2 c1 fi1', { d: 'Samtig, mild und in der Saison sehr preiswert. Hokkaido kann mit Schale gegart werden.', t: '10–12 Min. dämpfen', pair: ['birne', 'haehnchenkeule', 'hirse', 'ghee'], shape: 'squash', col: ['#D9773C', '#6F7F4E'], s: [8, 12], src: [80, 105, 111, 127] }),
  F('zucchini', 'Zucchini', 'gemuese', 1, 'c1', { d: 'Sehr mild und wasserreich, gut zum Strecken von Breien und für Pfannkuchen (geraspelt).', t: '5–8 Min. dämpfen', blw: 'Gedämpft als dicke Sticks mit Schale (gibt Halt) oder geraspelt in Omelett und Bratlingen.', pair: ['ei', 'kartoffel', 'fenchel'], shape: 'long', col: ['#5E7A45', '#A8B77F'], s: [6, 9], src: [80, 98, 104] }),
  F('brokkoli', 'Brokkoli', 'gemuese', 1, 'c2 ca1 fi1 a1', { d: 'Vitamin-C-reich und damit ein guter Partner für pflanzliches Eisen. Röschen mit Stiel sind ein natürlicher Griff.', t: '6–8 Min. dämpfen', blw: 'Großes Röschen mit langem Stiel als „Griff“, weich gedämpft.', blw3: 'Kleine weiche Röschen-Stücke.', pair: ['lachs', 'kartoffel', 'hirse', 'suesskartoffel'], shape: 'floret', col: ['#4E6B3A', '#7F9A5C'], s: [6, 10], src: [44, 51, 120, 132] }),
  F('blumenkohl', 'Blumenkohl', 'gemuese', 1, 'c2 fi1', { d: 'Mild und cremig püriert; kann blähen – anfangs in kleinen Mengen.', t: '8–10 Min. dämpfen', blw: 'Weiche große Röschen mit Stiel.', pair: ['kuerbis', 'ei', 'linsen'], shape: 'floret', col: ['#E8E0C8', '#8E9B6E'], s: [6, 11], src: [104] }),
  F('spinat', 'Spinat', 'gemuese', 1, 'fe1 a2 ca1 c1', { d: 'Liefert pflanzliches (Nicht-Häm-)Eisen, das mit Vitamin C besser aufgenommen wird. Nitratreich: frisch zubereiten.', t: '2–3 Min. dünsten', blw: 'Fein gehackt in Omelett, Pfannkuchen oder Bratlingen – lose Blätter kleben am Gaumen.', warn: 'Spinatgerichte nicht warmhalten und nicht mehrfach aufwärmen (Nitrat/Nitrit, BfR).', pair: ['ei', 'banane', 'kartoffel'], shape: 'leaf', col: ['#3F5E36', '#6E8A53'], s: [3, 11], src: [43, 51, 126] }),
  F('gruenkohl', 'Grünkohl', 'gemuese', 2, 'ca1 c2 a2 fe1', { d: 'Kräftiges Wintergemüse mit Calcium und Vitamin C; zäh, daher fein verarbeiten.', t: '10–15 Min. dünsten, fein hacken', blw: 'Nur fein gehackt in Bratlingen oder Pfannkuchen.', r: 1, rn: 'Rohe oder grob gehackte Blätter sind zäh.', pair: ['kartoffel', 'rind'], shape: 'leaf', col: ['#40553A', '#7A8E64'], s: [11, 2], src: [51] }),
  F('mangold', 'Mangold', 'gemuese', 2, 'a2 c1 fe1', { d: 'Zartes Blattgemüse; Stiele separat weich garen. Ebenfalls nitratreich.', t: '4–6 Min. dünsten', blw: 'Fein gehackt in Bratlingen; Stiele weich gedünstet in Sticks.', pair: ['kartoffel', 'ei'], shape: 'leaf', col: ['#4A6B3E', '#B3554B'], s: [6, 10], src: [51] }),
  F('erbsen', 'Erbsen', 'gemuese', 1, 'fe1 zn1 fi2 c1', { d: 'Süß, eiweißreich und tiefgekühlt immer verfügbar. Gehört botanisch zu den Hülsenfrüchten.', t: '4–5 Min. kochen', r: 2, rn: 'Ganze Erbsen sind rund – zerdrücken, bis ab Pinzettengriff flachgedrückt anbieten.', blw: 'Zerdrückt als Mus auf Toast oder in Bratlingen.', blw3: 'Mit der Gabel flachgedrückte einzelne Erbsen.', pair: ['ricotta', 'minze', 'nudeln_dinkel'], shape: 'pod', col: ['#6F8F3F', '#A9BF6E'], src: [27, 65, 66] }),
  F('gruene_bohnen', 'Grüne Bohnen', 'gemuese', 1, 'c1 fi1 fe1', { d: 'Lange Form ideal zum Greifen – müssen aber sehr weich gegart werden, da faserig.', t: '10–12 Min. kochen', r: 1, rn: 'Faserig: so lange garen, bis sie sich zerdrücken lassen.', blw: 'Ganze, sehr weich gekochte Bohne.', pair: ['kartoffel', 'lamm'], shape: 'pod', col: ['#557A3A', '#8FAE5F'], s: [6, 9], src: [18] }),
  F('fenchel', 'Fenchel', 'gemuese', 1, 'c1 fi1', { d: 'Leicht anisartig, gegart mild und bekömmlich.', t: '10–12 Min. dämpfen', blw: 'Weich gedämpfte breite Spalten.', pair: ['pastinake', 'ei', 'kartoffel'], shape: 'bulb', col: ['#DDE4C2', '#7E9858'], s: [6, 11], src: [104] }),
  F('rote_bete', 'Rote Bete', 'gemuese', 1, 'fi1 c1', { d: 'Erdig-süß; färbt Stuhl und Urin rötlich – das ist harmlos. Nitratreich, daher in moderaten Mengen.', p: ['backen', 'kochen', 'puerieren'], t: '40–60 Min. kochen oder backen', blw: 'Weich gegarte Sticks.', pair: ['apfel', 'ziegenjoghurt'], shape: 'root', col: ['#8E2F43', '#6F8A4D'], s: [7, 3], src: [67, 110] }),
  F('paprika', 'Paprika (rot)', 'gemuese', 2, 'c2 a1', { d: 'Eine der besten Vitamin-C-Quellen – fördert die Aufnahme pflanzlichen Eisens. Schale ist zäh.', t: '20 Min. backen, Haut abziehen', blw: 'Gebacken und gehäutet in breiten Streifen.', pair: ['linsen', 'hirse', 'kichererbsen'], shape: 'pepper', col: ['#B8432F', '#5E7A45'], s: [7, 10], src: [45, 134] }),
  F('tomate', 'Tomate', 'gemuese', 1, 'c1 a1', { d: 'Fruchtig-säuerlich; Säure kann einen roten Po verursachen. Gekocht als Sauce gut verträglich.', p: ['roh', 'backen', 'puerieren'], t: 'Roh oder 20–30 Min. im Ofen', r: 2, rn: 'Kirschtomaten nie ganz oder in Scheiben – immer längs vierteln.', blw: 'Große, reife Tomate in Spalten oder als Sauce.', blw3: 'Kirschtomaten längs geviertelt.', pair: ['sardine', 'ricotta', 'nudeln_dinkel'], shape: 'round', col: ['#C2452F', '#5E7A45'], s: [7, 10], src: [17, 129] }),
  F('gurke', 'Gurke', 'gemuese', 1, 'c1', { d: 'Erfrischend und kühlend fürs Zahnfleisch. Weich genug, um roh angeboten zu werden – ohne harte Schale.', p: ['roh'], t: 'Roh', r: 1, rn: 'Schale entfernen; dünne Scheiben oder Würfel vermeiden, zu Beginn große Sticks.', blw: 'Geschält als lange, dicke Stange; wasserreiches Inneres nutzen.', pair: ['joghurt', 'lamm'], shape: 'long', col: ['#5F8048', '#C6D3A0'], s: [6, 9], src: [18, 22] }),
  F('aubergine', 'Aubergine', 'gemuese', 2, 'fi1', { d: 'Im Ofen gegart cremig und mild – ideal für Dips.', p: ['backen', 'puerieren'], t: '30–40 Min. backen', blw: 'Gebacken, Fruchtfleisch als Dip auf Toaststreifen.', pair: ['kichererbsen', 'sesam', 'lamm'], shape: 'long', col: ['#4B2E4F', '#6F8A4D'], s: [7, 10], src: [] }),
  F('spargel', 'Spargel', 'gemuese', 2, 'fi1 c1', { d: 'Grüner Spargel wird weich gegart zu einem langen, gut greifbaren Stick.', t: '8–10 Min. dämpfen', r: 1, rn: 'Holzige Enden entfernen, sehr weich garen.', blw: 'Ganze, weich gedämpfte Stange (Spitze zum Abknabbern).', pair: ['ei', 'kartoffel', 'lachs'], shape: 'long', col: ['#6B8C45', '#B9C98A'], s: [4, 6], src: [31] }),
  F('kohlrabi', 'Kohlrabi', 'gemuese', 1, 'c2 fi1', { d: 'Mild-süßlich, gegart zart.', t: '10–12 Min. dämpfen', blw: 'Weich gedämpfte dicke Sticks.', pair: ['kartoffel', 'haehnchenkeule'], shape: 'round', col: ['#C9D6A4', '#7E9858'], s: [5, 10], src: [] }),
  F('rosenkohl', 'Rosenkohl', 'gemuese', 3, 'c2 fi1', { d: 'Wintergemüse mit herbem Aroma; kann blähen.', t: '10–12 Min. dämpfen', r: 2, rn: 'Rund und fest – immer halbiert/geviertelt und sehr weich, oder püriert.', blw: 'Sehr weich gedämpft, geviertelt oder zerdrückt.', pair: ['kartoffel', 'butter'], shape: 'round', col: ['#5E7E43', '#9DB06E'], s: [10, 2], src: [] }),
  F('lauch', 'Lauch', 'gemuese', 2, 'c1 fi1', { d: 'Würzig-mild gegart; gibt Suppen und Saucen Tiefe.', t: '8–10 Min. dünsten', blw: 'Fein geschnitten in Saucen oder Bratlingen.', pair: ['kartoffel', 'lachs'], shape: 'long', col: ['#B9C98A', '#4E6B3A'], src: [] }),
  F('zwiebel', 'Zwiebel', 'gemuese', 2, 'c1 fi1', { d: 'Als Aromageber in Familiengerichten – weich gedünstet und fein gehackt.', t: '8–10 Min. dünsten', blw: 'Fein gehackt und weich gedünstet in Saucen.', pair: ['rind', 'linsen', 'tomate'], shape: 'root', col: ['#D9B98A', '#8E6B4A'], src: [110] }),
  F('champignon', 'Champignon', 'gemuese', 2, 'b12 d1 fi1', { d: 'Umami-reich; immer gegart anbieten. (Vitamin-B12-Gehalt ist gering und nicht verlässlich.)', p: ['pfanne', 'backen'], t: '6–8 Min. dünsten', r: 1, rn: 'Gegart in dünnen, breiten Scheiben oder fein gehackt – gummiartige Stücke vermeiden.', blw: 'Gegart in breiten Scheiben oder fein gehackt in Saucen.', pair: ['rind', 'ei'], shape: 'mushroom', col: ['#D7C7AE', '#8E7458'], src: [] }),
  F('mais', 'Mais', 'gemuese', 3, 'fi1', { d: 'Süß, aber schwer verdaulich – ganze Körner erscheinen oft unverdaut in der Windel.', t: '5 Min. kochen', r: 2, rn: 'Einzelne Körner sind ein Verschluckungsrisiko – zerdrücken oder als Polenta anbieten.', blw: 'Als Polenta-Sticks oder zerdrückt.', pair: ['bohnen_schwarz', 'avocado'], shape: 'long', col: ['#E5C25A', '#7E9858'], s: [8, 10], src: [65, 66] }),
  F('sellerie', 'Knollensellerie', 'gemuese', 1, 'c1 fi1', { d: 'Aromatisch; Bestandteil von Suppengrün. Sellerie ist ein Allergen der EU-Kennzeichnung (nicht in den Top 9).', t: '12–15 Min. dämpfen', blw: 'Weich gegarte breite Sticks. Staudensellerie ist faserig – meiden.', r: 1, rn: 'Staudensellerie bleibt faserig – zu Beginn meiden.', pair: ['karotte', 'rind'], shape: 'root', col: ['#D8D2B6', '#7E9858'], src: [18, 92] }),
  F('petersilienwurzel', 'Petersilienwurzel', 'gemuese', 1, 'c1 fi1', { d: 'Würzig-süße Wurzel, gegart cremig.', t: '12–15 Min. dämpfen', pair: ['kartoffel', 'haehnchenkeule'], shape: 'long', col: ['#EAE0C4', '#7E9858'], s: [9, 3], src: [] }),

  // ——— OBST ———
  F('avocado', 'Avocado', 'obst', 1, 'fa2 fi1', { d: 'Liefert ungesättigte Fette, Folat und Vitamin E – ganz ohne Kochen. Reif muss sie bei leichtem Druck nachgeben.', p: ['roh'], t: 'Roh', blw: 'Reif in 1,5–2 cm dicke, zeigefingerlange Streifen; in gemahlenen Kürbiskernen oder Eigelb wälzen gibt Grip.', brei: 'Mit der Gabel zerdrücken, mit etwas Muttermilch/Pre cremig rühren.', pair: ['sardine', 'ei', 'banane', 'kuerbiskerne'], shape: 'avocado', col: ['#6E8B3D', '#3F4F2A'], src: [10, 27, 80, 88, 97, 119] }),
  F('banane', 'Banane', 'obst', 1, 'fi1 c1', { d: 'Weich, süß und überall erhältlich. Reife Bananen binden Teig ohne Zucker. Unreife eher stopfend.', p: ['roh', 'backen'], t: 'Roh', blw: 'Halbe Banane mit unterem Schalenstück als Griff, oder längs in Drittel geteilt.', pair: ['ei', 'erdnuss', 'hafer', 'spinat'], shape: 'banana', col: ['#E8D07A', '#8E7A3A'], src: [70, 78, 114, 126, 131] }),
  F('apfel', 'Apfel', 'obst', 1, 'c1 fi1', { d: 'Roh zu hart. Gedünstet oder fein gerieben ein Klassiker; gekocht eher stopfend.', p: ['daempfen', 'backen', 'puerieren'], t: '5–8 Min. dünsten', r: 2, rn: 'Rohe Apfelstücke sind eine häufige Verschluckungsursache. Nur gedünstet, gebacken oder fein gerieben.', blw: 'Gedünstete Spalten, die sich mühelos zerdrücken lassen, oder fein gerieben.', pair: ['zimt', 'hafer', 'rote_bete'], shape: 'apple', col: ['#B8473A', '#6E8B3D'], s: [8, 4], src: [17, 18, 70, 110] }),
  F('birne', 'Birne', 'obst', 1, 'fi2 c1', { d: 'Sanft stuhlregulierend und sehr beliebt. Reife Birnen sind weich, feste vorher dünsten.', t: '6–8 Min. dünsten oder 10–15 Min. backen', blw: 'Reif oder gedünstet als dicke, geschälte Spalten.', pair: ['tahini', 'kuerbis', 'hafer', 'chiasamen'], shape: 'pear', col: ['#C7B45A', '#7E9858'], s: [8, 1], src: [70, 101, 105, 139] }),
  F('pfirsich', 'Pfirsich', 'obst', 1, 'c1 a1 fi1', { d: 'Saftig und stuhlfördernd. Stein vollständig entfernen.', p: ['roh', 'daempfen'], t: 'Reif roh oder kurz dünsten', blw: 'Reif und geschält in dicken Spalten.', pair: ['joghurt', 'hafer'], shape: 'round', col: ['#E59A6A', '#C9644A'], s: [7, 9], src: [18, 70] }),
  F('nektarine', 'Nektarine', 'obst', 1, 'c1 fi1', { d: 'Wie Pfirsich, mit glatter Schale.', p: ['roh', 'daempfen'], t: 'Reif roh oder kurz dünsten', blw: 'Reif in dicken Spalten, Schale bei Bedarf entfernen.', pair: ['joghurt', 'hirse'], shape: 'round', col: ['#D9774E', '#E8C46A'], s: [7, 9], src: [70, 71] }),
  F('aprikose', 'Aprikose', 'obst', 1, 'a2 fi1', { d: 'Reich an Beta-Carotin; gedünstet als Mus wunderbar zu Joghurt.', t: '4–6 Min. dünsten', blw: 'Sehr reif oder gedünstet in Hälften/Spalten, Stein entfernen.', pair: ['joghurt', 'hafer'], shape: 'round', col: ['#E59A4A', '#D9773C'], s: [6, 8], src: [70, 116] }),
  F('pflaume', 'Pflaume', 'obst', 1, 'fi2 c1', { d: 'Klassiker bei Verstopfung. Frisch oder als eingeweichte Trockenpflaume püriert.', t: '5–8 Min. köcheln', blw: 'Reif, entsteint, in Spalten.', pair: ['hirse', 'chiasamen', 'zimt'], shape: 'round', col: ['#5B3A5E', '#8E6E9A'], s: [8, 10], src: [70, 71, 135] }),
  F('mango', 'Mango', 'obst', 1, 'a2 c2 fi1', { d: 'Sehr reif sehr weich; liefert Vitamin C und Beta-Carotin.', p: ['roh'], t: 'Roh', blw: 'Reife, dicke Spalten ohne Kern (rutschig – in fein gemahlenen Kokosraspeln wälzen gibt Halt).', pair: ['joghurt', 'kokos'], shape: 'round', col: ['#E8B04A', '#D97A3C'], src: [31, 70] }),
  F('heidelbeere', 'Heidelbeere', 'obst', 1, 'c1 fi1', { d: 'Bunte Beeren mit Pflanzenfarbstoffen. TK-Beeren für Babys immer erhitzen.', p: ['roh', 'kochen'], t: 'TK: mind. 2 Min. bei 90–100 °C erhitzen', r: 2, rn: 'Rund und klein: immer zerdrücken (flach drücken) oder halbieren.', blw: 'Flachgedrückt oder als Mus.', blw3: 'Halbiert oder flach zerdrückt.', warn: 'Tiefgekühlte Beeren vor dem Verzehr mind. 2 Min. bei 90 °C erhitzen (Noroviren/Hepatitis A, BfR).', pair: ['joghurt', 'hafer', 'kamut'], shape: 'berry', col: ['#3E4C7A', '#7A86AE'], s: [7, 9], src: [12, 50, 137] }),
  F('himbeere', 'Himbeere', 'obst', 1, 'c2 fi2', { d: 'Weich und leicht zu zerdrücken; viel Vitamin C.', p: ['roh', 'kochen'], t: 'TK: mind. 2 Min. bei 90–100 °C erhitzen', r: 1, rn: 'Weich – zu Beginn leicht zerdrücken.', warn: 'Tiefgekühlte Beeren vor dem Verzehr mind. 2 Min. bei 90 °C erhitzen (BfR).', pair: ['joghurt', 'hafer'], shape: 'berry', col: ['#B8394E', '#E07A8A'], s: [6, 9], src: [50, 137] }),
  F('erdbeere', 'Erdbeere', 'obst', 1, 'c2 fi1', { d: 'Sehr Vitamin-C-reich. Häufiges Fruchtallergen; Rötungen um den Mund sind oft nur Kontaktreizung.', p: ['roh'], t: 'Roh (TK: erhitzen)', r: 1, rn: 'Große, reife Beeren ganz oder halbiert; kleine/feste längs vierteln.', warn: 'Tiefgekühlte Beeren vor dem Verzehr mind. 2 Min. bei 90 °C erhitzen (BfR).', pair: ['joghurt', 'chiasamen'], shape: 'strawberry', col: ['#C33A3A', '#5E7A45'], s: [5, 7], src: [65, 124] }),
  F('kiwi', 'Kiwi', 'obst', 2, 'c2 fi1', { d: 'Sehr viel Vitamin C. Häufiges Fruchtallergen – zunächst eine kleine Menge.', p: ['roh'], t: 'Roh', blw: 'Geschält in dicken Spalten.', pair: ['joghurt', 'banane'], shape: 'kiwi', col: ['#7A9A3E', '#7A5A3A'], src: [65] }),
  F('wassermelone', 'Wassermelone', 'obst', 1, 'c1 a1', { d: 'Erfrischend und weich; Kerne entfernen.', p: ['roh'], t: 'Roh', blw: 'Dicke, entkernte Sticks ohne Schale.', pair: ['minze', 'joghurt'], shape: 'melon', col: ['#D9505A', '#5E7A45'], s: [7, 9], src: [18] }),
  F('honigmelone', 'Honigmelone', 'obst', 1, 'c1 a1', { d: 'Sehr reif angeboten weich und süß.', p: ['roh'], t: 'Roh', blw: 'Sehr reife, dicke Sticks ohne Schale (Druck-Test).', pair: ['joghurt'], shape: 'melon', col: ['#E6C77A', '#A8B77F'], s: [7, 9], src: [18] }),
  F('orange', 'Orange', 'obst', 2, 'c2', { d: 'Ein Spritzer Saft verbessert die Eisenaufnahme. Zitrussäure kann anfangs Hautreizungen auslösen.', p: ['roh'], t: 'Roh', r: 1, rn: 'Filetiert, ohne Haut und Kerne.', blw: 'Filets ohne Häutchen; als Saftspritzer in Brei.', pair: ['hirse', 'tahini', 'linsen'], shape: 'citrus', col: ['#E08A3A', '#F0B66A'], s: [11, 3], src: [65, 122, 135, 136] }),
  F('zitrone', 'Zitrone', 'obst', 1, 'c2', { d: 'Als Spritzer über Fisch, Gemüse oder Hülsenfrüchte – Vitamin C für die Eisenaufnahme.', p: ['ruehren'], t: 'Roh als Spritzer', blw: 'Nur als Spritzer im Essen.', pair: ['kabeljau', 'linsen', 'kichererbsen'], shape: 'citrus', col: ['#E8D05A', '#F3E39A'], src: [44, 117] }),
  F('weintraube', 'Weintraube', 'obst', 3, 'c1', { d: 'Süß und beliebt – aber eine der gefährlichsten Formen überhaupt, wenn ganz angeboten.', p: ['roh'], t: 'Roh', r: 2, rn: 'Niemals ganz oder quer in Scheiben: immer längs vierteln. Erst ab Pinzettengriff.', blw: 'Zu Beginn nicht anbieten oder nur zerdrückt.', blw3: 'Längs geviertelt.', pair: ['joghurt', 'ricotta'], shape: 'grape', col: ['#6E4A6E', '#9C7AA0'], s: [8, 10], src: [12, 17, 18] }),
  F('kirsche', 'Kirsche', 'obst', 3, 'c1 fi1', { d: 'Stuhlfördernd; Stein muss restlos entfernt werden.', p: ['roh', 'kochen'], t: 'Roh oder gedünstet', r: 2, rn: 'Entsteinen und vierteln oder zerdrücken.', blw: 'Entsteint und zerdrückt.', blw3: 'Entsteint, geviertelt.', pair: ['joghurt', 'hafer'], shape: 'cherry', col: ['#8E2233', '#5E7A45'], s: [6, 7], src: [18, 70] }),
  F('papaya', 'Papaya', 'obst', 1, 'c2 a1', { d: 'Sehr weich, enzymreich und mild.', p: ['roh'], t: 'Roh', blw: 'Reife, dicke Spalten ohne Kerne.', pair: ['joghurt', 'zitrone'], shape: 'pear', col: ['#E58A4A', '#6E8B3D'], src: [31] }),
  F('trockenpflaume', 'Trockenpflaume', 'obst', 2, 'fi2 fe1', { d: 'Eingeweicht und püriert ein sanftes Mittel bei Verstopfung.', p: ['einweichen', 'kochen', 'puerieren'], t: 'Einweichen, 20–30 Min. köcheln', r: 2, rn: 'Zäh und klebrig – nur eingeweicht und püriert.', blw: 'Nur als Mus.', pair: ['birne', 'chiasamen', 'joghurt'], shape: 'round', col: ['#3E2A3A', '#6E4A5A'], src: [70, 71] }),

  // ——— FLEISCH ———
  F('rind', 'Rinderhackfleisch', 'fleisch', 1, 'fe2 zn2 b12 2 ch1', { d: 'Häm-Eisen und Zink in sehr gut verfügbarer Form – einer der wichtigsten Bausteine ab Beikoststart.', p: ['backen', 'pfanne', 'schmoren', 'puerieren'], t: 'Vollständig durchgaren (kein Rosa)', blw: 'Längliche Kofta-Sticks (ca. 6–7 cm, zeigefingerdick), saftig gegart; keine kleinen runden Bällchen.', pair: ['suesskartoffel', 'karotte', 'tomate', 'brokkoli'], shape: 'meat', col: ['#9A4A3E', '#C98A7A'], src: [43, 44, 109] }),
  F('rindersteak', 'Rindfleisch (Streifen)', 'fleisch', 1, 'fe2 zn2 b12 2', { d: 'Große, saftige Streifen zum Lutschen und Zerdrücken – ohne Zähne geht es vor allem um den eisenreichen Saft.', p: ['pfanne', 'schmoren'], t: 'Durchgaren; Schmoren macht es zart', r: 1, rn: 'Nur große Streifen, die das Baby nicht abbeißen kann, oder zart geschmortes, zerfallendes Fleisch. Kleine zähe Würfel meiden.', blw: 'Breite Streifen in Zeigefingerlänge, gegen die Faser geschnitten.', pair: ['brokkoli', 'kartoffel'], shape: 'meat', col: ['#8E3E34', '#C98A7A'], src: [43] }),
  F('lamm', 'Lammfleisch', 'fleisch', 1, 'fe2 zn2 b12 2', { d: 'Mild-aromatisch, eisen- und zinkreich; geschmort besonders zart.', p: ['schmoren', 'backen', 'puerieren'], t: '1,5–2,5 Std. schmoren', pair: ['aubergine', 'kichererbsen', 'gurke'], shape: 'meat', col: ['#A1574A', '#D9A08E'], src: [44, 109] }),
  F('kalb', 'Kalbfleisch (Bäckchen)', 'fleisch', 1, 'fe1 zn2 b12 2', { d: 'Sehr zartes, mildes Fleisch; Bäckchen werden durch ihr Bindegewebe beim Schmoren samtig weich.', p: ['schmoren', 'puerieren'], t: '2–2,5 Std. schmoren', blw: 'Mit zwei Gabeln in weiche, saftige Streifen zupfen.', pair: ['karotte', 'birne', 'brokkoli'], shape: 'meat', col: ['#B86E5E', '#E0B0A0'], src: [107, 108] }),
  F('wild', 'Wild (Reh/Hirsch)', 'fleisch', 2, 'fe2 zn2 b12 2', { d: 'Sehr eisenreich und mager. Auf bleifreie Munition achten (BfR) – ggf. beim Händler nachfragen.', p: ['schmoren', 'puerieren'], t: 'Lange schmoren', warn: 'Bei Wild aus Bleimunitions-Jagd kann Blei enthalten sein; BfR rät Kindern zu seltenem Verzehr.', pair: ['rote_bete', 'birne'], shape: 'meat', col: ['#6E2E2A', '#A1574A'], src: [44] }),
  F('leber', 'Leber (Rind/Geflügel)', 'fleisch', 4, 'fe2 zn2 a2 b12 2 ch2', { d: 'Extrem reich an Eisen, Vitamin A und B12. Wegen des sehr hohen Vitamin-A-Gehalts ist sie für Säuglinge problematisch.', p: ['pfanne', 'puerieren'], t: 'Vollständig durchgaren', ev: 'kontrovers', warn: 'Das Handbuch empfiehlt ab 6 Monaten 1–2×/Woche ca. 15–20 g. Bereits kleine Mengen Leber können die tolerierbare Höchstmenge für Vitamin A bei Säuglingen deutlich überschreiten. Deutsche Fachstellen raten im 1. Lebensjahr von Leber ab. FIRST BITES schlägt Leber daher nicht automatisch vor – Rinderhack, Lamm oder Keulenfleisch liefern ebenfalls gut verfügbares Eisen.', pair: ['apfel'], shape: 'meat', col: ['#5E2A2E', '#8E4A4A'], src: [10, 44, 110] }),

  // ——— GEFLÜGEL ———
  F('haehnchenkeule', 'Hähnchenkeule', 'gefluegel', 1, 'fe1 zn2 b12 1 ch1', { d: 'Das dunkle Keulenfleisch enthält mehr Eisen und Zink als die Brust und bleibt beim Schmoren saftig.', t: '40–60 Min. schmoren', blw: 'Gezupfte, lange Streifen. Den großen Knochen nur sauber abgenagt, ohne lose Teile, Knorpel und Haut, unter Aufsicht als „Griff“ – im Zweifel weglassen.', r: 1, rn: 'Kleine Knochen und Knorpel vollständig entfernen.', pair: ['kuerbis', 'birne', 'pastinake', 'reis'], shape: 'drumstick', col: ['#C9925A', '#E8C9A0'], src: [43, 44, 105] }),
  F('haehnchenbrust', 'Hähnchenbrust', 'gefluegel', 1, 'zn1 b12 1', { d: 'Mager und mild; trocknet schnell aus – am besten als Püree mit Brühe oder fein gehackt in Bratlingen.', t: '10–12 Min. pochieren', r: 1, rn: 'Trockene Fasern sind schwer zu schlucken – saftig garen.', pair: ['kuerbis', 'birne', 'brokkoli'], shape: 'drumstick', col: ['#E0B990', '#F0DCC0'], src: [105] }),
  F('pute', 'Pute', 'gefluegel', 1, 'fe1 zn2 b12 1', { d: 'Mild; Hack von der Keule eignet sich für weiche Bratlinge und Sticks.', t: 'Durchgaren', pair: ['suesskartoffel', 'zucchini'], shape: 'drumstick', col: ['#D9A57A', '#F0D5B8'], src: [44] }),

  // ——— FISCH ———
  F('lachs', 'Lachs', 'fisch', 1, 'dha2 d2 b12 2 i1 fa2', { d: 'Fettreicher Fisch und eine der besten Quellen für DHA. Einer der häufigeren Auslöser bei Fischreaktionen – das Handbuch empfiehlt, mit Kabeljau zu beginnen.', t: '12–15 Min. backen', a: 'fisch', pair: ['suesskartoffel', 'brokkoli', 'kartoffel', 'dill'], shape: 'fish', col: ['#E08A6A', '#C9644A'], src: [32, 47, 60, 120] }),
  F('kabeljau', 'Kabeljau', 'fisch', 1, 'i2 b12 1 dha1', { d: 'Magerer, milder Weißfisch und eine gute Jodquelle – im Handbuch der empfohlene Einstiegsfisch.', t: '15–20 Min. im Ofen', a: 'fisch', pair: ['karotte', 'kartoffel', 'zitrone'], shape: 'fish', col: ['#E9E2D2', '#A8A090'], src: [47, 60, 117] }),
  F('sardine', 'Sardine (Dose)', 'fisch', 1, 'dha2 ca2 d2 b12 2 fe1 fa2', { d: 'Kleiner Fisch mit wenig Schadstoffen, viel DHA und Calcium – die weichen Gräten der Dosensardinen können mitpüriert werden.', p: ['ruehren', 'backen', 'puerieren'], t: 'Bereits gegart (Dose)', a: 'fisch', blw: 'Zerdrückt auf Toaststreifen oder in Bratlingen/Stangen.', warn: 'Dosensardinen mit möglichst wenig Salz wählen (Etikett prüfen) und Portionen klein halten.', pair: ['avocado', 'kartoffel', 'tomate', 'ricotta'], shape: 'fish', col: ['#7A8EA0', '#C0CAD2'], src: [51, 76, 119, 129, 132] }),
  F('makrele', 'Makrele', 'fisch', 2, 'dha2 d2 b12 2 fa2', { d: 'Sehr DHA-reich. Nur frische oder naturbelassene Makrele – geräucherte ist zu salzig.', t: '12–15 Min. backen', a: 'fisch', warn: 'Geräucherte Makrele ist sehr salzig – im 1. Lebensjahr meiden.', pair: ['kartoffel', 'brokkoli'], shape: 'fish', col: ['#5E7A8E', '#A8B8C2'], src: [37, 47, 132] }),
  F('forelle', 'Forelle', 'fisch', 1, 'dha1 d1 b12 2', { d: 'Regional verfügbar, mild und zart.', t: '12–15 Min. dämpfen/backen', a: 'fisch', pair: ['kartoffel', 'gurke'], shape: 'fish', col: ['#A8906E', '#D9C9AE'], src: [] }),
  F('seelachs', 'Seelachs', 'fisch', 1, 'i2 b12 1', { d: 'Preiswerter, magerer Seefisch mit Jod. Ideal für selbstgemachte Fischstäbchen.', t: '10–15 Min.', a: 'fisch', pair: ['kartoffel', 'erbsen'], shape: 'fish', col: ['#C9C2B2', '#8E8678'], src: [] }),

  // ——— MEERESFRÜCHTE ———
  F('garnele', 'Garnele', 'meeresfruechte', 3, 'zn1 b12 1 i1', { d: 'Krustentier und Auslöser der meisten schweren Schalentierreaktionen – gezielt, einzeln und vollständig gegart einführen.', t: 'Vollständig durchgaren', a: 'schalentiere', r: 2, rn: 'Ganze Garnelen sind gummiartig und rund – fein gehackt in Bratlingen oder püriert.', blw: 'Fein gehackt in weichen Bratlingen.', pair: ['zucchini', 'kartoffel'], shape: 'shrimp', col: ['#E08A6A', '#F0B8A0'], src: [54, 61] }),
  F('miesmuschel', 'Miesmuschel', 'meeresfruechte', 3, 'fe2 zn2 b12 2 i2', { d: 'Weichtier mit viel Eisen und B12. Nur frisch, geschlossen gekauft und vollständig gegart.', t: 'Garen, bis alle Schalen offen sind', a: 'schalentiere', r: 2, rn: 'Gummiartig – fein gehackt in Saucen.', blw: 'Fein gehackt in Saucen.', pair: ['tomate', 'nudeln_dinkel'], shape: 'shell', col: ['#2E3446', '#D9A07A'], src: [61] }),
  F('tintenfisch', 'Tintenfisch', 'meeresfruechte', 4, 'zn1 b12 2', { d: 'Weichtier; Textur sehr zäh. Erst später und fein verarbeitet.', t: 'Lange schmoren', a: 'schalentiere', r: 2, rn: 'Ringe sind zäh und rund – meiden.', blw: 'Nur fein gehackt in Saucen.', pair: ['tomate'], shape: 'shell', col: ['#E8DED0', '#A89A8A'], src: [61] }),

  // ——— EIER ———
  F('ei', 'Hühnerei', 'eier', 1, 'ch2 b12 1 d1 fa1 fe1 i1', { d: 'Eigelb und Eiweiß gemeinsam früh einführen – immer vollständig durchgegart. Das Eigelb ist eine der besten Cholinquellen.', a: 'ei', blw: 'Omelett in Streifen, hartgekochtes Ei längs geviertelt, oder zerdrückt auf Toast.', warn: 'Nie roh oder weich (kein Spiegelei mit flüssigem Dotter, kein Tiramisu) – Salmonellenrisiko.', pair: ['avocado', 'spinat', 'kartoffel', 'banane'], shape: 'egg', col: ['#F0E6D2', '#E0A93A'], src: [52, 57, 81, 95, 96, 97, 98] }),
  F('wachtelei', 'Wachtelei', 'eier', 3, 'ch2 b12 1 fe1', { d: 'Klein und dekorativ – allergologisch nicht mit Hühnerei austauschbar.', t: '4–5 Min. hart kochen', a: 'ei', r: 2, rn: 'Rund und klein: hartgekocht immer längs vierteln.', blw: 'Hartgekocht, längs geviertelt.', pair: ['spargel'], shape: 'egg', col: ['#E8DCC8', '#7A6450'], src: [] }),

  // ——— GETREIDE ———
  F('hafer', 'Haferflocken', 'getreide', 1, 'fe1 zn2 fi2', { d: 'Nährstoffreich und cremig. Enthält Gluten-ähnliche Proteine (Avenin) und ist oft mit Gluten verunreinigt.', t: 'Zarte Flocken 3–5 Min. köcheln', gl: true, blw: 'Als dicker Porridge zum Selberlöffeln, Hafer-Bananen-Pfannkuchen oder Ofen-Sticks.', pair: ['banane', 'birne', 'mandel', 'heidelbeere'], shape: 'grain', col: ['#D9C29A', '#B8A070'], src: [27, 45, 138, 139] }),
  F('hirse', 'Hirse', 'getreide', 1, 'fe1 zn1 fi1', { d: 'Glutenfrei, mild und für Getreide verhältnismäßig eisenreich (Nicht-Häm-Eisen). Mit Vitamin C kombinieren.', p: ['einweichen', 'kochen'], t: '10–12 Min. köcheln + 5 Min. quellen', blw: 'Als dicker Brei, Bratlinge oder in Pfannkuchen.', pair: ['kuerbis', 'pflaume', 'orange', 'paprika'], shape: 'grain', col: ['#E3C66A', '#B89A4A'], src: [27, 43, 133, 135] }),
  F('dinkel', 'Dinkel', 'getreide', 1, 'fe1 zn1 fi1', { d: 'Glutenhaltiges Getreide, eng mit Weizen verwandt (enthält Weizenallergene!). Als Grieß, Flocken oder Nudeln.', t: 'Grieß 3–5 Min., Nudeln nach Packung', gl: true, a: 'weizen', pair: ['tomate', 'erbsen', 'butter'], shape: 'grain', col: ['#C9A870', '#8E7450'], src: [65, 138] }),
  F('nudeln_dinkel', 'Vollkornnudeln', 'getreide', 1, 'fe1 zn1 fi2', { d: 'Weich gekocht ein einfaches Fingerfood. Weizen- oder Dinkelnudeln enthalten Weizenallergene.', t: '2 Min. länger als auf der Packung', gl: true, a: 'weizen', blw: 'Große Formen (Fusilli, Penne, Lasagnestreifen) weich gekocht.', blw3: 'Kleine Formen, weich.', pair: ['tomate', 'erbsen', 'ricotta', 'sardine'], shape: 'pasta', col: ['#D9B87A', '#B8945A'], src: [65, 129] }),
  F('weizen', 'Weizen (Brot/Grieß)', 'getreide', 1, 'fe1 zn1 fi1', { d: 'Eines der Top-9-Allergene. Laut Leitlinien muss Weizen nicht hinausgezögert werden; das Handbuch schlägt einen späteren Start vor.', t: 'Grieß 3–5 Min.', gl: true, a: 'weizen', ev: 'kontrovers', blw: 'Toast- oder Sauerteigbrot ohne harte Rinde in Fingerstreifen (leicht getoastet zerfällt es weniger klumpig).', r: 1, rn: 'Weiches, frisches Brot kann im Mund verklumpen – leicht getoastet in Streifen anbieten.', pair: ['erdnuss', 'avocado', 'ei'], shape: 'bread', col: ['#C99A5A', '#E8D0A0'], src: [17, 54, 65] }),
  F('buchweizen', 'Buchweizen', 'getreide', 1, 'fe1 zn1 fi1', { d: 'Glutenfreies Pseudogetreide mit kräftigem Geschmack; als Mehl ideal für Waffeln und Pfannkuchen.', t: 'Mehl: im Teig backen', pair: ['banane', 'ei', 'spinat'], shape: 'grain', col: ['#8E6A4A', '#C9A47A'], src: [27, 114, 122, 126] }),
  F('quinoa', 'Quinoa', 'getreide', 2, 'fe1 zn1 fi1', { d: 'Glutenfreies Pseudogetreide mit hochwertigem Eiweiß. Gründlich waschen (Saponine).', t: 'Gewaschen 12–15 Min. kochen', blw: 'In Bratlingen oder als klebriger Brei; lose Körner zum Selberpicken ab ca. 8 Monaten.', pair: ['kuerbis', 'kichererbsen', 'paprika'], shape: 'grain', col: ['#E0CFA0', '#B8A070'], src: [27, 45, 138] }),
  F('amaranth', 'Amaranth', 'getreide', 2, 'fe1 zn1 ca1', { d: 'Winziges Pseudogetreide; gepufft oder als Mehl.', t: '20–25 Min. kochen', pair: ['apfel', 'birne'], shape: 'grain', col: ['#D9B07A', '#A87A4A'], src: [27, 76] }),
  F('reis', 'Reis', 'getreide', 1, 'fi1', { d: 'Glutenfrei und gut verträglich, kann aber anorganisches Arsen enthalten – abwechseln statt täglich.', t: '15–20 Min. (in reichlich Wasser kochen, abgießen)', warn: 'Reis kann anorganisches Arsen enthalten (BfR): Reisdrinks und Reiswaffeln für Säuglinge meiden, Reis nur im Wechsel mit anderen Getreiden.', blw: 'Als klebrige Reisbällchen-Sticks oder in Bratlingen.', pair: ['haehnchenkeule', 'linsen'], shape: 'grain', col: ['#F0EADB', '#C9C0A8'], src: [70, 76] }),
  F('polenta', 'Mais (Polenta)', 'getreide', 2, 'fi1', { d: 'Glutenfreier Maisgrieß; abgekühlt schnittfest – perfekt für Sticks.', t: '5–10 Min. köcheln, fest werden lassen', blw: 'Abgekühlt in dicke Sticks geschnitten, kurz angebraten.', pair: ['tomate', 'ricotta'], shape: 'grain', col: ['#E8C24A', '#C9A030'], src: [65] }),
  F('gerste', 'Gerste', 'getreide', 2, 'fi2 zn1', { d: 'Glutenhaltig, kräftig; als Graupen in Eintöpfen.', t: '30–40 Min. kochen', gl: true, pair: ['karotte', 'rind'], shape: 'grain', col: ['#C9B07A', '#8E7A50'], src: [65] }),
  F('roggen', 'Roggen (Sauerteigbrot)', 'getreide', 2, 'fi2 zn1 fe1', { d: 'Glutenhaltig; als echtes Sauerteigbrot durch die Fermentation gut bekömmlich.', p: ['backen'], t: 'Fertig gebacken', gl: true, blw: 'Weiche Krume ohne Rinde in Streifen, leicht getoastet.', r: 1, rn: 'Harte Rinde entfernen.', pair: ['avocado', 'ei', 'ricotta'], shape: 'bread', col: ['#8E6A4A', '#C9A47A'], src: [45, 65] }),
  F('kamut', 'Kamut (Khorasan)', 'getreide', 3, 'fe1 zn1 fi1', { d: 'Urweizen – enthält Weizenallergene und Gluten. Als eingeweichte Flocken.', p: ['einweichen', 'kochen'], t: 'Einweichen, 2–3 Min. köcheln', gl: true, a: 'weizen', pair: ['apfel', 'zimt', 'heidelbeere'], shape: 'grain', col: ['#D9B87A', '#A88A5A'], src: [137, 138] }),

  // ——— HÜLSENFRÜCHTE ———
  F('linsen', 'Rote Linsen', 'huelsen', 1, 'fe2 zn1 fi2', { d: 'Zerfallen beim Kochen zu Brei – ohne Einweichen. Pflanzliches Eisen: mit Vitamin C kombinieren.', p: ['kochen', 'puerieren'], t: '12–15 Min. kochen', blw: 'Als dicker Dal zum Selberlöffeln oder in Bratlingen.', pair: ['suesskartoffel', 'kokos', 'zitrone', 'paprika'], shape: 'legume', col: ['#D9774E', '#E8A07A'], src: [27, 45, 65] }),
  F('kichererbsen', 'Kichererbsen', 'huelsen', 1, 'fe1 zn1 fi2', { d: 'Vielseitig als Hummus oder Bratling. Gut eingeweicht und weich gekocht besser verträglich.', p: ['einweichen', 'kochen', 'puerieren'], t: 'Eingeweicht 60–90 Min. (Dose: abspülen)', r: 2, rn: 'Ganze Kichererbsen sind rund und fest – immer zerdrücken.', blw: 'Als Hummus auf Toast, in Bratlingen oder flachgedrückt.', blw3: 'Einzeln mit der Gabel zerdrückt.', pair: ['tahini', 'zitrone', 'brokkoli'], shape: 'legume', col: ['#D9B87A', '#B8945A'], src: [12, 45] }),
  F('weisse_bohnen', 'Weiße Bohnen', 'huelsen', 2, 'fe1 ca1 fi2', { d: 'Cremig zerdrückt ein milder Dip.', t: 'Eingeweicht 60 Min. (Dose: abspülen)', r: 1, rn: 'Zerdrückt oder flachgedrückt anbieten.', pair: ['tomate', 'zucchini'], shape: 'legume', col: ['#EDE6D6', '#C9BFA8'], src: [27] }),
  F('bohnen_schwarz', 'Schwarze Bohnen', 'huelsen', 2, 'fe1 fi2', { d: 'Kräftig im Geschmack; Schale ggf. zerdrücken.', t: 'Eingeweicht 60–90 Min.', r: 1, rn: 'Zerdrücken.', pair: ['mais', 'avocado', 'suesskartoffel'], shape: 'legume', col: ['#2E2A2E', '#5A4A4E'], src: [27] }),
  F('kidneybohnen', 'Kidneybohnen', 'huelsen', 2, 'fe1 fi2', { d: 'Roh giftig (Lektine) – nur vollständig gekocht bzw. aus der Dose.', t: 'Eingeweicht, 10 Min. sprudelnd + 60 Min. kochen', r: 1, rn: 'Zerdrücken.', warn: 'Rohe oder nur angegarte Kidneybohnen enthalten Phasin – immer vollständig kochen.', pair: ['rind', 'tomate'], shape: 'legume', col: ['#8E2E2E', '#B85A5A'], src: [] }),
  F('erdnuss', 'Erdnuss (Mus)', 'huelsen', 1, 'fa2 zn1 fi1', { d: 'Botanisch eine Hülsenfrucht. Frühe, regelmäßige Gabe kann laut Studien (z. B. LEAP) das Allergierisiko senken. Nur als verdünntes Mus.', p: ['ruehren'], t: 'Kein Garen nötig', a: 'erdnuss', r: 2, rn: 'Ganze Erdnüsse und Stücke: Erstickungsgefahr. Mus nie pur als Klecks – klebt am Gaumen.', blw: 'Hauchdünn auf Toast- oder Pfannkuchenstreifen, oder verdünnt in Brei.', brei: '¼–1 TL 100 % Erdnussmus mit warmem Wasser/Milch glatt rühren und unter bekannten Brei mischen.', warn: 'Bei mittelschwerer bis schwerer Neurodermitis oder bekannter Ei-Allergie vor der Erdnuss-Einführung ärztlich abklären lassen.', pair: ['banane', 'hafer', 'apfel'], shape: 'jar', col: ['#B8844A', '#E8C9A0'], src: [17, 54, 58, 82, 99] }),
  F('edamame', 'Edamame', 'huelsen', 2, 'fe1 zn1 fi2 ca1', { d: 'Junge Sojabohnen – Allergen Soja. Geschält und püriert gut für den Einstieg.', t: '5 Min. kochen', a: 'soja', r: 2, rn: 'Ganze Bohnen sind rund – zerdrücken.', blw: 'Zerdrückt als Mus.', pair: ['erbsen', 'avocado'], shape: 'pod', col: ['#6F8F3F', '#A9BF6E'], src: [62] }),
  F('tofu', 'Tofu', 'huelsen', 1, 'fe1 ca2 zn1', { d: 'Weicher, calciumreicher Sojaquark (bei Calciumsulfat-Fällung). Allergen Soja.', p: ['backen', 'pfanne', 'roh'], t: 'Natur kurz anbraten oder backen', a: 'soja', blw: 'Fester Tofu in dicken Sticks, kurz gebacken.', pair: ['brokkoli', 'sesam'], shape: 'block', col: ['#EDE6D2', '#C9BFA0'], src: [62] }),
  F('tempeh', 'Tempeh', 'huelsen', 2, 'fe1 zn1 fi1', { d: 'Fermentierte Sojabohnen; laut Handbuch ein sanfter Soja-Einstieg. Durchgaren.', p: ['daempfen', 'puerieren'], t: '10 Min. dämpfen', a: 'soja', blw: 'Gedämpft und zerdrückt, oder fein in Bratlingen.', r: 1, rn: 'Fest – zerdrücken oder fein verarbeiten.', pair: ['kuerbis', 'brokkoli'], shape: 'block', col: ['#C9A87A', '#8E7450'], src: [27, 62] }),

  // ——— NÜSSE ———
  F('mandel', 'Mandel (Mus/gemahlen)', 'nuesse', 1, 'fa2 ca1 zn1', { d: 'Schalenfrucht – jede Nusssorte wird einzeln eingeführt. Nur als feines Mus oder Mehl.', a: 'nuesse', r: 2, rn: 'Ganze oder gehackte Nüsse: hohe Erstickungsgefahr. Mus nie pur.', pair: ['hafer', 'hirse', 'birne'], shape: 'nut', col: ['#C9925A', '#8E5A3A'], src: [17, 59, 135, 137] }),
  F('cashew', 'Cashew (Mus)', 'nuesse', 1, 'fa2 zn1 fe1', { d: 'Cremig und mild; häufig mit Pistazie kreuzreagierend.', a: 'nuesse', r: 2, rn: 'Nur als verdünntes Mus oder fein gemahlen.', pair: ['kuerbis', 'hafer'], shape: 'nut', col: ['#E8D0A0', '#B8945A'], src: [27, 59] }),
  F('haselnuss', 'Haselnuss (Mus)', 'nuesse', 1, 'fa2 fi1', { d: 'Aromatisch; pures Haselnussmus ohne Zucker und Kakao verwenden.', a: 'nuesse', r: 2, rn: 'Nur als Mus oder Mehl.', pair: ['banane', 'hafer'], shape: 'nut', col: ['#A8743E', '#6E4A2E'], src: [59] }),
  F('walnuss', 'Walnuss (gemahlen)', 'nuesse', 1, 'o3 2 fa2', { d: 'Liefert pflanzliches Omega-3 (ALA). Fein gemahlen in Brei oder Teig.', a: 'nuesse', r: 2, rn: 'Nur fein gemahlen.', pair: ['apfel', 'hafer'], shape: 'nut', col: ['#A87A4A', '#6E4A2E'], src: [48, 59] }),
  F('pistazie', 'Pistazie (gemahlen)', 'nuesse', 2, 'fa1 fe1', { d: 'Ungesalzen und fein gemahlen. Kreuzreaktionen mit Cashew häufig.', a: 'nuesse', r: 2, rn: 'Nur fein gemahlen.', pair: ['joghurt', 'birne'], shape: 'nut', col: ['#8FA05A', '#B8945A'], src: [59] }),
  F('paranuss', 'Paranuss (gemahlen)', 'nuesse', 3, 'fa2', { d: 'Extrem selenreich – nur gelegentlich und in Mini-Mengen.', a: 'nuesse', r: 2, rn: 'Nur fein gemahlen.', warn: 'Sehr hoher Selengehalt: Paranüsse nur selten und in sehr kleinen Mengen.', pair: ['hafer'], shape: 'nut', col: ['#8E6A4A', '#E8D0B0'], src: [59] }),
  F('kokos', 'Kokos (Milch/Raspel)', 'nuesse', 1, 'fa2 fi1', { d: 'Botanisch keine Schalenfrucht (Steinfrucht). Kokosmilch macht Breie cremig; Fett ist überwiegend gesättigt.', p: ['ruehren', 'kochen'], t: 'Kein Garen nötig', r: 1, rn: 'Raspeln für Anfänger fein mahlen.', diet: 'plant', pair: ['linsen', 'chiasamen', 'hirse', 'mango'], shape: 'coconut', col: ['#F0EADB', '#8E6A4A'], src: [35, 59, 116, 124] }),

  // ——— SAMEN ———
  F('sesam', 'Sesam (gemörsert)', 'samen', 1, 'ca2 fe1 zn1 fa2', { d: 'Top-9-Allergen. Als helles Tahini verdünnt oder gemörsert – ganze Samen werden oft unverdaut ausgeschieden.', p: ['ruehren', 'mahlen'], t: 'Kein Garen nötig', a: 'sesam', r: 2, rn: 'Tahini nie pur als Klecks – verdünnen oder hauchdünn streichen.', brei: '½–1 TL Tahini mit warmem Wasser glatt rühren und unter Mus mischen.', pair: ['birne', 'kichererbsen', 'banane'], shape: 'jar', col: ['#D9B87A', '#F0E0C0'], src: [27, 36, 51, 58, 101, 122] }),
  F('tahini', 'Tahini (Sesammus)', 'samen', 1, 'ca2 fe1 zn1 fa2', { d: 'Pures Sesammus – das einfachste Produkt für die Sesam-Einführung.', p: ['ruehren'], t: 'Kein Garen nötig', a: 'sesam', r: 2, rn: 'Nur verdünnt oder hauchdünn.', brei: '½–1 TL glatt gerührt unter Birnen- oder Kürbismus.', pair: ['birne', 'banane', 'kichererbsen'], shape: 'jar', col: ['#C9A06A', '#F0E0C0'], src: [58, 101, 122] }),
  F('kuerbiskerne', 'Kürbiskerne (gemahlen)', 'samen', 1, 'fe2 zn2 fa1', { d: 'Pflanzliche Eisen- und Zinkquelle. Fein gemahlen als „Sprinkle“, der glitschigem Fingerfood Halt gibt.', p: ['mahlen', 'einweichen'], t: 'Fein mahlen', r: 2, rn: 'Ganze oder grob gehackte Kerne: Erstickungsgefahr – nur als feines Mehl oder Mus.', pair: ['avocado', 'hafer', 'birne'], shape: 'seed', col: ['#5E7A45', '#A8B77F'], src: [43, 45, 88, 90, 139] }),
  F('hanfsamen', 'Hanfsamen (geschält)', 'samen', 4, 'o3 2 fa1 zn1', { d: 'Liefert ALA-Omega-3 und Eiweiß. Der Herstellerhinweis „nicht für Säuglinge“ hat einen Grund: THC-Spuren.', p: ['ruehren'], t: 'Kein Garen nötig', ev: 'kontrovers', warn: 'Das Handbuch bezeichnet den Warnhinweis als reine Haftungsfrage. Das BfR hat jedoch wiederholt THC-Gehalte in Hanflebensmitteln gefunden, die für Kleinkinder relevant sein können. FIRST BITES folgt dem Herstellerhinweis: im 1. Lebensjahr nicht empfohlen.', pair: ['avocado', 'hafer'], shape: 'seed', col: ['#B8B07A', '#7E7A4A'], src: [76, 88, 135] }),
  F('chiasamen', 'Chiasamen', 'samen', 2, 'o3 2 fi2 ca1', { d: 'Binden sehr viel Flüssigkeit. Liefern ALA (kein DHA). Nur vollständig gequollen und in kleinen Mengen.', p: ['einweichen', 'kochen'], t: 'Mind. 15–30 Min. in reichlich Flüssigkeit quellen', ev: 'kontrovers', r: 1, rn: 'Trockene Chiasamen quellen nach – nur vollständig gequollen als Gel anbieten.', warn: 'Kleine Mengen (z. B. 1 TL) genügen; ausreichend Flüssigkeit anbieten. Ein Verstopfungsmittel ersetzen sie nicht – bei anhaltender Verstopfung ärztlich abklären.', pair: ['kokos', 'birne', 'trockenpflaume'], shape: 'seed', col: ['#4A4A4E', '#8E8E92'], src: [27, 48, 51, 70, 71, 124, 125] }),
  F('leinsamen', 'Leinsamen (geschrotet)', 'samen', 2, 'o3 2 fi2', { d: 'ALA-Omega-3 und Ballaststoffe – nur geschrotet und in kleinen Mengen.', p: ['mahlen', 'ruehren'], t: 'Frisch geschrotet unterrühren', r: 1, rn: 'Ganze Samen quellen – geschrotet und mit Flüssigkeit.', pair: ['hafer', 'apfel'], shape: 'seed', col: ['#8E6A3E', '#C9A06A'], src: [27, 48] }),
  F('sonnenblumenkerne', 'Sonnenblumenkerne (Mus)', 'samen', 2, 'zn1 fa2', { d: 'Nussfreie Alternative zu Nussmus.', p: ['ruehren'], t: 'Kein Garen nötig', r: 2, rn: 'Nur als verdünntes Mus.', pair: ['banane', 'hafer'], shape: 'seed', col: ['#5A5450', '#C9C0A8'], src: [] }),

  // ——— MILCHPRODUKTE ———
  F('joghurt', 'Naturjoghurt (3,8 %)', 'milch', 1, 'ca2 b12 1 i1 fa1', { d: 'Fermentiertes Milchprodukt – ein guter Einstieg in das Allergen Kuhmilch. Ungesüßt und vollfett wählen.', p: ['ruehren'], t: 'Kühl oder zimmerwarm', a: 'milch', blw: 'Vom Vorladelöffel oder als Dip zu weichen Gemüse-Sticks.', pair: ['aprikose', 'birne', 'heidelbeere'], shape: 'jar', col: ['#F3EFE6', '#D9D0BF'], src: [27, 36, 50, 63, 64, 116] }),
  F('butter', 'Butter', 'milch', 1, 'fa1 a1', { d: 'Enthält kaum Milcheiweiß – gute Verträglichkeit sagt nichts über die allgemeine Milchverträglichkeit aus.', p: ['ruehren'], t: 'Nach dem Garen zugeben', a: 'milch', pair: ['kartoffel', 'brokkoli', 'hirse'], shape: 'butter', col: ['#F0DC8A', '#E8C96A'], src: [36, 63, 64, 113] }),
  F('ricotta', 'Ricotta', 'milch', 1, 'ca1 fa1 b12 1', { d: 'Salzarmer Frischkäse; im Handbuch der empfohlene Käse-Einstieg.', p: ['ruehren', 'backen'], t: 'Pasteurisiert, roh oder gebacken', a: 'milch', blw: 'Dünn auf Toaststreifen oder unter Pasta.', pair: ['erbsen', 'tomate', 'sardine'], shape: 'cheese', col: ['#F3EFE6', '#E0D8C8'], src: [40, 64, 129] }),
  F('mozzarella', 'Mozzarella', 'milch', 2, 'ca2 b12 1', { d: 'Mild und salzarm.', p: ['roh'], t: 'Pasteurisiert', a: 'milch', r: 1, rn: 'Gummiartig: dünne breite Streifen oder gerieben/geschmolzen.', blw: 'Dünne Streifen oder geschmolzen.', pair: ['tomate', 'nudeln_dinkel'], shape: 'cheese', col: ['#F3EFE6', '#D9D0BF'], src: [40] }),
  F('huettenkaese', 'Hüttenkäse', 'milch', 2, 'ca1 b12 1', { d: 'Körnig, mild und salzarm.', p: ['roh'], t: 'Pasteurisiert', a: 'milch', pair: ['pfirsich', 'gurke'], shape: 'jar', col: ['#F3EFE6', '#E0D8C8'], src: [40] }),
  F('kuhmilch', 'Kuhmilch', 'milch', 1, 'ca2 b12 1 i1', { d: 'Im 1. Lebensjahr nur in kleinen Mengen zum Kochen (z. B. Milch-Getreide-Brei); als Getränk erst ab 12 Monaten.', p: ['kochen'], t: 'Pasteurisiert, im Brei erhitzt', a: 'milch', warn: 'Keine Rohmilch. Als Hauptgetränk erst ab 12 Monaten und auch dann in moderaten Mengen (Eisenmangelrisiko).', pair: ['hafer', 'dinkel'], shape: 'jar', col: ['#F6F3EB', '#D9D0BF'], src: [63, 64] }),
  F('ziegenkaese', 'Ziegenfrischkäse', 'milch', 3, 'ca1 fa1', { d: 'Würzig; Ziegenmilch kreuzreagiert stark mit Kuhmilch. Nur pasteurisierte, milde Frischkäse.', p: ['roh'], t: 'Pasteurisiert', a: 'milch', pair: ['rote_bete', 'birne'], shape: 'cheese', col: ['#F3EFE6', '#C9C0A8'], src: [40] }),

  // ——— ÖLE & FETTE ———
  F('rapsoel', 'Rapsöl', 'fette', 1, 'o3 2 fa2', { d: 'Von deutschen Fachgesellschaften für die Beikost empfohlen: günstiges Fettsäuremuster mit ALA-Omega-3. Das Handbuch sieht es kritisch.', p: ['ruehren'], t: 'Nach dem Garen 1 TL zugeben', ev: 'kontrovers', warn: 'Netzwerk Gesund ins Leben und DGE empfehlen Rapsöl für Beikost. Richtig ist: ALA ersetzt kein DHA – dafür sind Fisch bzw. Algenöl nötig. Beides schließt sich nicht aus.', pair: ['karotte', 'kartoffel', 'rind'], shape: 'drop', col: ['#E8D05A', '#C9B03A'], src: [37, 38] }),
  F('olivenoel', 'Olivenöl (nativ extra)', 'fette', 1, 'fa2', { d: 'Reich an einfach ungesättigten Fettsäuren; ideal zum Verfeinern.', p: ['ruehren'], t: 'Nach dem Garen zugeben', pair: ['tomate', 'brokkoli', 'kabeljau'], shape: 'drop', col: ['#A8A040', '#6E7A2E'], src: [10, 27, 36] }),
  F('ghee', 'Ghee', 'fette', 1, 'fa1 a1', { d: 'Geklärte Butter, hoch erhitzbar. Überwiegend gesättigte Fette – als Abwechslung gut, nicht als einzige Fettquelle.', p: ['pfanne', 'ruehren'], t: 'Zum Braten oder unterrühren', ev: 'kontrovers', warn: 'Gegen Ghee in Maßen spricht nichts. Fachgesellschaften empfehlen als Basis aber pflanzliche Öle mit ungesättigten Fettsäuren (z. B. Rapsöl).', pair: ['kuerbis', 'hirse', 'ei'], shape: 'butter', col: ['#E8C24A', '#C9A030'], src: [36, 94] }),
  F('kokosoel', 'Kokosöl (nativ)', 'fette', 1, 'fa1', { d: 'Aromatisch, überwiegend gesättigte Fettsäuren. Abwechselnd mit Pflanzenölen nutzen.', p: ['pfanne', 'ruehren'], t: 'Zum Braten oder unterrühren', pair: ['linsen', 'kuerbis'], shape: 'butter', col: ['#F3EFE6', '#D9D0BF'], src: [35, 80] }),
  F('leinoel', 'Leinöl', 'fette', 2, 'o3 2', { d: 'Sehr ALA-reich, aber hitzeempfindlich und schnell ranzig – nur kalt, kleine Flaschen, im Kühlschrank.', p: ['ruehren'], t: 'Nur kalt unterrühren', pair: ['kartoffel', 'quark'], shape: 'drop', col: ['#D9B03A', '#A8802E'], src: [48] }),

  // ——— FERMENTIERT ———
  F('kefir', 'Kefir', 'fermentiert', 1, 'ca2 b12 1', { d: 'Fermentierte Milch mit lebenden Kulturen. Anfangs nur ¼ TL unter Bekanntes, langsam steigern.', p: ['ruehren'], t: 'Pasteurisierte Milch als Basis', a: 'milch', diet: 'animal', pair: ['banane', 'heidelbeere'], shape: 'jar', col: ['#F3EFE6', '#C9D0C0'], src: [27, 49, 50, 63] }),
  F('sauerkraut', 'Sauerkraut', 'fermentiert', 3, 'c1 fi1', { d: 'Milchsauer vergoren; sauer, aber auch salzig. Nur als kleiner Geschmackstupfer.', p: ['ruehren'], t: 'Roh als Kostprobe oder gekocht', ev: 'kontrovers', warn: 'Sauerkraut enthält viel Salz. Für Säuglinge genügen Kostproben; die probiotische Wirkung auf das Baby-Mikrobiom ist nicht ausreichend belegt.', r: 1, rn: 'Fasern sehr fein hacken.', pair: ['kartoffel', 'apfel'], shape: 'leaf', col: ['#D9D6A0', '#A8A86E'], src: [49, 50] }),
  F('sauerteigbrot', 'Sauerteigbrot (Dinkel/Weizen)', 'fermentiert', 1, 'fi1 zn1 fe1', { d: 'Die lange Teigführung baut Phytinsäure ab. Enthält Gluten und – bei Dinkel/Weizen – Weizenallergene.', p: ['backen'], t: 'Fertig gebacken, leicht getoastet', gl: true, a: 'weizen', diet: 'plant', blw: 'Ohne Rinde in Fingerstreifen, leicht getoastet; hauchdünn mit Mus oder Avocado.', r: 1, rn: 'Harte Rinde entfernen; frisches Brot kann verklumpen.', pair: ['avocado', 'ei', 'erdnuss', 'sardine'], shape: 'bread', col: ['#B8844A', '#E8D0A0'], src: [17, 45, 65] }),
  F('ziegenjoghurt', 'Schaf-/Ziegenjoghurt', 'fermentiert', 2, 'ca2 fa1', { d: 'Mild-säuerlich; Achtung: kreuzreagiert stark mit Kuhmilch und ist kein Ersatz bei Kuhmilchallergie.', p: ['ruehren'], t: 'Pasteurisiert', a: 'milch', diet: 'animal', pair: ['rote_bete', 'aprikose'], shape: 'jar', col: ['#F3EFE6', '#E0D8C8'], src: [116] }),
  F('quark', 'Speisequark', 'milch', 4, 'ca1 b12 1', { d: 'Sehr eiweißreich. Im 1. Lebensjahr wegen der hohen Eiweißmenge nur selten und in kleinen Mengen.', p: ['ruehren'], t: 'Pasteurisiert', a: 'milch', warn: 'Quark ist im 1. Lebensjahr wegen der hohen Proteinzufuhr nicht als regelmäßige Mahlzeit gedacht.', pair: ['leinoel', 'kartoffel'], shape: 'jar', col: ['#F3EFE6', '#D9D0BF'], src: [] }),

  // ——— KRÄUTER/GEWÜRZE (Gemüse-Kategorie, botanisch Pflanzen) ———
  F('dill', 'Dill', 'gemuese', 1, 'c1', { d: 'Frisches Küchenkraut – schult den Geschmack ganz ohne Salz.', p: ['ruehren'], t: 'Frisch fein gehackt', pair: ['lachs', 'ei', 'gurke'], shape: 'herb', col: ['#5E7A45', '#8FAE5F'], src: [27, 98] }),
  F('petersilie', 'Petersilie', 'gemuese', 1, 'c2 fe1', { d: 'Vitamin-C-reich; fein gehackt in Hackfleisch und Saucen.', p: ['ruehren'], t: 'Frisch fein gehackt', pair: ['rind', 'kartoffel'], shape: 'herb', col: ['#3F5E36', '#6E8A53'], src: [27, 109] }),
  F('minze', 'Minze', 'gemuese', 2, 'c1', { d: 'Frisch zu Erbsen, Melone und Joghurt.', p: ['ruehren'], t: 'Frisch fein gehackt', pair: ['erbsen', 'joghurt', 'wassermelone'], shape: 'herb', col: ['#4E7A4E', '#8FBF8A'], src: [27] }),
  F('zimt', 'Ceylon-Zimt', 'gemuese', 1, '', { d: 'Eine Prise rundet Obst und Brei ab. Ceylon-Zimt enthält – anders als Cassia – kaum Cumarin.', p: ['ruehren'], t: 'Eine Prise', pair: ['apfel', 'hafer', 'birne'], shape: 'herb', col: ['#A8643A', '#C98A5A'], src: [27, 136] }),
  F('thymian', 'Thymian', 'gemuese', 1, '', { d: 'Mildes Kraut für Fleisch, Kürbis und Linsen.', p: ['ruehren'], t: 'Frisch oder getrocknet, eine Prise', pair: ['kuerbis', 'haehnchenkeule'], shape: 'herb', col: ['#6E7A55', '#A8B08A'], src: [27, 105] }),
  F('basilikum', 'Basilikum', 'gemuese', 1, 'a1', { d: 'Aromatisch zu Tomate und Zucchini.', p: ['ruehren'], t: 'Frisch fein gehackt', pair: ['tomate', 'zucchini'], shape: 'herb', col: ['#3F6E3A', '#7AA86A'], src: [27] }),
  F('kurkuma', 'Kurkuma', 'gemuese', 2, '', { d: 'Mildes, färbendes Gewürz für Linsen und Reis.', p: ['ruehren'], t: 'Eine Prise', pair: ['linsen', 'kokos'], shape: 'herb', col: ['#D99A2E', '#E8C06A'], src: [27] })
];

export const FOOD_MAP = Object.fromEntries(FOODS.map(f => [f.id, f]));

// Einkaufs-Abteilung je Kategorie (für die Einkaufsliste)
export const SHOP_SECTION = {
  gemuese: 'obstgemuese', obst: 'obstgemuese', fleisch: 'fleischfisch', gefluegel: 'fleischfisch', fisch: 'fleischfisch',
  meeresfruechte: 'fleischfisch', eier: 'milch', milch: 'milch', getreide: 'getreide', huelsen: 'huelsen', nuesse: 'vorrat',
  samen: 'vorrat', fette: 'fette', fermentiert: 'milch'
};

export const SHOP_SECTIONS = [
  { id: 'obstgemuese', name: 'Obst & Gemüse' },
  { id: 'fleischfisch', name: 'Fleisch & Fisch' },
  { id: 'milch', name: 'Milchprodukte & Eier' },
  { id: 'getreide', name: 'Getreide' },
  { id: 'huelsen', name: 'Hülsenfrüchte' },
  { id: 'fette', name: 'Öle & Fette' },
  { id: 'vorrat', name: 'Vorratsprodukte' }
];
