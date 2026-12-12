// Données chiffrées utilisées par les graphiques du site.
// Chaque jeu de données porte sa source : modifier un chiffre ici le met à jour
// partout où il est affiché. Les montants sont en unités indiquées par `unit`.

export interface Source {
  label: string;
  href: string;
}

export interface Bar {
  label: string;
  value: number;
  /** Texte affiché à la place de la valeur brute (ex. « ≈ 11 »). */
  display?: string;
  /** Précision montrée dans l'infobulle et le tableau. */
  note?: string;
  /** Met la barre en évidence (les autres passent en gris). */
  highlight?: boolean;
}

export interface Dumbbell {
  label: string;
  from: number;
  to: number;
  fromNote?: string;
  toNote?: string;
}

const CHAMBRE_GOUVERNEMENTS: Source = {
  label: 'Chambre des représentants, fiche « Les gouvernements belges » (2025)',
  href: 'https://www.lachambre.be/kvvcr/pdf_sections/pri/fiche/fr_17_01.pdf',
};

/** Jours entre le scrutin fédéral et l'entrée en fonction du gouvernement de plein exercice. */
export const formations = {
  title: 'Durée des formations du gouvernement fédéral',
  subtitle:
    'Nombre de jours entre le scrutin et l’entrée en fonction du gouvernement de plein exercice',
  unit: ' j',
  sources: [
    CHAMBRE_GOUVERNEMENTS,
    {
      label: 'Euronews, 3 février 2025 (prestation de serment du gouvernement De Wever)',
      href: 'https://www.euronews.com/2025/02/03/flemish-nationalist-bart-de-wever-sworn-in-as-belgian-prime-minister',
    },
    {
      label: 'Dates des scrutins : Wikipédia, « List of elections in Belgium »',
      href: 'https://en.wikipedia.org/wiki/List_of_elections_in_Belgium',
    },
  ],
  note: 'Calcul du site à partir des dates de scrutin et de nomination. Les sources varient d’un ou deux jours selon qu’elles comptent jusqu’à la nomination ou au serment.',
  data: [
    { label: 'Martens VIII (scrutin de 1987)', value: 148, note: 'Scrutin du 13 décembre 1987, gouvernement nommé le 9 mai 1988' },
    { label: 'Dehaene I (1991)', value: 104, note: 'Scrutin du 24 novembre 1991, gouvernement nommé le 7 mars 1992' },
    { label: 'Dehaene II (1995)', value: 33, note: 'Scrutin du 21 mai 1995, gouvernement nommé le 23 juin 1995' },
    { label: 'Verhofstadt I (1999)', value: 29, note: 'Scrutin du 13 juin 1999, gouvernement nommé le 12 juillet 1999' },
    { label: 'Verhofstadt II (2003)', value: 55, note: 'Scrutin du 18 mai 2003, gouvernement nommé le 12 juillet 2003' },
    { label: 'Leterme I (2007)', value: 284, note: 'Scrutin du 10 juin 2007. Un gouvernement intérimaire (Verhofstadt III) est installé après 194 jours, Leterme I le 20 mars 2008' },
    { label: 'Di Rupo (2010)', value: 541, highlight: true, note: 'Scrutin du 13 juin 2010, prestation de serment le 6 décembre 2011 : record mondial souvent cité' },
    { label: 'Michel I (2014)', value: 139, note: 'Scrutin du 25 mai 2014, gouvernement nommé le 11 octobre 2014' },
    { label: 'De Croo (2019)', value: 494, note: 'Scrutin du 26 mai 2019, gouvernement nommé le 1er octobre 2020' },
    { label: 'De Wever (2024)', value: 239, note: 'Scrutin du 9 juin 2024, prestation de serment le 3 février 2025' },
  ] satisfies Bar[],
};

