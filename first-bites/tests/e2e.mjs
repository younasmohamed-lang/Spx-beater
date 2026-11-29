// Klickt durch die App (Standalone-Build) und meldet Konsolenfehler.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
import path from 'node:path';
const root = path.resolve(new URL('..', import.meta.url).pathname);
const html = readFileSync(path.join(root, 'dist/first-bites.html'), 'utf8');
const shots = process.argv[2] || null;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
await page.route('**/*', route => {
  const u = route.request().url();
  if (u.startsWith('http://app.local/')) return route.fulfill({ contentType: 'text/html', body: html });
  if (u.includes('react-dom.production')) return route.fulfill({ contentType: 'text/javascript', body: readFileSync(path.join(root, 'node_modules/react-dom/umd/react-dom.production.min.js')) });
  if (u.includes('react.production')) return route.fulfill({ contentType: 'text/javascript', body: readFileSync(path.join(root, 'node_modules/react/umd/react.production.min.js')) });
  return route.abort();
});
const shot = async n => { if (shots) await page.screenshot({ path: `${shots}/${n}.png`, fullPage: false }); };
const click = async (sel, opts) => { await page.locator(sel).first().click(opts); await page.waitForTimeout(120); };
const step = async (name, fn) => { try { await fn(); console.log('ok  ', name); } catch (e) { errors.push(name + ': ' + e.message.split('\n')[0]); console.log('FAIL', name, e.message.split('\n')[0]); } };

