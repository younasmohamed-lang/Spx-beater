// FIRST BITES – Wissensbasis
// Kennzeichnung (ev): 'hb' = Inhalt aus dem Handbuch (in eigenen Worten), 'leit' = wissenschaftlich etablierte Empfehlung,
// 'red' = redaktionelle Erweiterung, 'kont' = kontrovers bzw. nicht ausreichend belegt.

export const EVIDENCE = {
  hb: { label: 'Handbuch', long: 'Inhalt aus dem Beikoststart-Guide, in eigenen Worten zusammengefasst' },
  leit: { label: 'Leitlinie', long: 'Wissenschaftlich etablierte Empfehlung anerkannter Fachstellen' },
  red: { label: 'Redaktion', long: 'Redaktionelle Erweiterung von FIRST BITES' },
  kont: { label: 'Kontrovers', long: 'Kontrovers oder nicht ausreichend belegt – Sicherheit hat Vorrang' }
};

export const SOURCES = {
  HB: 'Balsies, C.: Beikoststart-Guide – Entspannt, darmgesund & unkompliziert durch die ersten Monate. nourish.baby.kitchen (E-Book, 143 S.). Seitenangaben als „S.“.',
  NGIL: 'Netzwerk Gesund ins Leben: Handlungsempfehlungen Ernährung und Bewegung im Säuglingsalter und für stillende Frauen (Koletzko et al., Monatsschr Kinderheilkd, aktualisierte Fassung).',
  DGE: 'Deutsche Gesellschaft für Ernährung (DGE), ÖGE, SGE: D-A-CH-Referenzwerte für die Nährstoffzufuhr.',
  BFR: 'Bundesinstitut für Risikobewertung (BfR): Verbraucherinformationen und Stellungnahmen (u. a. TK-Beeren, Arsen in Reis, THC in Hanflebensmitteln, Estragol in Fencheltee, Cumarin in Zimt, Blei in Wildbret, Nitrat in Spinat).',
  WHO: 'WHO Guideline for complementary feeding of infants and young children 6–23 months of age (2023).',
  ESPGHAN: 'Fewtrell, M. et al.: Complementary Feeding – A Position Paper by the ESPGHAN Committee on Nutrition. J Pediatr Gastroenterol Nutr 2017; 64: 119–132.',
  EAACI: 'Halken, S. et al.: EAACI guideline – Preventing the development of food allergy in infants and young children (2020 update). Pediatr Allergy Immunol 2021; 32: 843–858.',
  S3: 'S3-Leitlinie Allergieprävention (AWMF-Register 009-007), Aktualisierung 2021/2022.',
  ERC: 'European Resuscitation Council Guidelines 2021: Paediatric Life Support (Van de Voorde, P. et al., Resuscitation 2021).',
  LEAP: 'Du Toit, G. et al.: Randomized Trial of Peanut Consumption in Infants at Risk for Peanut Allergy (LEAP). N Engl J Med 2015; 372: 803–813.',
  EFSA: 'EFSA Panel on Dietetic Products, Nutrition and Allergies: Dietary Reference Values (u. a. DHA, Vitamin A, Cholin).',
  BLISS: 'Fangupo, L. J. et al.: A Baby-Led Approach to Eating Solids and Risk of Choking. Pediatrics 2016; 138(4): e20160772.',
  COULT: 'Coulthard, H. et al.: Delayed introduction of lumpy foods to children during the complementary feeding period affects child’s food acceptance and feeding at 7 years of age. Matern Child Nutr 2009; 5: 75–85.',
  NUTRDB: 'Qualitative Nährstoffeinordnung: Bundeslebensmittelschlüssel (BLS) und USDA FoodData Central – ohne exakte Mengenangaben.'
};

// ——— Beikostreife ———
export const READINESS = [
  { id: 'sitzen', title: 'Aufrechtes Sitzen mit wenig Hilfe', text: 'Sitzt z. B. auf deinem Schoß stabil aufrecht, ohne in sich zusammenzusacken.', why: 'Voraussetzung für sicheres Schlucken.', core: true },
  { id: 'kopf', title: 'Sichere Kopf- und Nackenkontrolle', text: 'Hält den Kopf stabil und ruhig und kann ihn klar wegdrehen.', why: 'Zeigt neurologische Reife und erlaubt, „satt“ zu signalisieren.', core: true },
  { id: 'zunge', title: 'Zungenstoßreflex nachgelassen', text: 'Schiebt Nahrung nicht mehr automatisch mit der Zunge heraus.', why: 'Erst dann kann Essen im Mund bleiben und nach hinten transportiert werden.', core: true },
  { id: 'interesse', title: 'Großes Interesse am Essen', text: 'Verfolgt Bissen mit den Augen, greift nach Essen.', core: false },
  { id: 'vorbeugen', title: 'Lehnt sich zum Essen vor', text: 'Kommt dem Löffel oder Essen aktiv entgegen.', core: false },
  { id: 'mund', title: 'Öffnet erwartungsvoll den Mund', text: 'Öffnet den Mund, wenn Essen angeboten wird.', core: false }
];
export const READINESS_SRC = { pages: [8, 11, 87], ev: 'hb', note: 'Deckt sich mit ESPGHAN, WHO und Netzwerk Gesund ins Leben: Beikost nicht vor Beginn des 5. Lebensmonats (17. Woche), in der Regel um den 6. Monat – Reifezeichen sind entscheidend, nicht das Datum.' };

// ——— Greifentwicklung ———
export const GRASP = [
  { id: 'palmar', name: 'Palmarer Griff', sub: 'Ganzhandgriff · ca. 6–8 Monate', text: 'Das Essen wird mit der ganzen Faust umschlossen. Es muss oben deutlich aus der Faust herausschauen, damit dein Baby abbeißen kann.', format: 'Zeigefingerlang und gut fingerdick (ca. 5–6 cm × 1,5–2 cm), weich.', pages: [12, 18] },
  { id: 'rechen', name: 'Rechender Griff', sub: 'Harkengriff · Übergang ca. 7–9 Monate', text: 'Die Finger ziehen Essen wie eine Harke in die Handfläche.', format: 'Weiterhin lange Sticks oder größere, weiche Happen.', pages: [12] },
  { id: 'pinzette', name: 'Pinzettengriff', sub: 'Feinmotorik · ca. ab 9–10 Monaten', text: 'Kleine Stücke werden gezielt mit Daumen und Zeigefinger aufgenommen.', format: 'Weiche, etwa kichererbsengroße Stücke (ca. 1–1,5 cm). Runde Lebensmittel immer längs vierteln oder flach drücken.', pages: [12, 18] }
];