export const cabinets = {
  title: 'Taille des cabinets ministériels',
  subtitle: 'Nombre de collaborateurs politiques des ministres, par gouvernement (ordres de grandeur)',
  unit: '',
  sources: [
    {
      label: 'Business AM, 19 février 2021 (chiffres du Gerfa et enquête VRT)',
      href: 'https://fr.businessam.be/?p=54472',
    },
    {
      label: 'La Libre, 30 mai 2022 (cabinets bruxellois)',
      href: 'https://www.lalibre.be/belgique/politique-belge/2022/05/30/en-france-quand-on-dit-quun-ministre-a-80-cabinettards-ils-hallucinent-WPWVAIDRAFFEHLZ3U6IR6IDVWI/',
    },
    {
      label: 'The Brussels Times, 14 février 2025 (plafond du gouvernement De Wever)',
      href: 'https://www.brusselstimes.com/1444064/changing-the-course-belgian-government-to-reduce-ministerial-cabinet-expenses-by-30',
    },
  ],
  note: 'Les années diffèrent selon les gouvernements : ces chiffres donnent un ordre de grandeur, pas un classement exact.',
  data: [
    { label: 'Fédéral, gouvernement De Croo (2020)', value: 838, note: 'Nombre de collaborateurs au début de la législature' },
    { label: 'Fédéral, plafond annoncé par le gouvernement De Wever (2025)', value: 586, note: 'Plafond en équivalents temps plein annoncé en février 2025' },
    { label: 'Gouvernement wallon (2021)', value: 416 },
    { label: 'Gouvernements bruxellois (2022)', value: 348, note: 'Coût annuel estimé : 23,1 millions d’euros' },
    { label: 'Gouvernement flamand (2021)', value: 283 },
  ] satisfies Bar[],
};

export const fondsPropres2021 = {
  title: 'Fonds propres des partis en 2021',
  subtitle: 'En millions d’euros. Total : 156,8 millions, un record selon l’analyse des comptes',
  unit: ' M€',
  sources: [
    {
      label: 'The Brussels Times, 27 juillet 2022, d’après De Standaard',
      href: 'https://www.brusselstimes.com/262606/belgian-political-parties-are-richer-now-than-ever-says-study',
    },
  ],
  note: 'Vooruit, PTB-PVDA, Ecolo et Les Engagés sont donnés « autour de 11 millions » chacun par la source, sans chiffre exact.',
  data: [
    { label: 'N-VA', value: 34.9 },
    { label: 'PS', value: 16.6 },
    { label: 'Vlaams Belang', value: 15.4 },
    { label: 'MR', value: 13.6 },
    { label: 'CD&V', value: 13.4 },
    { label: 'Vooruit', value: 11, display: '≈ 11', note: 'Valeur arrondie par la source' },
    { label: 'PTB-PVDA', value: 11, display: '≈ 11', note: 'Valeur arrondie par la source' },
    { label: 'Ecolo', value: 11, display: '≈ 11', note: 'Valeur arrondie par la source' },
    { label: 'Les Engagés', value: 11, display: '≈ 11', note: 'Valeur arrondie par la source' },
    { label: 'Open Vld (aujourd’hui Anders)', value: 9.8 },
    { label: 'Groen', value: 6.9 },
    { label: 'DéFI', value: 0.562, display: '0,6' },
  ] satisfies Bar[],
};

export const adherents = {
  title: 'Le reflux des adhérents dans les partis issus des piliers',
  subtitle: 'Nombre de membres déclarés : point haut cité par la source, puis dernier chiffre disponible',
  unit: '',
  fromLabel: 'Point haut cité',
  toLabel: 'Dernier chiffre disponible',
  sources: [
    {
      label: 'T. Legein et É. van Haute, « Les partis politiques au prisme de l’organisation », dans Les partis politiques en Belgique (ULB), p. 44-45',
      href: 'https://dipot.ulb.ac.be/dspace/bitstream/2013/322290/3/LegeinvanHaute.pdf',
    },
  ],
  note: 'Chiffres arrondis par la source (« près de », « un peu plus de »). La source ne date le point haut que pour le CD&V (1994-1995).',
  data: [
    { label: 'CD&V (ex-CVP)', from: 120000, to: 40000, fromNote: '1994-1995', toNote: '2020, « un peu plus de 40 000 »' },
    { label: 'PS', from: 120000, to: 50000, fromNote: '« près de 120 000 »', toNote: '2020, « moins de 50 000 »' },
    { label: 'Vooruit (ex-sp.a)', from: 80000, to: 45000, fromNote: '« près de 80 000 »', toNote: '2015, « moins de 45 000 »' },
    { label: 'Les Engagés (ex-cdH)', from: 30000, to: 16000, fromNote: '30 000', toNote: '2017, « un peu plus de 16 000 »' },
  ] satisfies Dumbbell[],
};