await page.goto('http://app.local/');
await page.waitForSelector('text=Profil anlegen');
await shot('01-welcome');
// Onboarding komplett
await step('onboarding', async () => {
  await click('text=Profil anlegen');
  await page.fill('#ob-name', 'Mila');
  const bd = new Date(Date.now() - 200 * 864e5).toISOString().slice(0, 10);
  await page.fill('#ob-birth', bd);
  await click('text=Weiter');
  await shot('02-reife-empty');
  for (const id of ['sitzen', 'kopf', 'zunge']) await page.locator(`label[for="r-${id}"]`).click();
  await shot('03-reife');
  await click('text=Weiter');
  await click('button:has-text("Gestartet")');
  await page.fill('#ob-start', new Date(Date.now() - 9 * 864e5).toISOString().slice(0, 10));
  await click('text=Weiter');
  await click('text=Pre-Nahrung');
  await click('text=Weiter');
  await click('.chips button:has-text("Kuhmilch")');
  await click('text=Weiter');
  await click('.food-tile:has-text("Avocado")');
  await click('.food-tile:has-text("Karotte")');
  await click('text=Weiter');
  await shot('04-daten');
  await click('text=Los geht’s');
  await page.waitForSelector('text=Today’s Little Bite');
});
await shot('05-today');
await step('today meal sheet serve', async () => {
  await click('.meal');
  await shot('06-mealsheet');
  await click('button:has-text("Als angeboten markieren")');
});
await step('today swap', async () => {
  await click('.meal'); await click('button:has-text("Austauschen")'); await page.locator('.sheet .row').first().click(); await page.waitForTimeout(150);
});
await step('planner', async () => {
  await click('nav >> text=Planner'); await shot('07-planner');
  await click('.seg >> text=Woche'); await shot('08-week');
  await click('.seg >> text=Monat'); await shot('09-month');
  await click('.seg >> text=Tag');
  await click('text=Woche neu vorschlagen');
  await click('text=Einkaufsliste für diese Woche');
  await click('text=Aus Wochenplan'); await shot('10-shopping');
  await click('text=Eigenes Produkt'); await page.fill('#si-name', 'Feuchttücher'); await click('.sheet >> text=Hinzufügen');
  await click('text=Kopieren');
  await click('[aria-label="Zurück"]');
});
await step('explore foods', async () => {
  await click('nav >> text=Explore'); await shot('11-explore');
  await click('text=Food Library'); await shot('12-foods');
  await page.fill('input[aria-label="Lebensmittel suchen"]', 'lachs');
  await click('.food-tile'); await shot('13-food');
  await click('.chip:has-text("Vertragen")');
  await click('text=Im Cutting Guide ansehen'); await shot('14-cutting');
  await click('.seg >> text=Pinzetten');
  await click('[aria-label="Zurück"]'); await click('[aria-label="Zurück"]'); await click('[aria-label="Zurück"]');
});
await step('recipes', async () => {
  await click('text=Recipe Studio'); await shot('15-recipes');
  await click('.chip:has-text("Passt jetzt")');
  await click('.recipe-card'); await shot('16-recipe');
  await click('[aria-label="Mehr"]');
  await click('text=Zur Einkaufsliste');
  await click('text=Zum Wochenplan'); await click('.sheet >> button:has-text("Hinzufügen")');
  await click('[aria-label="Als Favorit speichern"]');
  await click('[aria-label="Zurück"]'); await click('[aria-label="Zurück"]');
});
await step('nutrients', async () => {
  await click('text=Nutrient Atlas'); await shot('17-atlas');
  await click('.list .row'); await shot('18-nutrient');
  await click('[aria-label="Zurück"]'); await click('[aria-label="Zurück"]');
});
await step('journal', async () => {
  await click('nav >> text=Journal'); await shot('19-journal');
  await click('text=100 First Foods'); await shot('20-firstfoods'); await click('[aria-label="Zurück"]');
  await click('text=Allergen-Tracker'); await shot('21-allergens');
  await click('.row:has-text("Hühnerei")'); await click('text=Gabe dokumentieren');
  await page.selectOption('#ex-rx', 'mild'); await shot('22-reaction');
  await click('.sheet >> text=Speichern');
  await click('[aria-label="Zurück"]'); await click('[aria-label="Zurück"]');
  await click('text=Gut Health Journal'); await click('text=Eintrag hinzufügen');
  await click('.swatch-btn:has-text("Rot")'); await shot('23-gut-entry');
  await click('.sheet >> text=Speichern'); await shot('24-gut');
  await click('.seg >> text=Stuhl-Guide'); await shot('25-stoolguide');
  await click('.seg >> text=Verstopfung');
  await click('[aria-label="Zurück"]');
});
await step('profile', async () => {
  await click('nav >> text=Profile'); await shot('26-profile');
  await click('.seg >> text=Dunkel'); await click('nav >> text=Today'); await shot('27-dark'); await click('nav >> text=Profile');
  await click('.seg >> text=System');
  await click('text=Backup exportieren'); await click('text=Text anzeigen'); await click('[aria-label="Zurück"]');
  await click('text=Quellen & wissenschaftliche'); await shot('28-sources'); await click('[aria-label="Zurück"]');
  await click('text=Vorratskammer'); await click('button:has-text("Hinzufügen")'); await page.fill('#pa-name', 'Kürbispüree'); await click('.sheet >> text=Speichern'); await shot('29-pantry'); await click('[aria-label="Zurück"]');
});
await step('safety', async () => { await click('.sos'); await shot('30-safety'); await click('text=Ungeeignet im 1. Lebensjahr'); await click('[aria-label="Zurück"]'); });
await step('persist reload', async () => {
  await page.reload(); await page.waitForSelector('nav', { timeout: 5000 }); await click('nav >> text=Profile'); await page.waitForTimeout(300);
  const t = await page.inputValue('#p-name'); if (t !== 'Mila') throw new Error('Name nach Reload nicht vorhanden');
});
await step('reset', async () => {
  await click('nav >> text=Profile'); await click('text=Alle Daten löschen'); await click('text=Ja, endgültig löschen'); await page.waitForSelector('text=Profil anlegen');
  await click('text=Mit Beispielprofil ansehen'); await page.waitForSelector('text=Beispielprofil'); await shot('31-demo');
});
for (const tab of ['Today','Planner','Explore','Journal','Profile']) { await click('nav >> text=' + tab); const w = await page.evaluate(() => { const vw = document.documentElement.clientWidth; return [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.right > vw + 1 && !el.closest('.hscroll,.chips.scroll'); }).slice(0,5).map(el => el.tagName + '.' + el.className + ' ' + Math.round(el.getBoundingClientRect().right)); }); if (w.length) errors.push(tab + ' overflow: ' + w.join(' | ')); }
// horizontales Scrollen?
const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
if (ov > 0) errors.push('horizontal overflow ' + ov + 'px');
console.log('\nERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
await browser.close();