// ——— Ernährungsmethoden ———
export const METHODS = {
  brei: { name: 'Brei', long: 'Baby-led Löffeln', text: 'Fein püriert vom Löffel – dein Baby bestimmt das Tempo. Spätestens um den 9. Monat zusätzlich stückige Kost und Fingerfood.', pages: [13, 14, 21] },
  blw: { name: 'BLW', long: 'Baby-led Weaning', text: 'Von Anfang an weiche Stücke zum Selberessen. Bei passender Form und Konsistenz ist das Verschluckungsrisiko nicht höher als bei Brei (BLISS-Studie).', pages: [13, 15] },
  mix: { name: 'Mix', long: 'The Nourish Mix', text: 'Brei und Fingerfood kombiniert – zuerst Fingerfood, dann Brei. Maximal flexibel im Alltag.', pages: [13, 20] }
};

// ——— Allergene ———
export const ALLERGENS = [
  {
    id: 'ei', name: 'Hühnerei', short: 'Ei',
    forms: ['Hartgekochtes, zerdrücktes Ei in bekanntem Brei', 'Omelett in Streifen (vollständig gestockt)', 'Gebacken in Pfannkuchen, Waffeln, Muffins'],
    intro: 'Mit einer kleinen Menge (¼–1 TL) gut durchgegartem Ei am Vormittag starten, an drei Tagen anbieten und langsam steigern. Eigelb und Eiweiß müssen nicht getrennt werden.',
    science: 'Gut durcherhitztes Hühnerei sollte im 1. Lebensjahr eingeführt und dann regelmäßig gegeben werden (S3-Leitlinie Allergieprävention, EAACI). Rohes oder pasteurisiertes Ei ist nicht geeignet.',
    hb: 'Das Handbuch empfiehlt Ei als erstes Allergen (Woche 2) und bei hohem Risiko zuerst nur Eigelb.',
    pages: [54, 57, 81, 95, 96], src: ['S3', 'EAACI'], foods: ['ei'], keep: 'Danach 1–2× pro Woche beibehalten.'
  },
  {
    id: 'erdnuss', name: 'Erdnuss', short: 'Erdnuss',
    forms: ['100 % Erdnussmus, mit warmem Wasser/Milch verdünnt und in Brei gerührt', 'Im Pfannkuchen- oder Waffelteig', 'Hauchdünn auf Toaststreifen'],
    intro: '¼–1 TL feines Erdnussmus in einen bekannten Brei rühren, morgens/vormittags anbieten und etwa 2 Stunden beobachten. An drei Tagen wiederholen.',
    science: 'Die frühe Einführung kann das Erdnussallergierisiko senken (LEAP-Studie). Bei Säuglingen mit mittelschwerer bis schwerer Neurodermitis oder bekannter Ei-Allergie soll vor der Einführung eine ärztliche Abklärung erfolgen (S3, EAACI). Ganze oder gehackte Erdnüsse niemals.',
    hb: 'Im Handbuch das zweite Allergen (Woche 3).',
    pages: [54, 58, 82, 99], src: ['LEAP', 'S3', 'EAACI'], foods: ['erdnuss'], keep: 'Danach etwa 1× pro Woche beibehalten.'
  },
  {
    id: 'milch', name: 'Kuhmilch', short: 'Milch',
    forms: ['Naturjoghurt (3,8 %) oder Kefir in kleinen Mengen', 'Butter (enthält kaum Milcheiweiß)', 'Milch im Milch-Getreide-Brei', 'Ricotta, Mozzarella (salzarm)'],
    intro: 'Mit einer kleinen Menge Joghurt in bekanntem Brei beginnen und beobachten. Butter allein testet die Milchverträglichkeit nicht.',
    science: 'Milchprodukte können ab Beikoststart in kleinen Mengen Teil der Mahlzeiten sein (z. B. Milch-Getreide-Brei; NGIL). Kuhmilch als Getränk erst ab 12 Monaten – wegen des Eisenmangelrisikos, nicht wegen Allergien. Keine Rohmilch.',
    hb: 'Das Handbuch schlägt einen Stufenplan vor (Butter → Joghurt/Kefir → Käse) und nennt Kuhmilch „ab 12. Monat“ – gemeint ist Milch als Getränk.',
    pages: [54, 63, 64], src: ['NGIL', 'ESPGHAN'], foods: ['joghurt', 'butter', 'kuhmilch', 'ricotta', 'kefir'], keep: 'Regelmäßig im Speiseplan halten.'
  },
  {
    id: 'weizen', name: 'Weizen', short: 'Weizen',
    forms: ['Weicher Grieß- oder Flockenbrei (Dinkel/Weizen)', 'Weich gekochte Nudeln', 'Getoastete Brotstreifen ohne Rinde'],
    intro: 'Mit kleinen Mengen beginnen, z. B. etwas Dinkel- oder Weizengrieß im bekannten Brei. Dinkel und Kamut enthalten Weizenallergene.',
    science: 'Gluten kann zwischen dem 5. und 12. Monat eingeführt werden; große Mengen in den ersten Wochen sollten vermieden werden (ESPGHAN). Ein Hinauszögern von Weizen zur Allergieprävention wird nicht empfohlen (S3).',
    hb: 'Das Handbuch nennt Weizen „ab 11. Monat“ und beginnt mit anderem glutenhaltigem Getreide. Leitlinien sehen keinen Grund für so späten Weizen – FIRST BITES plant Weizen früher in kleinen Mengen ein.',
    ev: 'kont', pages: [54, 65], src: ['ESPGHAN', 'S3'], foods: ['weizen', 'dinkel', 'nudeln_dinkel', 'sauerteigbrot', 'kamut'], keep: 'Danach regelmäßig im Wechsel mit anderen Getreiden.'
  },
  {
    id: 'soja', name: 'Soja', short: 'Soja',
    forms: ['Gedämpftes, püriertes Tempeh', 'Edamame-Mus in bekanntem Gemüsebrei', 'Weicher Tofu in Sticks'],
    intro: 'Eine kleine Menge, an drei Tagen, morgens. Auf Bio-Qualität achten.',
    science: 'Kein Grund, Soja hinauszuzögern (EAACI). Sojabasierte Säuglingsnahrung ist kein routinemäßiger Ersatz für Muttermilch/Pre.',
    hb: 'Handbuch: „ab 10. Monat“, Start mit fermentiertem Tempeh.',
    pages: [54, 62], src: ['EAACI'], foods: ['edamame', 'tofu', 'tempeh'], keep: 'Danach gelegentlich beibehalten.'
  },
  {
    id: 'fisch', name: 'Fisch', short: 'Fisch',
    forms: ['Gegarter, entgräteter Kabeljau unter bekanntem Gemüsebrei', 'Zerdrückte Dosensardine', 'Weiche Lachsflocken'],
    intro: 'Das Handbuch empfiehlt die Reihenfolge Kabeljau → Sardine → Lachs mit je drei Gaben. Fischallergien sind häufig artübergreifend – Verträglichkeit von Fischöl sagt nichts über Fisch aus.',
    science: 'Fisch ab Beikoststart einführen, 1–2× pro Woche (bevorzugt fettreich) wird empfohlen (NGIL). Raubfische wie Thunfisch und Schwertfisch wegen Quecksilber meiden.',
    hb: 'Handbuch: „ab 8. Monat“. Leitlinien sehen Fisch schon ab Beikoststart vor.',
    pages: [32, 54, 60], src: ['NGIL', 'EAACI'], foods: ['kabeljau', 'sardine', 'lachs', 'forelle', 'seelachs', 'makrele'], keep: '1–2× pro Woche fettreichen Fisch einplanen.'
  },
  {
    id: 'schalentiere', name: 'Schalentiere', short: 'Schalentiere',
    forms: ['Vollständig gegarte, fein pürierte Garnele in bekanntem Püree', 'Fein gehackt in weichen Bratlingen'],
    intro: 'Krustentiere (Garnele, Krabbe) und Weichtiere (Muscheln) getrennt betrachten. Nie roh. Kleine Menge, vormittags, drei Tage.',
    science: 'Keine spezifische Verzögerung empfohlen; vollständiges Durchgaren und Frische sind entscheidend.',
    hb: 'Handbuch: Krustentiere „ab 9. Monat“.',
    pages: [54, 61], src: ['EAACI'], foods: ['garnele', 'miesmuschel', 'tintenfisch'], keep: 'Gelegentlich beibehalten.'
  },
  {
    id: 'sesam', name: 'Sesam', short: 'Sesam',
    forms: ['Helles Tahini, verdünnt unter Birnen- oder Kürbismus', 'Im Waffel- oder Pfannkuchenteig', 'Gemörserter Sesam über Püree'],
    intro: '½–1 TL Tahini glatt gerührt in bekanntem Mus. Ganze Samen werden oft unverdaut ausgeschieden – mörsern.',
    science: 'Kein Grund zur Verzögerung (EAACI). Nie pur als Klecks.',
    hb: 'Handbuch: früh einführen, „ab 7. Monat“.',
    pages: [54, 58, 101, 122], src: ['EAACI'], foods: ['tahini', 'sesam'], keep: 'Danach etwa 1× pro Woche.'
  },
  {
    id: 'nuesse', name: 'Schalenfrüchte', short: 'Nüsse',
    forms: ['Feines, verdünntes Nussmus in Brei (Mandel, Cashew, Haselnuss …)', 'Fein gemahlene Nüsse im Teig'],
    intro: 'Allergien entstehen sortenspezifisch – jede Sorte einzeln. Immer nur Mus oder feines Mehl, nie ganze oder gehackte Nüsse.',
    science: 'Keine Verzögerung empfohlen; ganze Nüsse bis ins Kindergartenalter wegen Erstickungsgefahr meiden.',
    hb: 'Handbuch: Baumnüsse „ab 7. Monat“, jede Sorte einzeln.',
    pages: [54, 59], src: ['EAACI'], foods: ['mandel', 'cashew', 'haselnuss', 'walnuss', 'pistazie', 'paranuss'], keep: 'Eingeführte Sorten regelmäßig anbieten.'
  }
];
export const ALLERGEN_MAP = Object.fromEntries(ALLERGENS.map(a => [a.id, a]));

