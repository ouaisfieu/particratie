// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { baseLinks, typoFr, notesNl, notesDe, notesEn } from './src/plugins/satteri-fr.mjs';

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
      hastPlugins: [baseLinks(BASE), typoFr(), notesNl(), notesDe(), notesEn()],
    }),
  },
  integrations: [
    starlight({
      title: 'Particratie',
      description:
        'Site de référence sur la particratie en Belgique : comprendre le pouvoir des partis, évaluer ce qu’il fait à la citoyenneté et à la démocratie, et agir.',
      // Les pages néerlandaises vivent sous /nl/, les allemandes sous /de/ et les anglaises sous /en/, avec les mêmes chemins que les
      // pages françaises : Starlight relie ainsi chaque page à sa traduction
      // (sélecteur de langue et balises hreflang).
      logo: { src: './src/assets/logo.svg', alt: 'Particratie' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Français', lang: 'fr-BE' },
        nl: { label: 'Nederlands', lang: 'nl-BE' },
        de: { label: 'Deutsch', lang: 'de-BE' },
        en: { label: 'English', lang: 'en-GB' },
      },
      routeMiddleware: './src/route-middleware.ts',
      social: [{ icon: 'github', label: 'Code source sur GitHub', href: REPO }],
      editLink: { baseUrl: `${REPO}/edit/main/` },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css', './src/styles/viz.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}${BASE}/og.png` } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
      sidebar: [
        { label: 'Accueil', translations: { nl: 'Home', de: 'Startseite', en: 'Home' }, link: '/' },
        {
          label: 'Comprendre',
          translations: { nl: 'Begrijpen', de: 'Verstehen', en: 'Understand' },
          items: [
            'comprendre/definition',
            'comprendre/histoire',
            'comprendre/acteurs',
            {
              label: 'Les mécanismes',
              translations: { nl: 'De mechanismen', de: 'Die Mechanismen', en: 'The mechanisms' },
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
          translations: { nl: 'Evalueren', de: 'Bewerten', en: 'Assess' },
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
          translations: { nl: 'Handelen', de: 'Handeln', en: 'Act' },
          items: ['agir/reformes', 'agir/democratie-deliberative', 'agir/citoyen'],
        },
        {
          label: 'Outils',
          translations: { nl: 'Hulpmiddelen', de: 'Werkzeuge', en: 'Tools' },
          items: [
            'outils/chiffres',
            'outils/partis',
            'outils/chronologie',
            'outils/glossaire',
            'outils/faq',
            'outils/bibliographie',
          ],
        },
        { label: 'À propos et méthode', translations: { nl: 'Over en methode', de: 'Über uns und Methode', en: 'About and method' }, link: '/a-propos/' },
      ],
    }),
  ],
});