export const confianceFlandre = {
  title: 'Les partis, institution la moins crue en Flandre',
  subtitle: 'Part des habitants de la Région flamande qui ont (très) grande confiance, automne 2025',
  unit: ' %',
  sources: [
    {
      label: 'Statistiek Vlaanderen, « Vertrouwen in instellingen » (enquête SV 2025)',
      href: 'https://www.vlaanderen.be/statistiek-vlaanderen/relatie-overheid-en-burger/vertrouwen-in-instellingen',
    },
  ],
  note: 'L’enquête porte sur 23 institutions : l’enseignement et la police arrivent en tête, les partis politiques en dernière position.',
  data: [
    { label: 'Enseignement', value: 60 },
    { label: 'Police', value: 57 },
    { label: 'Partis politiques', value: 7, highlight: true },
  ] satisfies Bar[],
};

export const participationFlandre = {
  title: 'Sans obligation de vote, qui vote encore ?',
  subtitle: 'Participation déclarée aux élections communales flamandes du 13 octobre 2024, par groupe',
  unit: ' %',
  sources: [
    {
      label: 'Agentschap Binnenlands Bestuur, rapport d’évaluation de la suppression de l’obligation de vote (avril 2025)',
      href: 'https://publicaties.vlaanderen.be/view-file/74780',
    },
  ],
  note: 'Données d’enquête (BLES 2024) : les répondants déclarent voter plus qu’en réalité (73,6 % contre 63,5 % de participation officielle). Ce sont les écarts entre groupes qui comptent.',
  data: [
    { label: '65 ans et plus', value: 86.4 },
    { label: '18-24 ans', value: 55.7, highlight: true },
    { label: 'Diplômés du supérieur', value: 81.2 },
    { label: 'Diplôme secondaire au plus', value: 67.2, highlight: true },
    { label: 'Origine belge', value: 78.3 },
    { label: 'Origine étrangère', value: 51.2, highlight: true },
  ] satisfies Bar[],
};

export const presidents = {
  title: 'Élire un président de parti : le plébiscite comme norme',
  subtitle: 'Score obtenu lors des dernières élections internes (en %), candidat unique ou élection disputée',
  unit: ' %',
  sources: [
    { label: 'La Libre, 26 avril 2025 (N-VA)', href: 'https://www.lalibre.be/belgique/politique-belge/2025/04/26/valerie-van-peel-elue-presidente-de-la-n-va-avec-9626-des-voix-YCAS7E6GARHLPELPHQABIFHDMY/' },
    { label: 'La DH, 15 juillet 2024 (MR)', href: 'https://www.dhnet.be/actu/elections-belges/2024/07/15/seul-candidat-georges-louis-bouchez-est-reelu-a-la-tete-du-mr-avec-un-score-stalinien-pres-de-96-de-votes-en-sa-faveur-ZHECE4UTW5EFJLHALXG6VRWC6Y/' },
    { label: 'RTBF, 11 mars 2023 (PS)', href: 'https://www.rtbf.be/article/le-ps-a-renouvele-ses-instances-et-reelu-paul-magnette-a-la-presidence-avec-935-11165921' },
    { label: 'The Brussels Times, 13 avril 2025 (Les Engagés)', href: 'https://brusselstimes.com/1533456/yvan-verougstraete-elected-chairman-of-les-engages' },
    { label: 'La Libre, 15 mars 2026 (Ecolo)', href: 'https://www.lalibre.be/belgique/politique-belge/2026/03/15/ecolo-a-elu-sa-nouvelle-presidence-le-duo-leroy-vanden-burre-valide-QCXW3ODI3RHALBW7JGXMNKLBRM/' },
    { label: 'BX1, 21 mars 2026 (Groen)', href: 'https://bx1.be/categories/news/groen-a-un-nouveau-president-de-parti-aimen-horch-a-ete-elu-a-la-majorite-absolue/' },
    { label: 'The Brussels Times, 16 mai 2025 (CD&V)', href: 'https://www.brusselstimes.com/1582983/flemish-christian-democrats-re-elect-sammy-mahdi-as-their-leader' },
    { label: 'BX1, 5 juillet 2024 (duel à la présidence de DéFI)', href: 'https://bx1.be/categories/news/presidence-de-defi-sophie-rohonyi-ou-emmanuel-de-bock-les-militants-se-prononceront-ce-soir/' },
    { label: 'Baudewyns et al., Political Data Yearbook 2025 (Open Vld, Groen 2024, DéFI)', href: 'https://orbi.umons.ac.be/bitstream/20.500.12907/54946/1/PDY%20-%202025,%20Belgium%20%20Political%20Developments%20and%20Data%20in%202024.pdf' },
  ],
  note: 'Barres bleues : candidat ou tandem unique. Barres grises : élection disputée. Pour Ecolo, part des votes « pour » sur environ 615 bulletins.',
  data: [
    { label: 'N-VA, Valerie Van Peel (2025)', value: 96.26, display: '96,3', highlight: true, note: 'Seule candidate' },
    { label: 'MR, Georges-Louis Bouchez (2024)', value: 96, display: '≈ 96', highlight: true, note: 'Seul candidat, « près de 96 % »' },
    { label: 'Ecolo, M.-C. Leroy et G. Vanden Burre (2026)', value: 95, display: '≈ 95', highlight: true, note: 'Tandem unique : 584 voix pour sur environ 615 bulletins' },
    { label: 'PS, Paul Magnette (2023)', value: 93.5, highlight: true, note: 'Seul candidat, participation de 33,8 %' },
    { label: 'Les Engagés, Yvan Verougstraete (2025)', value: 89.3, highlight: true, note: 'Seul candidat après le retrait de son adversaire' },
    { label: 'CD&V, Sammy Mahdi (2025)', value: 88.77, display: '88,8', note: 'Face à un seul challenger, conseiller communal à Herent' },
    { label: 'DéFI, Sophie Rohonyi (2024)', value: 79, display: '≈ 79', note: 'Face à Emmanuel De Bock' },
    { label: 'Groen, Bart Dhondt et Bright Adiyia (2024)', value: 59.1, note: 'Second tour' },
    { label: 'Open Vld, Eva De Bleeker (2024)', value: 54.7, note: 'Deux tours, face à Vincent Verbeecke (43,4 %)' },
    { label: 'Groen, Aimen Horch (2026)', value: 51.1, note: 'Trois candidats, élu au premier tour' },
  ] satisfies Bar[],
};