export const ALLERGEN_RULES = [
  { t: 'Einzeln einführen', d: 'Immer nur ein neues Allergen, damit sich Beobachtungen zuordnen lassen.' },
  { t: 'Morgens oder mittags', d: 'Nicht abends – so kannst du dein Baby tagsüber beobachten.' },
  { t: 'Klein starten', d: 'Mit einer winzigen Menge beginnen und langsam steigern.' },
  { t: 'Dreimal anbieten', d: 'An etwa drei Tagen geben, bevor das nächste neue Allergen folgt.' },
  { t: 'Regelmäßig wiederholen', d: 'Vertragene Allergene etwa 1× pro Woche beibehalten.' },
  { t: 'Ruhe bewahren', d: 'Beobachten statt in Panik geraten – bei Unsicherheit die Kinderarztpraxis fragen.' }
];

export const REACTION_LEVELS = [
  { id: 'none', name: 'Keine Auffälligkeit' },
  { id: 'unsure', name: 'Unsicher / leichte Veränderung' },
  { id: 'mild', name: 'Leichte Reaktion (z. B. einzelne Quaddeln, Rötung um den Mund)' },
  { id: 'severe', name: 'Starke Reaktion (Atemnot, Schwellung, Erbrechen, Schlappheit)' }
];

export const ANAPHYLAXIS_SIGNS = [
  'Atemnot, pfeifende Atmung, anhaltender Husten, Heiserkeit',
  'Schwellung von Lippen, Zunge, Gesicht oder Augenlidern',
  'Wiederholtes Erbrechen',
  'Blässe, Schlappheit, plötzliche Teilnahmslosigkeit',
  'Ausgedehnte Nesselsucht (Quaddeln) am ganzen Körper'
];

// ——— Nährstoffatlas ———
export const AREAS = {
  gehirn: 'Gehirnentwicklung', nerven: 'Nervensystem', wachstum: 'Wachstum', blut: 'Blutbildung', immun: 'Immunsystem', knochen: 'Knochenentwicklung', verdauung: 'Verdauung'
};

