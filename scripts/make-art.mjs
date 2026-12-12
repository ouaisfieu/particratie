// Génère l'illustration de la page d'accueil (hémicycle de 150 sièges et, au
// centre, cinq présidents de parti) et l'image de partage pour les réseaux.
// Usage : node scripts/make-art.mjs
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

function hemicycle({ cx, cy, r0, r1, rows, seats, dot }) {
  const radii = Array.from({ length: rows }, (_, i) => r0 + ((r1 - r0) * i) / (rows - 1));
  const sum = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.round((seats * r) / sum));
  counts[rows - 1] += seats - counts.reduce((a, b) => a + b, 0);
  const pts = [];
  radii.forEach((r, i) => {
    const n = counts[i];
    for (let k = 0; k < n; k++) {
      const a = Math.PI - (Math.PI * k) / (n - 1);
      pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]);
    }
  });
  return pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${dot}"/>`).join('');
}

function presidents({ cx, cy, r, dot }) {
  const out = [];
  for (let k = 0; k < 5; k++) {
    const a = Math.PI - (Math.PI * (k + 1)) / 6;
    out.push(`<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy - r * Math.sin(a)).toFixed(1)}" r="${dot}"/>`);
  }
  return out.join('');
}

// Illustration de la page d'accueil (fond transparent, lisible en clair et en sombre).
const hero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 215" role="img" aria-label="Un hémicycle de 150 sièges et, au centre, cinq présidents de parti">
  <g fill="#3d82d8" fill-opacity="0.42">${hemicycle({ cx: 200, cy: 205, r0: 78, r1: 190, rows: 7, seats: 150, dot: 5.2 })}</g>
  <path d="M152 205 a48 48 0 0 1 96 0" fill="none" stroke="#3d82d8" stroke-opacity="0.35" stroke-width="1.5"/>
  <g fill="#f2a600">${presidents({ cx: 200, cy: 205, r: 34, dot: 7.5 })}</g>
</svg>
`;
writeFileSync('src/assets/hero.svg', hero);

// Image de partage 1200 x 630.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#12253f"/>
  <g transform="translate(700 160) scale(1.25)">
    <g fill="#6aa3e8" fill-opacity="0.45">${hemicycle({ cx: 200, cy: 205, r0: 78, r1: 190, rows: 7, seats: 150, dot: 5.2 })}</g>
    <g fill="#f2a600">${presidents({ cx: 200, cy: 205, r: 34, dot: 7.5 })}</g>
  </g>
  <text x="80" y="250" font-family="Inter" font-weight="700" font-size="92" fill="#ffffff">Particratie</text>
  <text x="80" y="320" font-family="Inter" font-weight="500" font-size="36" fill="#cfe1f7">Le pouvoir des partis en Belgique</text>
  <text x="80" y="372" font-family="Inter" font-weight="400" font-size="30" fill="#cfe1f7" fill-opacity="0.8">Comprendre · Évaluer · Agir</text>
  <text x="80" y="540" font-family="Inter" font-weight="400" font-size="24" fill="#cfe1f7" fill-opacity="0.7">Site de référence indépendant et sourcé</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');
console.log('hero.svg et og.png générés');