export const eiu2025 = {
  title: 'Une démocratie solide aux urnes, faible en participation',
  subtitle: 'Notes de la Belgique (sur 10) par catégorie, Democracy Index 2025 de l’EIU',
  unit: '',
  sources: [
    {
      label: 'Economist Intelligence Unit, Democracy Index 2025 (repris par Wikipédia)',
      href: 'https://en.wikipedia.org/wiki/Democracy_Index',
    },
  ],
  note: 'Note globale : 7,77 sur 10, 34e rang mondial, catégorie « démocratie imparfaite » (flawed democracy).',
  data: [
    { label: 'Processus électoral et pluralisme', value: 9.58 },
    { label: 'Libertés civiles', value: 8.53 },
    { label: 'Fonctionnement du gouvernement', value: 8.21 },
    { label: 'Culture politique', value: 6.88 },
    { label: 'Participation politique', value: 5.0, display: '5,00', highlight: true },
  ] satisfies Bar[],
};

export const votePreference = {
  title: 'Le vote de préférence s’est banalisé',
  subtitle: 'Part des électeurs qui votent pour un ou plusieurs candidats plutôt qu’en case de tête (élections législatives)',
  unit: ' %',
  sources: [
    {
      label: 'L. De Winter, « Partitocracy (Anatomy and pathologies) », dans The Winter of Democracy (PUL, 2022), p. 45-51',
      href: 'https://research.dial.uclouvain.be/bitstreams/4dbee556-ec89-4f49-873d-dece82e13ded/download',
    },
  ],
  note: 'Malgré cette hausse, l’effet dévolutif de la case de tête et l’ordre des listes continuent de déterminer l’essentiel des élus au niveau régional et fédéral.',
  data: [
    { label: '1961', value: 22 },
    { label: '2003 (pic)', value: 66 },
    { label: '2019', value: 53.7, highlight: true },
  ] satisfies Bar[],
};

// Coût de la particratie : comparaisons par habitant. Calculs du site :
// montant annuel divisé par la population (Belgique : 11 867 634 habitants au
// 1er janvier 2026, Statbel ; Pays-Bas : 18 130 208 au 1er janvier 2026, CBS ;
// France : 69,1 millions au 1er janvier 2026, Insee ; Allemagne : 83,6 millions
// au 1er janvier 2025, Eurostat).
const POPULATIONS: Source[] = [
  {
    label: 'Populations : Statbel (Belga News Agency), CBS, Insee Première n° 2087, Eurostat',
    href: 'https://www.belganewsagency.eu/belgiums-population-tops-118-million-driven-by-migration',
  },
];