export const NUTRIENTS = [
  { id: 'fe', name: 'Eisen', short: 'Fe', areas: ['blut', 'gehirn', 'wachstum'],
    why: 'Um den 6. Monat sind die Eisenspeicher aus der Schwangerschaft weitgehend aufgebraucht, während Blutvolumen und Gehirn rasant wachsen. Eisen transportiert Sauerstoff und ist an der geistigen und motorischen Entwicklung beteiligt.',
    tips: ['Täglich mindestens eine eisenreiche Komponente anbieten (Fleisch, Fisch, Ei, Hülsenfrüchte, Hirse).', 'Häm-Eisen aus Fleisch und Fisch wird deutlich besser aufgenommen als Eisen aus Pflanzen.', 'Pflanzliches Eisen mit Vitamin C kombinieren (Paprika, Brokkoli, Beeren, ein Spritzer Zitrone).', 'Kuhmilch und große Mengen Calcium zur eisenreichen Mahlzeit hemmen die Aufnahme.', 'Einweichen und Keimen von Getreide und Hülsenfrüchten reduziert Phytinsäure.'],
    note: 'Das Handbuch nennt 11 mg/Tag (US-Referenz). Die D-A-CH-Referenzwerte weichen davon ab; Referenzwerte sind Bevölkerungsrichtwerte, keine Tagesziele für dein Baby.',
    pages: [10, 29, 41, 42, 43, 44], ev: 'leit', src: ['NGIL', 'DGE', 'ESPGHAN'] },
  { id: 'zn', name: 'Zink', short: 'Zn', areas: ['immun', 'wachstum', 'nerven'],
    why: 'Zink wird für Zellteilung, Wachstum, Haut und Immunabwehr gebraucht und beeinflusst Appetit und Geschmackssinn.',
    tips: ['Fleisch, Fisch und Eigelb liefern gut verfügbares Zink.', 'Hafer, Linsen, Kichererbsen und gemahlene Kürbiskerne ergänzen pflanzlich.', 'Sauerteig und Einweichen verbessern die Verfügbarkeit.'],
    pages: [41, 45], ev: 'leit', src: ['DGE'] },
  { id: 'dha', name: 'DHA', short: 'DHA', areas: ['gehirn', 'nerven'],
    why: 'Die langkettige Omega-3-Fettsäure DHA ist Baustein von Gehirn- und Netzhautzellen.',
    tips: ['1–2× pro Woche Fisch, bevorzugt fettreich (Lachs, Sardine, Makrele).', 'Ohne Fisch: Algenöl nach Rücksprache mit der Kinderarztpraxis.', 'Pre-Nahrung in der EU enthält DHA (seit 2020 vorgeschrieben).', 'Beim Stillen hängt der DHA-Gehalt der Muttermilch von der Ernährung der Mutter ab.'],
    note: 'EFSA nennt für 7–24 Monate eine angemessene Zufuhr von 100 mg DHA/Tag.',
    pages: [36, 37, 47, 48], ev: 'leit', src: ['EFSA', 'NGIL'] },
  { id: 'o3', name: 'Omega-3 (ALA)', short: 'ALA', areas: ['gehirn', 'wachstum'],
    why: 'Pflanzliche Alpha-Linolensäure ist eine essenzielle Fettsäure. Der Körper wandelt sie jedoch nur zu einem kleinen Teil in DHA um.',
    tips: ['Rapsöl, Walnuss, geschroteter Leinsamen und gequollene Chiasamen liefern ALA.', 'ALA ersetzt keine DHA-Quelle – kombiniere beides.'],
    note: 'Das Handbuch rät von Rapsöl ab. Deutsche Fachstellen empfehlen es für Beikost wegen des günstigen Fettsäuremusters. FIRST BITES kennzeichnet diesen Punkt als kontrovers.',
    pages: [37, 38, 48], ev: 'kont', src: ['NGIL', 'DGE'] },
  { id: 'ch', name: 'Cholin', short: 'Ch', areas: ['gehirn', 'nerven', 'wachstum'],
    why: 'Vitaminähnlicher Nährstoff für Zellmembranen, Gedächtnisbildung und Signalübertragung im Gehirn.',
    tips: ['Eigelb ist eine der besten Quellen.', 'Fleisch und Fisch liefern ebenfalls Cholin; kleinere Mengen in Hülsenfrüchten und Brokkoli.', 'Eigelb mit einer DHA-Quelle kombinieren (z. B. Sardine).'],
    pages: [52], ev: 'hb', src: ['EFSA'] },
  { id: 'i', name: 'Jod', short: 'I', areas: ['gehirn', 'wachstum'],
    why: 'Jod ist für die Schilddrüsenhormone nötig, die Gehirnentwicklung und Wachstum steuern.',
    tips: ['Seefisch (z. B. Kabeljau, Seelachs) und Milchprodukte liefern Jod.', 'Stillende sollten auf ihre eigene Jodversorgung achten (Empfehlung in Deutschland: Jodsupplement in der Stillzeit nach Rücksprache).', 'Algen meiden – Jodgehalt sehr hoch und schwankend.'],
    pages: [33], ev: 'red', src: ['NGIL', 'BFR'] },
  { id: 'ca', name: 'Calcium', short: 'Ca', areas: ['knochen', 'nerven'],
    why: 'Baustein von Knochen und Zähnen und wichtig für Muskeln und Nerven. Mit sinkender Milchmenge gewinnt die Beikost an Bedeutung.',
    tips: ['Joghurt, Kefir, Käse in kleinen Mengen.', 'Sardinen mit weichen, mitpürierten Gräten, Tahini, Tofu.', 'Brokkoli und Grünkohl ergänzen.'],
    pages: [41, 51], ev: 'hb', src: ['DGE'] },
  { id: 'd', name: 'Vitamin D', short: 'D', areas: ['knochen', 'immun'],
    why: 'Vitamin D hilft, Calcium aufzunehmen und in die Knochen einzubauen. Über Nahrung und Sonne erreicht ein Säugling kaum ausreichende Mengen.',
    tips: ['In Deutschland wird für Säuglinge im 1. Lebensjahr eine tägliche Vitamin-D-Gabe (400–500 IE) empfohlen – bis zum zweiten erlebten Frühsommer, meist kombiniert mit Fluorid. Details mit der Kinderarztpraxis besprechen.', 'Fettreicher Fisch und Eigelb liefern kleine Mengen.'],
    pages: [41, 46], ev: 'leit', src: ['NGIL'] },
  { id: 'a', name: 'Vitamin A', short: 'A', areas: ['immun', 'wachstum'],
    why: 'Für Sehkraft, Haut, Schleimhäute und Immunabwehr. Pflanzliches Beta-Carotin wird bedarfsgerecht umgewandelt.',
    tips: ['Karotte, Kürbis, Süßkartoffel, Aprikose und grünes Blattgemüse – mit etwas Fett.', 'Leber enthält extrem viel vorgeformtes Vitamin A: im 1. Lebensjahr meiden.'],
    pages: [10, 110], ev: 'leit', src: ['EFSA', 'BFR'] },
  { id: 'c', name: 'Vitamin C', short: 'C', areas: ['immun', 'blut'],
    why: 'Stärkt die Abwehr und verbessert die Aufnahme pflanzlichen Eisens erheblich.',
    tips: ['Zu jeder pflanzlichen Eisenquelle etwas Vitamin C: Paprika, Brokkoli, Beeren, Kiwi, Orange.', 'Schonend garen – Vitamin C ist hitzeempfindlich.'],
    pages: [44, 45, 126, 134], ev: 'leit', src: ['ESPGHAN'] },
  { id: 'b12', name: 'Vitamin B12', short: 'B12', areas: ['blut', 'nerven', 'gehirn'],
    why: 'Für Blutbildung und Nervensystem unverzichtbar; kommt nahezu nur in tierischen Lebensmitteln vor.',
    tips: ['Fleisch, Fisch, Ei und Milchprodukte liefern B12.', 'Vegane Ernährung im Säuglingsalter nur mit ärztlicher Begleitung und gezielter Supplementierung (B12 u. a.).'],
    pages: [110], ev: 'leit', src: ['NGIL', 'DGE'] },
  { id: 'fi', name: 'Ballaststoffe', short: 'Bst', areas: ['verdauung'],
    why: 'Fördern eine weiche Stuhlkonsistenz und nähren die Darmbakterien. Für Säuglinge ist eine moderate Menge sinnvoll.',
    tips: ['Birne, Pflaume, Pfirsich und Aprikose unterstützen die Verdauung.', 'Vollkorn langsam steigern und ausreichend Flüssigkeit (Milch, Wasser) anbieten.', 'Sehr ballaststoffreiche Kost kann bei Säuglingen zu wenig Energie liefern.'],
    pages: [66, 70], ev: 'hb', src: ['ESPGHAN'] },
  { id: 'fa', name: 'Hochwertige Fette', short: 'Fett', areas: ['gehirn', 'wachstum', 'verdauung'],
    why: 'Fett ist im 1. Lebensjahr eine Hauptenergiequelle und nötig für fettlösliche Vitamine (A, D, E, K). Breie ohne Fettzugabe sind energiearm.',
    tips: ['Jede Gemüsemahlzeit mit etwa 1 TL Öl oder Butter verfeinern.', 'Avocado, Eigelb, fetter Fisch, Nussmus (verdünnt).', 'Gehärtete Fette und Transfette meiden.'],
    note: 'Das Handbuch bevorzugt tierische Fette (Ghee, Knochenmark). Fachgesellschaften empfehlen als Basis pflanzliche Öle wie Rapsöl.',
    pages: [10, 35, 36, 76], ev: 'hb', src: ['NGIL'] }
];
export const NUTRIENT_MAP = Object.fromEntries(NUTRIENTS.map(n => [n.id, n]));

