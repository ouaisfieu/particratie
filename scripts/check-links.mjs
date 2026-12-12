#!/usr/bin/env node
// Vérifie les liens internes du site construit : chaque lien vers une page du
// site doit mener à un fichier existant, et chaque ancre (#...) à un identifiant
// présent dans la page visée. Les liens externes ne sont pas testés.
//
// Usage : node scripts/check-links.mjs dist

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(process.argv[2] ?? 'dist');
const SITE = 'https://ouaisfieu.github.io';
const BASE = '/particratie/';

async function listHtml(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listHtml(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const safeDecode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

// URL publique d'un fichier de dist, par exemple dist/outils/faq/index.html -> /particratie/outils/faq/
function urlOf(file) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  return BASE + rel.replace(/index\.html$/, '');
}

// Fichier de dist correspondant à un chemin public, ou null s'il n'existe pas.
async function fileFor(pathname) {
  if (!pathname.startsWith(BASE)) return null;
  const rel = safeDecode(pathname.slice(BASE.length));
  const candidates = rel === '' || rel.endsWith('/') ? [rel + 'index.html'] : [rel, rel + '/index.html', rel + '.html'];
  for (const c of candidates) {
    const full = path.join(DIST, c);
    try {
      if ((await stat(full)).isFile()) return full;
    } catch {
      /* fichier absent */
    }
  }
  return null;
}

const idCache = new Map();
async function idsOf(file) {
  if (!idCache.has(file)) {
    const html = await readFile(file, 'utf8');
    const ids = new Set();
    for (const m of html.matchAll(/\s(?:id|name)="([^"]*)"/g)) ids.add(decodeEntities(m[1]));
    idCache.set(file, ids);
  }
  return idCache.get(file);
}

const files = await listHtml(DIST);
const problems = [];
let checked = 0;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const pageUrl = new URL(urlOf(file), SITE);
  for (const m of html.matchAll(/<(a|link|img|script|source)\b[^>]*?\s(?:href|src)="([^"]*)"[^>]*>/g)) {
    // La balise canonical de la page 404 pointe vers une adresse qui n'existe pas : normal.
    if (/rel="canonical"/.test(m[0])) continue;
    const raw = decodeEntities(m[2]).trim();
    if (!raw || /^(mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
    let url;
    try {
      url = new URL(raw, pageUrl);
    } catch {
      problems.push(`${urlOf(file)} : lien illisible « ${raw} »`);
      continue;
    }
    if (url.origin !== SITE) continue; // lien externe
    if (!url.pathname.startsWith(BASE)) {
      // Autre site hébergé sur le même domaine (lien absolu) : externe. Un lien relatif
      // à la racine qui sort du site signale en revanche un préfixe /particratie oublié.
      if (raw.startsWith('/')) problems.push(`${urlOf(file)} : lien hors du site ${raw} (préfixe ${BASE} manquant ?)`);
      continue;
    }
    checked++;
    const target = await fileFor(url.pathname);
    // Le sélecteur de langue de la page 404 propose /404/, /nl/404/ et /de/404/, qui n'existent
    // pas en tant que pages : GitHub Pages y répond par 404.html, ce qui est voulu.
    if (!target && path.basename(file) === '404.html' && /\/404\/$/.test(url.pathname)) continue;
    if (!target) {
      problems.push(`${urlOf(file)} : cible introuvable ${url.pathname}`);
      continue;
    }
    if (url.hash.length > 1 && target.endsWith('.html')) {
      const id = safeDecode(url.hash.slice(1));
      if (!(await idsOf(target)).has(id)) {
        problems.push(`${urlOf(file)} : ancre introuvable ${url.pathname}#${id}`);
      }
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} lien(s) interne(s) cassé(s) sur ${checked} vérifié(s) :`);
  for (const p of [...new Set(problems)]) console.error('  - ' + p);
  process.exit(1);
}
console.log(`Liens internes : ${checked} vérifiés dans ${files.length} pages, aucun problème.`);
