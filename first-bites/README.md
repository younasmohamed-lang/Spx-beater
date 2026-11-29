# FIRST BITES — Discover. Nourish. Grow.

Mobile-first Beikost-App (React 18) für Eltern: vom Reifecheck über den ersten Löffel bis zum Familientisch.
Inhaltliche Grundlage ist der *Beikoststart-Guide* von Cathrin Balsies (nourish.baby.kitchen). Alle Texte sind
eigenständig formuliert, mit Seitenangaben belegt und an aktuellen Leitlinien geprüft (Netzwerk Gesund ins Leben, DGE,
BfR, WHO 2023, ESPGHAN 2017, EAACI 2020, S3-Leitlinie Allergieprävention, ERC 2021).

## Module

| Bereich | Inhalt |
|---|---|
| **Onboarding** | 7 Schritte: Kind, Reifezeichen, Start, Griff, Milch & Methode (BLW/Brei/Mix), Allergien/Unverträglichkeiten/Ernährungsweise, bekannte Lebensmittel, Datenschutz. Ohne alle 3 Hauptreifezeichen keine Startempfehlung; vor der 17. Woche nie. |
| **Today** | Alter, Phase, Beikostwoche, heutige Mahlzeiten (abhaken inkl. Allergen-Dokumentation), *Today’s Little Bite*, 4-Wochen-Fahrplan, Allergen-Einführung/-Wiederholung, empfohlenes Rezept, nächste Lebensmittel, Nährstoff des Tages, Fortschritt, Einkauf, Vorrat. |
| **Planner** | Tag/Woche/Monat; automatischer Wochenplan (Entwicklungsstand, Eisen, Fette, DHA, Vielfalt, Saison, Allergen-Reihenfolge mit nur einem neuen Allergen, wöchentliche Wiederholung); Austauschen, Verschieben, Hinzufügen, Entfernen; Mahlzeitenfrequenz automatisch oder fest. Keine Verzehrmengen. |
| **Explore** | Food Library (129 Lebensmittel, 14 Gruppen, Suche + Filter nach Stufe, Nährstoff, Allergen, Zubereitung, Status), Recipe Studio (65 Rezepte, 12 Kategorien, Mengen skalieren, Favoriten, Einkaufsliste, Wochenplan, ähnliche Rezepte), Cutting Guide (maßstabsgetreue SVGs je Griffstufe, Faust-Check, Druck-Test), Nutrient Atlas (13 Nährstoffe, qualitative Angebotsvielfalt). |
| **Journal** | 100 First Foods (botanische Sammlung), Allergen-Tracker (Top 9, Status, Verlauf, Reaktionshinweise, Erinnerungen), Gut Health Journal (Tagebuch, Frequenzdiagramm, Stuhl-Guide, Warnzeichen, 72-h-Zeitbezug zu neuen Lebensmitteln ohne Ursachenzuschreibung). |
| **Profile** | Profil bearbeiten, Darstellung (System/Hell/Dunkel), Erinnerungen, Cloud-Sicherung, Backup-Export/-Import, Quellen & „Kritisch geprüft“, Daten zurücksetzen. |
| **Safety Center** | Aus jedem Screen erreichbar (Topbar): Notruf 112, Würgen vs. Verschlucken, Erste Hilfe nach ERC 2021, Sitzposition, Verschluckungsgefahren, Tabu-Liste, Hygiene, allergische Reaktionen, Warnzeichen. |
| **Küche** | Einkaufsliste (aus Wochenplan, zusammengefasst, nach Abteilungen, Mengen bearbeiten, eigene Produkte, Vorrat berücksichtigen, kopieren/teilen/drucken bzw. als Datei), Vorratskammer (Typen, Daten, Haltbarkeits-Orientierung, Rezeptvorschläge). |

## Kritisch geprüfte Handbuch-Aussagen

Leber (Vitamin A → im 1. LJ nicht empfohlen, nie automatisch geplant), Knochenmark (kein belegter Nutzen, nicht geplant),
Ghee (in Maßen; Basis Pflanzenöl), Knochenbrühe („darmheilend“ nicht belegt), Chiasamen (nur gequollen, kleine Mengen),
Sauerkraut/Fermente (Salz, Wirkung nicht belegt), Hanfsamen (THC → nicht empfohlen), Rapsöl (Leitlinien empfehlen es),
Salz (kein Zusatz im 1. LJ), Allergen-Zeitplan (Weizen/Milchprodukte früher möglich). Details: Profil → Quellen.

## Architektur

```
src/
  data/       foods.js (129) · recipes.js (65) · knowledge.js (Allergene, Nährstoffe, Safety, Fahrplan, Quellen)
  lib/        logic.js (reine Fachlogik: Alter, Reife, Phasen, Planer, Allergenstatus, Einkauf, Vorrat)
              store.js (Reducer, Migration, Persistenz, Backup, Beispielprofil)
  components/ ui.jsx (Design-Primitives, Icons) · art.jsx (botanische SVGs) · meal.jsx (Mahlzeit-Sheets)
  screens/    Onboarding, Today, Planner, Explore, Cutting, Nutrients, Journal, Kitchen, Profile, Safety
```

* Zentrales State-Management über `useReducer` + Context; jede Änderung setzt `updatedAt`.
* Persistenz: `localStorage` (Standard). Optional private Cloud-Kopie im eigenen claude.ai-Konto (Artifact-DB,
  Pfad `data/users/<id>/state`, nur für die Person lesbar). Kein Tracking, keine Drittanbieter außer Google Fonts und cdnjs (React).
* Fachlogik ist DOM-frei und mit `node --test` getestet; `tests/e2e.mjs` klickt die gesamte App mit Playwright durch.
* PWA-Vorbereitung: `public/manifest.webmanifest`, Icon, `dist/first-bites.html` als eigenständige Seite; Safe Areas über `env()`.

## Bauen & testen

```bash
npm install
npm run build        # dist/first-bites.html (eigenständig) + artifact/first-bites.html (Artifact-Fragment)
npm test             # Fachlogik
NODE_PATH=$(npm root -g) node tests/e2e.mjs   # Klick-Durchlauf (Playwright)
```

## Bekannte Einschränkungen (ehrlich dokumentiert)

* **Erinnerungen** erscheinen in der App (Today, Badge im Journal). System-Push ist im Artifact-Viewer nicht verfügbar
  und wird nicht vorgetäuscht; für eine native/PWA-Version ist eine Notification-Schicht vorgesehen.
* **Drucken/Teilen**: Im eingebetteten Viewer blockiert → dort „Kopieren“ und „Als Datei“; in der eigenständigen Seite
  stehen `window.print()` und Web Share zur Verfügung.
* **Bilder**: statt Food-Fotografie handgezeichnete Vektor-Illustrationen (keine generierten Bilder, v. a. nicht für
  sicherheitsrelevante Schneideanleitungen). Echte Fotografie ist für eine App-Store-Version vorgesehen.
* Nährstoffangaben sind **qualitativ**; die App macht keine Aussagen über tatsächliche Aufnahme oder Versorgung.

FIRST BITES ersetzt keine kinderärztliche Beratung und keinen Säuglings-Erste-Hilfe-Kurs.