// ——— Verdauung ———
export const STOOL_COLORS = [
  { id: 'senf', name: 'Gelb / Senf', hex: '#D4A93A', level: 'ok', text: 'Typisch für Milchstuhl und gemischte Kost.' },
  { id: 'braun', name: 'Braun', hex: '#8A5A33', level: 'ok', text: 'Normal bei zunehmender Beikost.' },
  { id: 'dunkelbraun', name: 'Dunkelbraun', hex: '#5A3A22', level: 'ok', text: 'Normal bei vielfältiger Kost.' },
  { id: 'gruen', name: 'Grün', hex: '#6E7A3A', level: 'ok', text: 'Häufig nach grünem Gemüse oder schneller Darmpassage.' },
  { id: 'orange', name: 'Orange', hex: '#D9773C', level: 'ok', text: 'Typisch nach Karotte, Kürbis, Süßkartoffel.' },
  { id: 'rot', name: 'Rot', hex: '#A8323A', level: 'alarm', text: 'Ohne Zusammenhang mit Roter Bete oder roten Früchten ärztlich abklären.' },
  { id: 'schwarz', name: 'Schwarz / Teerartig', hex: '#1E1A18', level: 'alarm', text: 'Ohne Eisenpräparat ärztlich abklären (Ausnahme: Mekonium der ersten Lebenstage).' },
  { id: 'weiss', name: 'Weiß / Grau / sehr blass', hex: '#D9D6CC', level: 'alarm', text: 'Kann auf ein Gallenproblem hinweisen – zeitnah ärztlich abklären.' }
];

export const STOOL_CONSISTENCY = [
  { id: 'fluessig', name: 'Wässrig', text: 'Sehr dünn, durchnässt die Windel. Bei häufigem, wässrigem Stuhl auf Trinkmenge achten – Gefahr der Austrocknung.', level: 'watch' },
  { id: 'weich', name: 'Breiig / weich', text: 'Typischer Milchstuhl bzw. Beikoststart.', level: 'ok' },
  { id: 'cremig', name: 'Cremig-geformt', text: 'Wie Erdnussbutter – mit zunehmender Beikost ideal.', level: 'ok' },
  { id: 'fest', name: 'Fest geformt', text: 'Geformt, aber weich ausscheidbar – in Ordnung.', level: 'ok' },
  { id: 'hart', name: 'Hart / Kügelchen', text: 'Trocken, hart oder kugelig mit Unwohlsein deutet auf Verstopfung hin.', level: 'watch' }
];

export const GUT_WARNINGS = [
  'Blut oder viel Schleim im Stuhl',
  'Schwarzer (ohne Eisenpräparat), roter (ohne passende Lebensmittel) oder weiß-grauer Stuhl',
  'Wiederholtes Erbrechen, besonders 1–4 Stunden nach dem Essen, oder schwallartiges Erbrechen',
  'Anzeichen von Austrocknung: deutlich weniger nasse Windeln, trockene Lippen, eingesunkene Fontanelle, Schlappheit',
  'Harter, aufgeblähter Bauch mit Schmerzen, Fieber oder Teilnahmslosigkeit',
  'Anhaltende Verstopfung trotz Ernährungsanpassung oder Gedeihstörung'
];

export const GUT_NORMAL = [
  'Mit der Beikost wird Stuhl fester, dunkler und riecht intensiver.',
  'Unverdaute Stückchen (Karotte, Erbsen, Mais, Schalen) sind anfangs normal.',
  'Farbe spiegelt oft das Essen der letzten Tage wider.',
  'Rotes Gesicht und Drücken sind normal, solange der Stuhl danach weich ist.',
  'Voll gestillte Babys: von mehrmals täglich bis zu einmal in 10–14 Tagen kann normal sein, wenn das Baby gedeiht.'
];

