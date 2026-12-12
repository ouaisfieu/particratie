// Langue d'une page d'après son adresse : les pages néerlandaises vivent sous
// « /nl/ ». Sert aux composants (graphiques, chiffres clés) pour choisir leurs
// libellés et le format des nombres.
export type Langue = 'fr' | 'nl';

export function langueDe(url: URL): Langue {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  return path.startsWith('/nl/') || path === '/nl' ? 'nl' : 'fr';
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
} as const;
