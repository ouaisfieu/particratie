// Plugins Sätteri (pipeline Markdown natif d'Astro) pour le site.
// 1. baseLinks : préfixe les liens internes absolus (« /comprendre/... ») par le
//    chemin de base du site (ex. « /particratie »), pour que le contenu reste
//    portable si le site change d'adresse.
// 2. typoFr : insère des espaces fines insécables avant « ; : ! ? » et à
//    l'intérieur des guillemets français, sauf dans le code. Pages françaises
//    uniquement : le néerlandais, l'allemand et l'anglais ne mettent pas d'espace devant ces signes.
// 3. notesNl : traduit en néerlandais le titre et les libellés des notes de bas
//    de page sur les pages néerlandaises (le libellé français est réglé
//    globalement dans astro.config.mjs).
// 4. notesDe : même chose en allemand sur les pages allemandes (src/content/docs/de/).
// 5. notesEn : même chose en anglais sur les pages anglaises (src/content/docs/en/).
import { defineHastPlugin } from 'satteri';

export function baseLinks(base = '/') {
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return defineHastPlugin({
    name: 'particratie-base-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (
          prefix &&
          typeof href === 'string' &&
          href.startsWith('/') &&
          !href.startsWith('//') &&
          !href.startsWith(prefix + '/')
        ) {
          ctx.setProperty(node, 'href', prefix + href);
        }
      },
    },
  });
}

const SKIP = new Set(['code', 'pre', 'script', 'style', 'kbd', 'samp']);
const NNBSP = ' ';

/** Vrai si le document compilé est une page néerlandaise (src/content/docs/nl/). */
function estNl(fileURL) {
  return Boolean(fileURL && /\/content\/docs\/nl\//.test(fileURL.pathname));
}

/** Vrai si le document compilé est une page allemande (src/content/docs/de/). */
function estDe(fileURL) {
  return Boolean(fileURL && /\/content\/docs\/de\//.test(fileURL.pathname));
}

/** Vrai si le document compilé est une page anglaise (src/content/docs/en/). */
function estEn(fileURL) {
  return Boolean(fileURL && /\/content\/docs\/en\//.test(fileURL.pathname));
}

export function typoFr() {
  return ({ fileURL }) => (estNl(fileURL) || estDe(fileURL) || estEn(fileURL) ? null : typoFrPlugin());
}

function typoFrPlugin() {
  return defineHastPlugin({
    name: 'particratie-typo-fr',
    text(node, ctx) {
      let parent = ctx.parent(node);
      while (parent) {
        if (parent.type === 'element' && SKIP.has(parent.tagName)) return;
        parent = parent.type === 'root' ? undefined : ctx.parent(parent);
      }
      const value = node.value;
      if (!/[«»;:!?%]/.test(value)) return;
      const next = value
        .replace(/«[  ]?/g, '«' + NNBSP)
        .replace(/[  ]?»/g, NNBSP + '»')
        .replace(/[  ]([;!?%])/g, NNBSP + '$1')
        .replace(/[  ](:)(?=\s|$)/g, ' $1');
      if (next !== value) return { ...node, value: next };
    },
  });
}

export function notesNl() {
  return ({ fileURL }) => (estNl(fileURL) ? notesPlugin('nl', 'Noten en bronnen', 'Terug naar noot') : null);
}

export function notesDe() {
  return ({ fileURL }) =>
    estDe(fileURL) ? notesPlugin('de', 'Anmerkungen und Quellen', 'Zurück zu Anmerkung') : null;
}

export function notesEn() {
  return ({ fileURL }) => (estEn(fileURL) ? notesPlugin('en', 'Notes and sources', 'Back to note') : null);
}

function notesPlugin(lang, titre, retour) {
  return defineHastPlugin({
    name: `particratie-notes-${lang}`,
    element: {
      filter: ['h2', 'a'],
      visit(node, ctx) {
        const p = node.properties ?? {};
        if (node.tagName === 'h2' && p.id === 'footnote-label') {
          return { ...node, children: [{ type: 'text', value: titre }] };
        }
        if (node.tagName === 'a' && (p.dataFootnoteBackref !== undefined || p['data-footnote-backref'] !== undefined)) {
          const label = String(p.ariaLabel ?? p['aria-label'] ?? '');
          const ref = label.replace(/^.*?(\d[\d-]*)\s*$/, '$1');
          ctx.setProperty(node, 'ariaLabel', `${retour} ${ref}`);
        }
      },
    },
  });
}