export const CONSTIPATION = {
  helps: ['Birne, Pflaume (auch eingeweichte Trockenpflaume), Pfirsich, Aprikose, Mango', 'Ausreichend Fett (1 TL Öl pro Mahlzeit)', 'Kleine Schlucke Wasser zur Mahlzeit', 'Bauchmassage im Uhrzeigersinn, Fahrrad-Beinbewegungen'],
  reduce: ['Unreife Banane, viel Reis und Weißmehlprodukte', 'Gekochter Apfel in großen Mengen', 'Viele Milchprodukte auf einmal'],
  note: 'Fencheltee nicht als täglichen Durstlöscher verwenden (Estragol, BfR). Bei anhaltender Verstopfung die Kinderarztpraxis kontaktieren.',
  pages: [68, 69, 70, 71]
};

// ——— Safety Center ———
export const SAFETY = [
  { id: 'reife', title: 'Beikostreife', icon: 'sprout', items: ['Alle drei Hauptzeichen gleichzeitig: stabiles Sitzen mit wenig Hilfe, Kopfkontrolle, nachlassender Zungenstoßreflex.', 'Nicht vor Beginn des 5. Lebensmonats (17. Woche), meist um den 6. Monat.', 'Frühgeborene: korrigiertes Alter und ärztliche Absprache.', 'Fehlen die Zeichen mit ca. 7 Monaten noch, mit der Kinderarztpraxis sprechen.'], src: ['ESPGHAN', 'WHO', 'NGIL'], pages: [8, 11] },
  { id: 'sitz', title: 'Sichere Sitzposition', icon: 'chair', items: ['Aufrecht sitzend, Hüfte ca. 90°, leicht nach vorne geneigt – nie halb liegend (Wippe, Autositz, Kinderwagen).', 'Stabiler Hochstuhl, Füße stehen auf einer Fußstütze.', 'Nie unbeaufsichtigt essen lassen. Keine Ablenkung durch Bildschirme.', 'Nicht im fahrenden Auto essen.'], src: ['NGIL'], pages: [22, 23, 73] },
  { id: 'wuergen', title: 'Würgen vs. Verschlucken', icon: 'wave', items: ['Würgen ist laut: Husten, Geräusche, rotes Gesicht, ggf. Herausbefördern – ein normaler Schutzreflex. Ruhig bleiben, nicht in den Mund greifen, Baby aufrecht lassen.', 'Verschlucken (Atemwegsverlegung) ist still: kein Husten, kein Weinen, kein Atemgeräusch, panischer Blick, blaue oder blasse Lippen – sofort handeln.'], src: ['ERC'], pages: [15] },
  { id: 'erstehilfe', title: 'Erste Hilfe bei Atemwegsverlegung (Säugling < 1 Jahr)', icon: 'alert', items: ['Hustet das Baby wirksam: zum Husten ermutigen, beobachten, nicht eingreifen.', 'Unwirksamer Husten oder Stille: laut um Hilfe rufen, Notruf 112 (Lautsprecher).', 'Bis zu 5 Rückenschläge: Baby bäuchlings, Kopf tiefer, auf deinem Unterarm; mit dem Handballen zwischen die Schulterblätter.', 'Danach bis zu 5 Brustkompressionen: Baby auf den Rücken, Kopf tiefer, zwei Finger auf das untere Brustbein, kräftig eindrücken.', 'Abwechselnd wiederholen, bis der Fremdkörper gelöst ist oder das Baby bewusstlos wird.', 'Bewusstlos: Atemwege öffnen, 5 Beatmungen, dann Herzdruckmassage (15:2) bis der Rettungsdienst übernimmt.', 'Nie blind in den Mund greifen. Keine Bauchstöße bei Säuglingen.'], src: ['ERC'], urgent: true },
  { id: 'gefahren', title: 'Verschluckungsgefahren entschärfen', icon: 'knife', items: ['Runde Lebensmittel (Trauben, Kirschtomaten, Heidelbeeren) immer längs vierteln oder flach drücken.', 'Hartes Gemüse und Obst (Karotte, Apfel) nie roh – weich garen oder fein reiben.', 'Nussmus nie pur vom Löffel – verdünnen oder hauchdünn streichen.', 'Fleisch zart garen; Brot ohne Rinde, leicht getoastet in Streifen.', 'Steine, Kerne, Gräten und Knorpel restlos entfernen.'], src: ['ERC'], pages: [17, 18, 19] },
  { id: 'tabu', title: 'Ungeeignet im 1. Lebensjahr', icon: 'ban', items: ['Honig (auch in Backwaren): Risiko für Säuglingsbotulismus.', 'Ganze oder gehackte Nüsse, harte Kerne, Popcorn, Bonbons, Kaugummi, Eiswürfel, ganze Würstchen.', 'Rohe oder weiche Eier, Rohmilch und Rohmilchkäse, roher Fisch/Fleisch, rohe Sprossen.', 'Salz und Zucker zusetzen; salzreiche Fertigprodukte, Wurst, Brühwürfel, Sojasauce.', 'Reisdrinks und Reiswaffeln (Arsen), Pflanzendrinks als Milchersatz.', 'Raubfische (Thunfisch, Schwertfisch, Hai) wegen Quecksilber; Algen wegen Jod.', 'Leber (sehr viel Vitamin A), Hanfsamen (THC-Spuren), Fencheltee als Durstlöscher.', 'Kuhmilch als Hauptgetränk, Säfte, koffeinhaltige Getränke.'], src: ['NGIL', 'BFR'], pages: [17, 39, 65], note: 'Das Handbuch sieht Salz entspannter. Fachstellen raten im 1. Lebensjahr, kein Salz zuzusetzen – FIRST BITES folgt dieser Empfehlung.' },
  { id: 'hygiene', title: 'Lebensmittelhygiene', icon: 'drop', items: ['Hände, Brett und Messer vor dem Kochen gründlich reinigen; rohes Fleisch getrennt schneiden.', 'Fleisch, Fisch, Geflügel und Eier vollständig durchgaren.', 'TK-Beeren mind. 2 Minuten bei 90 °C erhitzen.', 'Gekochtes zügig abkühlen und im Kühlschrank lagern; höchstens 1 Tag aufbewahren.', 'Nur einmal aufwärmen, Reste aus dem Schälchen nicht wieder verwenden.', 'Aufgetautes nicht erneut einfrieren.'], src: ['BFR', 'NGIL'], pages: [50, 103, 106] },
  { id: 'allergie', title: 'Allergische Reaktionen', icon: 'shield', items: ['Leichte Zeichen: einzelne Quaddeln, Rötung um den Mund, leichtes Jucken – Lebensmittel nicht erneut geben, beobachten, Foto machen, Kinderarztpraxis kontaktieren.', 'Notfall: Atemnot, Schwellung von Gesicht/Zunge, wiederholtes Erbrechen, Blässe, Schlappheit – sofort 112.', 'Verzögerte Reaktionen (Stunden bis Tage): wiederholtes Erbrechen, Blut im Stuhl, chronischer Durchfall – ärztlich abklären.', 'FIRST BITES stellt keine Diagnosen. Nur ärztliche Tests klären eine Allergie.'], src: ['EAACI', 'S3'], pages: [53, 55] },
  { id: 'warn', title: 'Medizinische Warnzeichen', icon: 'pulse', items: ['Atemnot, bläuliche Lippen, Bewusstseinstrübung → 112.', 'Austrocknung: kaum nasse Windeln, trockener Mund, eingesunkene Fontanelle.', 'Fieber bei Säuglingen unter 3 Monaten oder hohes Fieber mit schlechtem Allgemeinzustand.', 'Blutiger, schwarzer oder weiß-grauer Stuhl.', 'Anhaltendes Erbrechen, Nahrungsverweigerung über mehrere Tage, Gewichtsverlust.'], src: ['NGIL'] }
];