export const parlementsParHabitant = {
  title: 'Ce que coûtent les parlements, par habitant',
  subtitle: 'Budgets 2026 des assemblées, en euros par habitant et par an',
  unit: ' €',
  sources: [
    {
      label: 'La Libre, 12 mars 2026 (dotations des parlements belges)',
      href: 'https://www.lalibre.be/belgique/politique-belge/2026/03/12/le-cout-des-parlements-en-belgique-depasse-le-demi-milliard-deuros-en-2026-64EHQCTMDBEWHEX76BMGVWOH4Q/',
    },
    {
      label: 'Rijksoverheid, budget 2026 des États généraux (chapitre IIA)',
      href: 'https://www.rijksfinancien.nl/index%2Ephp/memorie-van-toelichting/2026/OWB/IIA',
    },
    {
      label: 'Bundestag, hib 610/2025 (budget 2026 du Bundestag)',
      href: 'https://www.bundestag.de/presse/hib/kurzmeldungen-1126500',
    },
    {
      label: 'Sénat français, commission des lois, PLF 2026, mission « Pouvoirs publics »',
      href: 'https://www.senat.fr/rap/a25-145-10/a25-145-10-syn.pdf',
    },
    ...POPULATIONS,
  ],
  note: 'Périmètres différents : le chiffre belge comprend la dotation fédérale des partis (37,6 millions d’euros) ; le chiffre allemand ne compte que le Bundestag, sans les seize parlements des Länder ; le chiffre néerlandais comprend les moyens des groupes politiques.',
  data: [
    { label: 'Belgique, toutes assemblées (584,6 M€)', value: 49.3, display: '49', highlight: true, note: '584,6 millions d’euros pour 11,87 millions d’habitants' },
    { label: 'Belgique, Parlement fédéral seul (271,9 M€)', value: 22.9, display: '23', note: 'Chambre, Sénat et dotation fédérale des partis' },
    { label: 'Pays-Bas, Tweede et Eerste Kamer (288,2 M€)', value: 15.9, display: '16', note: '288,2 millions d’euros pour 18,13 millions d’habitants' },
    { label: 'Allemagne, Bundestag seul (1,28 Md€)', value: 15.3, display: '15', note: 'Sans les parlements des Länder' },
    { label: 'France, Assemblée nationale et Sénat (961,1 M€)', value: 13.9, display: '14', note: '607,65 et 353,47 millions d’euros pour 69,1 millions d’habitants' },
  ] satisfies Bar[],
};

export const partisParHabitant = {
  title: 'Ce que coûte le financement public des partis, par habitant',
  subtitle: 'Argent public versé aux partis, en euros par habitant et par an',
  unit: ' €',
  sources: [
    {
      label: 'The Brussels Times, 18 juillet 2026, d’après Het Nieuwsblad (Belgique, 2025)',
      href: 'https://www.brusselstimes.com/2236194/political-parties-receive-e3-million-more-annual-subsidies-in-2025',
    },
    {
      label: 'Bundestag, hib 184/2025 (Allemagne, plafond 2025)',
      href: 'https://www.bundestag.de/presse/hib/kurzmeldungen-1077396',
    },
    {
      label: 'Rijksoverheid, « Giften en subsidies politieke partijen » (Pays-Bas, 2024)',
      href: 'https://www.rijksoverheid.nl/onderwerpen/democratie/rol-politieke-partijen/giften-en-subsidies-politieke-partijen',
    },
    {
      label: 'Décret n° 2025-893 du 4 septembre 2025, montants relevés par le blog Landot & associés (France, 2025)',
      href: 'https://blog.landot-avocats.net/2025/09/08/financement-des-partis-et-groupements-politiques-voici-les-montants-2025-64-me-et-la-ventilation-correspondante/',
    },
    ...POPULATIONS,
  ],
  note: 'Périmètres différents : l’Allemagne finance à part les fondations proches des partis (environ 697 millions d’euros en 2023) ; en les comptant, elle dépasserait la Belgique. Le chiffre belge ne compte pas les collaborateurs parlementaires mis au service des partis.',
  data: [
    { label: 'Belgique (86,5 M€, 2025)', value: 7.29, display: '7,3', highlight: true },
    { label: 'Allemagne (225,4 M€, plafond 2025)', value: 2.7, display: '2,7' },
    { label: 'Pays-Bas (environ 32 M€, 2024)', value: 1.77, display: '1,8' },
    { label: 'France (64,1 M€, 2025)', value: 0.93, display: '0,9' },
  ] satisfies Bar[],
};
