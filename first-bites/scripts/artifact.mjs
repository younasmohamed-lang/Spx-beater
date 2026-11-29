// Erzeugt aus dem Vite-Build (1) eine eigenständige HTML-Datei und (2) das Artifact-Fragment.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
const dist = new URL('../dist/', import.meta.url);
const js = readFileSync(new URL('app.js', dist), 'utf8').replace(/<\/script/gi, '<\\/script');
const cssFile = readdirSync(dist).find(f => f.endsWith('.css'));
const css = readFileSync(new URL(cssFile, dist), 'utf8');
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Manrope:wght@400;500;600;700&display=swap">';
const REACT = '<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>';
const body = `<div id="root"></div>\n${REACT}\n<script>${js}</script>`;
const fragment = `<title>First Bites</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n${FONTS}\n<style>${css}</style>\n${body}\n`;
const standalone = `<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#F6F3EB">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg">\n<title>First Bites</title>\n${FONTS}\n<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}${css}</style>\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
mkdirSync(new URL('../artifact/', import.meta.url), { recursive: true });
writeFileSync(new URL('../artifact/first-bites.html', import.meta.url), fragment);
writeFileSync(new URL('first-bites.html', dist), standalone);
console.log('artifact/first-bites.html', (fragment.length / 1024).toFixed(0) + ' KB');