// ——— 4-Wochen-Fahrplan (Handbuch S. 79–83, redaktionell adaptiert) ———
export const FOUR_WEEKS = [
  { week: 1, title: 'Einstieg mit Nährstoffen & Konsistenzen', focus: 'Kennenlernen, eisenreich, sanfte Fette', text: 'Eine Mahlzeit am Vormittag. Avocado, mildes Gemüse mit Fett und ein eisenreicher Fleischbrei. Dasselbe Lebensmittel darf 2–3 Tage hintereinander kommen.', allergen: null, pages: [79, 80] },
  { week: 2, title: 'Start der Allergeneinführung: Ei', focus: 'Hühnerei an drei Tagen', text: 'Gut durchgegartes Ei zerdrückt im bekannten Gemüsebrei – vormittags, danach 2 Stunden beobachten. Anschließend 1× pro Woche beibehalten.', allergen: 'ei', pages: [81] },
  { week: 3, title: 'Erdnuss & entspannte Routine', focus: 'Erdnuss an drei Tagen', text: '¼–1 TL feines Erdnussmus im bekannten Brei. Gefrorene Portionswürfel nutzen – du musst nicht täglich neu kochen.', allergen: 'erdnuss', pages: [82] },
  { week: 4, title: 'Allergene halten & Eisen-Trick', focus: 'Wiederholen, Eisen bündeln', text: 'Ei und Erdnuss je etwa 1× pro Woche. Isst dein Baby nur wenige Löffel, diese mit Fleischbrei und nahrhaften Komponenten füllen. Milch bleibt Hauptnahrung.', allergen: null, pages: [83, 84] }
];

// ——— Mahlzeitenfrequenz ———
export const MEAL_FREQ = [
  { from: 0, to: 7, meals: 1, text: '6–7 Monate: ca. 1 Mahlzeit am Tag – auch Pausentage sind in Ordnung.' },
  { from: 7, to: 9, meals: 2, text: '7–9 Monate: ca. 2 Mahlzeiten am Tag.' },
  { from: 9, to: 99, meals: 3, text: '9–12 Monate: ca. 3 Mahlzeiten – Teilnahme an den Familienmahlzeiten.' }
];

// ——— Vorrat & Aufbewahrung (Orientierungswerte, redaktionell nach allgemeinen Hygieneempfehlungen) ———
export const PANTRY_TYPES = [
  { id: 'frisch', name: 'Frisches Lebensmittel', days: null, hint: 'Nach Sorte und Mindesthaltbarkeit; Obst/Gemüse kühl und luftig.' },
  { id: 'gekocht', name: 'Vorgekochte Mahlzeit (Kühlschrank)', days: 1, hint: 'Selbstgekochte Babymahlzeiten im Kühlschrank (≤ 4 °C) höchstens etwa 24 Stunden aufbewahren.' },
  { id: 'tk_portion', name: 'Tiefgekühlte Portion', days: 90, hint: 'Brei-Portionen (Gemüse/Fleisch) bei −18 °C: Orientierung ca. 1–3 Monate. Im Kühlschrank auftauen, gründlich erhitzen, nicht erneut einfrieren.' },
  { id: 'tk_rezept', name: 'Eingefrorenes Rezept', days: 60, hint: 'Gebackenes wie Pfannkuchen oder Sticks: Orientierung ca. 1–2 Monate. Nicht erneut einfrieren.' },
  { id: 'vorrat', name: 'Vorratsprodukt', days: null, hint: 'Mindesthaltbarkeitsdatum beachten; Nussmus und Öle nach Öffnen kühl lagern.' }
];

