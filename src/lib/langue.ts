// Langue d'une page d'après son adresse : les pages néerlandaises vivent sous
// « /nl/ », les pages allemandes sous « /de/ », les pages anglaises sous « /en/ ». Sert aux composants (graphiques, chiffres clés) pour choisir leurs
// libellés et le format des nombres.
export type Langue = 'fr' | 'nl' | 'de' | 'en';

export function langueDe(url: URL): Langue {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  for (const l of ['nl', 'de', 'en'] as const) {
    if (path.startsWith(`/${l}/`) || path === `/${l}`) return l;
  }
  return 'fr';
}

/** Libellés fixes des graphiques, dans chaque langue. */
export const libelles = {
  fr: {
    tableau: 'Voir les données sous forme de tableau',
    element: 'Élément',
    valeur: 'Valeur',
    precision: 'Précision',
    variation: 'Variation',
    source: 'Source : ',
    sources: 'Sources : ',
    sep: ' ; ',
    deux: ' : ',
    chiffresCles: 'Chiffres clés',
  },
  nl: {
    tableau: 'Gegevens als tabel bekijken',
    element: 'Element',
    valeur: 'Waarde',
    precision: 'Toelichting',
    variation: 'Verandering',
    source: 'Bron: ',
    sources: 'Bronnen: ',
    sep: '; ',
    deux: ': ',
    chiffresCles: 'Kerncijfers',
  },
  de: {
    tableau: 'Daten als Tabelle anzeigen',
    element: 'Element',
    valeur: 'Wert',
    precision: 'Erläuterung',
    variation: 'Veränderung',
    source: 'Quelle: ',
    sources: 'Quellen: ',
    sep: '; ',
    deux: ': ',
    chiffresCles: 'Kennzahlen',
  },
  en: {
    tableau: 'View the data as a table',
    element: 'Item',
    valeur: 'Value',
    precision: 'Note',
    variation: 'Change',
    source: 'Source: ',
    sources: 'Sources: ',
    sep: '; ',
    deux: ': ',
    chiffresCles: 'Key figures',
  },
} as const;
