// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { baseLinks, typoFr } from './src/plugins/satteri-fr.mjs';

// Adresse de publication (GitHub Pages). Si le site passe un jour sur un nom de
// domaine propre, il suffit de changer SITE et BASE ici : les liens internes du
// contenu (écrits « /comprendre/... ») suivent automatiquement.
const SITE = 'https://ouaisfieu.github.io';
const BASE = '/particratie';
const REPO = 'https://github.com/ouaisfieu/particratie';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: 'Notes et sources',
            backContent: '↩',
            backLabel: 'Retour à l’appel de note {reference}',
          },
        },
        smartPunctuation: { quotes: true, dashes: false, ellipses: true },
      },
      hastPlugins: [baseLinks(BASE), typoFr()],
    }),
  },
  integrations: [
    starlight({
      title: 'Particratie',
      description:
        'Site de référence sur la particratie en Belgique : comprendre le pouvoir des partis, évaluer ce qu’il fait à la citoyenneté et à la démocratie, et agir.',
      logo: { src: './src/assets/logo.svg', alt: 'Particratie' },
      favicon: '/favicon.svg',
      locales: { root: { label: 'Français', lang: 'fr' } },
      social: [{ icon: 'github', label: 'Code source sur GitHub', href: REPO }],
      editLink: { baseUrl: `${REPO}/edit/main/` },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css', './src/styles/viz.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:locale', content: 'fr_BE' } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}${BASE}/og.png` } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
      sidebar: [
        { label: 'Accueil', link: '/' },
        {
          label: 'Comprendre',
          items: [
            'comprendre/definition',
            'comprendre/histoire',
            'comprendre/acteurs',
            {
              label: 'Les mécanismes',
              items: [
                'comprendre/mecanismes/listes-et-vote',
                'comprendre/mecanismes/formation-des-gouvernements',
                'comprendre/mecanismes/parlement',
                'comprendre/mecanismes/cabinets-et-nominations',
                'comprendre/mecanismes/financement',
              ],
            },
          ],
        },
        {
          label: 'Évaluer',
          items: [
            'evaluer/these',
            'evaluer/citoyennete',
            'evaluer/democratie',
            'evaluer/cout',
            'evaluer/niveaux-de-pouvoir',
            'evaluer/etudes-de-cas',
            'evaluer/contre-arguments',
            'evaluer/bilan',
          ],
        },
        {
          label: 'Agir',
          items: ['agir/reformes', 'agir/democratie-deliberative', 'agir/citoyen'],
        },
        {
          label: 'Outils',
          items: [
            'outils/chiffres',
            'outils/partis',
            'outils/chronologie',
            'outils/glossaire',
            'outils/faq',
            'outils/bibliographie',
          ],
        },
        { label: 'À propos et méthode', link: '/a-propos/' },
      ],
    }),
  ],
});