// ——— Today’s Little Bite – täglich wechselnde Impulse ———
// phase: 0 Vorbereitung · 1 Erste Bissen · 2 Entdecken · 3 Vielfalt · 4 Familientisch
export const LITTLE_BITES = [
  { phase: [0], type: 'Wissen', title: 'Der Kalender entscheidet nicht', text: 'Alle drei Reifezeichen müssen gleichzeitig da sein – sitzen, Kopfkontrolle, kein Zungenstoßreflex. Das Alter ist nur ein grober Rahmen.', pages: [8, 11] },
  { phase: [0], type: 'Wissen', title: 'Erste-Hilfe-Kurs vor dem Start', text: 'Ein Säuglings-Erste-Hilfe-Kurs gibt Sicherheit – auch für das Unterscheiden von Würgen und Verschlucken.', pages: [15] },
  { phase: [0, 1], type: 'Wissen', title: 'Milch bleibt die Basis', text: 'Muttermilch oder Pre-Nahrung bleibt im ersten Jahr die Hauptnahrung. Beikost ergänzt – sie ersetzt nicht.', pages: [9, 10] },
  { phase: [1], type: 'Lebensmittel', title: 'Avocado als Einstieg', text: 'Reif, ohne Kochen und reich an Fett. In 1,5–2 cm dicke Streifen schneiden oder zerdrücken.', food: 'avocado', pages: [88] },
  { phase: [1], type: 'Wissen', title: 'Jeder Löffel zählt', text: 'Isst dein Baby nur wenige Löffel, mach sie nährstoffreich: eisenhaltig und mit etwas Fett.', pages: [29] },
  { phase: [1, 2], type: 'Wissen', title: 'Du bestimmst das Angebot', text: 'Dein Baby bestimmt Tempo und Menge. Wegdrehen, Mund zu, Hand davor – das heißt „satt“.', pages: [23] },
  { phase: [1, 2], type: 'Rezept', title: 'Fleischbrei auf Vorrat', text: 'Einmal kochen, in Eiswürfelformen einfrieren – ein Würfel liefert Häm-Eisen in Sekunden.', recipe: 'fleischbrei', pages: [92, 93] },
  { phase: [1, 2, 3], type: 'Wissen', title: 'Vitamin-C-Brücke', text: 'Pflanzliches Eisen aus Hirse, Linsen oder Spinat mit Paprika, Brokkoli oder Beeren kombinieren.', pages: [44] },
  { phase: [1, 2], type: 'Wissen', title: 'Der Druck-Test', text: 'Lässt sich das Stück zwischen Daumen und Zeigefinger mühelos zerdrücken? Dann ist es weich genug.', pages: [18] },
  { phase: [1, 2], type: 'Wissen', title: 'Fett nach dem Erwärmen', text: '1 TL Öl oder Butter erst in den warmen Brei rühren – fettlösliche Vitamine werden so besser aufgenommen.', pages: [35, 76] },
  { phase: [1, 2, 3], type: 'Wissen', title: 'Wasser aus dem offenen Becher', text: 'Ein paar Schlucke zu jeder Mahlzeit trainieren die Mundmotorik. Die Menge kommt von allein.', pages: [26] },
  { phase: [1, 2, 3], type: 'Lebensmittel', title: 'Eigelb für das Gehirn', text: 'Ein hartgekochtes Eigelb ist eine der besten Cholinquellen – zerdrückt im Brei oder als „Grip“ für Avocado-Sticks.', food: 'ei', pages: [52, 97] },
  { phase: [1, 2, 3], type: 'Wissen', title: 'Bis zu 15 Anläufe', text: 'Neue Geschmäcker brauchen oft viele Kostproben. Biete Abgelehntes ohne Druck neben einem Lieblingsessen wieder an.', pages: [24] },
  { phase: [1, 2, 3], type: 'Wissen', title: 'Pausentage sind normal', text: 'Zahnen, Infekte, Entwicklungsschübe: Dann darf Milch Trost und Hauptnahrung sein.', pages: [84, 87] },
  { phase: [2, 3], type: 'Lebensmittel', title: 'Sardinen mit Gräten', text: 'Die weichen Gräten von Dosensardinen lassen sich mitpürieren – DHA und Calcium in einem.', food: 'sardine', pages: [51, 119] },
  { phase: [2, 3], type: 'Wissen', title: 'Spätestens mit 9 Monaten: Stückchen', text: 'Wer erst spät stückige Kost bekommt, hat später häufiger Fütterungsprobleme. Kauleisten schaffen Weichgegartes auch ohne Zähne.', pages: [21] },
  { phase: [2, 3], type: 'Wissen', title: 'Erst Fingerfood, dann Brei', text: 'Beim Mix zuerst die Sticks erkunden lassen, solange die Neugier groß ist – danach entspannt löffeln.', pages: [20] },
  { phase: [2, 3], type: 'Rezept', title: 'Lachs-Tray-Bake', text: 'Ein Blech für die ganze Familie – die Babyportion vor dem Würzen abnehmen.', recipe: 'lachs_traybake', pages: [120] },
  { phase: [2, 3], type: 'Wissen', title: 'Regenbogen auf dem Teller', text: 'Jede Pflanzenfarbe bringt andere Schutzstoffe. Gemüse darf öfter als Obst auf den Teller.', pages: [30] },
  { phase: [2, 3], type: 'Wissen', title: 'TK-Beeren erhitzen', text: 'Tiefgekühlte Beeren für Babys immer mindestens 2 Minuten bei 90 °C aufkochen.', pages: [50] },
  { phase: [2, 3], type: 'Lebensmittel', title: 'Hirse – das eisenreiche Getreide', text: 'Über Nacht einweichen, in ungesalzener Brühe kochen und mit Vitamin C servieren.', food: 'hirse', pages: [133] },
  { phase: [3], type: 'Wissen', title: 'Pinzettengriff', text: 'Jetzt dürfen weiche, kichererbsengroße Stücke auf den Teller – runde Lebensmittel weiterhin längs vierteln.', pages: [12] },
  { phase: [3, 4], type: 'Wissen', title: 'Gemeinsam am Tisch', text: 'Dein Baby lernt durch Nachahmen. Iss wenigstens einen kleinen Snack mit.', pages: [22] },
  { phase: [3, 4], type: 'Rezept', title: 'Brokkoli-Kartoffel-Stangen', text: 'Mit Sardine und Eigelb – sättigend, gut zu greifen und einfrierbar.', recipe: 'brokkoli_stangen', pages: [132] },
  { phase: [3, 4], type: 'Wissen', title: 'Familienessen anpassen', text: 'Babyportion vor dem Salzen abnehmen; Erwachsene würzen am Tisch nach.', pages: [93, 108] },
  { phase: [4], type: 'Wissen', title: 'Kuhmilch nach dem ersten Geburtstag', text: 'Jetzt als Getränk möglich, aber in moderaten Mengen – eisenreiches Essen hat Vorrang.', pages: [63, 64] },
  { phase: [4], type: 'Wissen', title: 'Honig ab 12 Monaten', text: 'Erst nach dem ersten Geburtstag – vorher besteht Botulismusgefahr.', pages: [65] },
  { phase: [1, 2, 3, 4], type: 'Wissen', title: 'Allergene wiederholen', text: 'Vertragene Allergene etwa 1× pro Woche anbieten, damit die Toleranz bestehen bleibt.', pages: [55] },
  { phase: [1, 2, 3, 4], type: 'Wissen', title: 'Küchentag', text: 'Ein fester Kochtag pro Woche für Brühe, Fleischbrei und Sticks spart im Alltag viel Zeit.', pages: [87] },
  { phase: [1, 2, 3, 4], type: 'Lebensmittel', title: 'Birne für den Bauch', text: 'Gedünstete Birne wirkt sanft stuhlregulierend – ideal bei Umstellungsphasen.', food: 'birne', pages: [70, 101] }
];
