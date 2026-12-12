// Plugins Sätteri (pipeline Markdown natif d'Astro) pour le site.
// 1. baseLinks : préfixe les liens internes absolus (« /comprendre/... ») par le
//    chemin de base du site (ex. « /particratie »), pour que le contenu reste
//    portable si le site change d'adresse.
// 2. typoFr : insère des espaces fines insécables avant « ; : ! ? » et à
//    l'intérieur des guillemets français, sauf dans le code.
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

export function typoFr() {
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
