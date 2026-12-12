// English version of the data behind the charts.
// Les chiffres eux-mêmes restent définis une seule fois, dans donnees.ts : ce
// fichier ne reprend que les textes (titres, libellés, notes, sources) traduits
// en anglais. Les valeurs affichées (display) sont réécrites ici quand elles
// portent une virgule décimale ou une unité, pour suivre l'usage anglais
// (« 96.3 », « €34.9m »). Modifier un chiffre dans donnees.ts le met donc à jour
// dans les quatre langues, sauf ces valeurs affichées ; ajouter ou retirer une
// ligne demande de mettre à jour les quatre fichiers.
import * as fr from './donnees';
import type { Bar, Dumbbell, Source } from './donnees';

interface BarText {
  label: string;
  note?: string;
  display?: string;
}
interface DumbbellText {
  label: string;
  fromNote?: string;
  toNote?: string;
}

/** Replaces the texts of each row, in the same order as in donnees.ts. */
function bars(base: Bar[], texts: BarText[]): Bar[] {
  if (base.length !== texts.length) {
    throw new Error(`donnees-en : ${texts.length} libellés pour ${base.length} lignes`);
  }
  return base.map((d, i) => {
    const t = texts[i];
    const out: Bar = { ...d, label: t.label };
    if (d.note !== undefined || t.note !== undefined) out.note = t.note;
    if (t.display !== undefined) out.display = t.display;
    return out;
  });
}

function dumbbells(base: Dumbbell[], texts: DumbbellText[]): Dumbbell[] {
  if (base.length !== texts.length) {
    throw new Error(`donnees-en : ${texts.length} libellés pour ${base.length} lignes`);
  }
  return base.map((d, i) => ({ ...d, ...texts[i] }));
}

const CHAMBER_GOVERNMENTS: Source = {
  label: 'Chamber of Representatives, fact sheet on Belgian governments (2025, French version)',
  href: fr.formations.sources[0].href,
};

export const formations = {
  ...fr.formations,
  title: 'How long it takes to form a federal government',
  subtitle: 'Number of days between the election and the swearing-in of a fully empowered government',
  unit: ' days',
  sources: [
    CHAMBER_GOVERNMENTS,
    {
      label: 'Euronews, 3 February 2025 (swearing-in of the De Wever government)',
      href: 'https://www.euronews.com/2025/02/03/flemish-nationalist-bart-de-wever-sworn-in-as-belgian-prime-minister',
    },
    {
      label: 'Election dates: Wikipedia, “List of elections in Belgium”',
      href: 'https://en.wikipedia.org/wiki/List_of_elections_in_Belgium',
    },
  ],
  note: 'Our own calculation from election and appointment dates. Sources differ by a day or two depending on whether they count to the appointment or to the swearing-in.',
  data: bars(fr.formations.data, [
    { label: 'Martens VIII (1987 election)', note: 'Election on 13 December 1987, government appointed on 9 May 1988' },
    { label: 'Dehaene I (1991)', note: 'Election on 24 November 1991, government appointed on 7 March 1992' },
    { label: 'Dehaene II (1995)', note: 'Election on 21 May 1995, government appointed on 23 June 1995' },
    { label: 'Verhofstadt I (1999)', note: 'Election on 13 June 1999, government appointed on 12 July 1999' },
    { label: 'Verhofstadt II (2003)', note: 'Election on 18 May 2003, government appointed on 12 July 2003' },
    { label: 'Leterme I (2007)', note: 'Election on 10 June 2007. An interim government (Verhofstadt III) took office after 194 days, Leterme I on 20 March 2008' },
    { label: 'Di Rupo (2010)', note: 'Election on 13 June 2010, sworn in on 6 December 2011: an often-cited world record' },
    { label: 'Michel I (2014)', note: 'Election on 25 May 2014, government appointed on 11 October 2014' },
    { label: 'De Croo (2019)', note: 'Election on 26 May 2019, government appointed on 1 October 2020' },
    { label: 'De Wever (2024)', note: 'Election on 9 June 2024, sworn in on 3 February 2025' },
  ]),
};

export const cabinets = {
  ...fr.cabinets,
  title: 'The size of ministerial private offices',
  subtitle: 'Number of political staff working for ministers, by government (orders of magnitude)',
  sources: [
    {
      label: 'Business AM, 19 February 2021 (figures from Gerfa and a VRT investigation)',
      href: 'https://fr.businessam.be/?p=54472',
    },
    {
      label: 'La Libre, 30 May 2022 (Brussels private offices)',
      href: fr.cabinets.sources[1].href,
    },
    {
      label: 'The Brussels Times, 14 February 2025 (cap set by the De Wever government)',
      href: fr.cabinets.sources[2].href,
    },
  ],
  note: 'The years differ from one government to another: these figures give an order of magnitude, not an exact ranking.',
  data: bars(fr.cabinets.data, [
    { label: 'Federal, De Croo government (2020)', note: 'Number of staff at the start of the parliamentary term' },
    { label: 'Federal, cap announced by the De Wever government (2025)', note: 'Cap in full-time equivalents, announced in February 2025' },
    { label: 'Walloon government (2021)' },
    { label: 'Brussels governments (2022)', note: 'Estimated annual cost: €23.1 million' },
    { label: 'Flemish government (2021)' },
  ]),
};

const ROUNDED = 'Value rounded by the source';

export const fondsPropres2021 = {
  ...fr.fondsPropres2021,
  title: 'Party equity in 2021',
  subtitle: 'In millions of euros. Total: €156.8 million, a record according to the analysis of the accounts',
  unit: '',
  sources: [
    {
      label: 'The Brussels Times, 27 July 2022, based on De Standaard',
      href: fr.fondsPropres2021.sources[0].href,
    },
  ],
  note: 'For Vooruit, PVDA-PTB, Ecolo and Les Engagés, the source gives “around 11 million” each, without an exact figure.',
  data: bars(fr.fondsPropres2021.data, [
    { label: 'N-VA', display: '€34.9m' },
    { label: 'PS', display: '€16.6m' },
    { label: 'Vlaams Belang', display: '€15.4m' },
    { label: 'MR', display: '€13.6m' },
    { label: 'CD&V', display: '€13.4m' },
    { label: 'Vooruit', note: ROUNDED, display: '≈ €11m' },
    { label: 'PVDA-PTB', note: ROUNDED, display: '≈ €11m' },
    { label: 'Ecolo', note: ROUNDED, display: '≈ €11m' },
    { label: 'Les Engagés', note: ROUNDED, display: '≈ €11m' },
    { label: 'Open Vld (now Anders)', display: '€9.8m' },
    { label: 'Groen', display: '€6.9m' },
    { label: 'DéFI', display: '€0.6m' },
  ]),
};

export const adherents = {
  ...fr.adherents,
  title: 'Membership in decline in the parties born of the pillars',
  subtitle: 'Declared number of members: peak cited by the source, then the latest available figure',
  fromLabel: 'Peak cited',
  toLabel: 'Latest available figure',
  sources: [
    {
      label: 'T. Legein and É. van Haute, “Les partis politiques au prisme de l’organisation”, in Les partis politiques en Belgique (ULB), pp. 44-45',
      href: fr.adherents.sources[0].href,
    },
  ],
  note: 'Figures rounded by the source (“nearly”, “just over”). The source dates the peak only for CD&V (1994-1995).',
  data: dumbbells(fr.adherents.data, [
    { label: 'CD&V (formerly CVP)', fromNote: '1994-1995', toNote: '2020, “just over 40,000”' },
    { label: 'PS', fromNote: '“nearly 120,000”', toNote: '2020, “fewer than 50,000”' },
    { label: 'Vooruit (formerly sp.a)', fromNote: '“nearly 80,000”', toNote: '2015, “fewer than 45,000”' },
    { label: 'Les Engagés (formerly cdH)', fromNote: '30,000', toNote: '2017, “just over 16,000”' },
  ]),
};

export const confianceFlandre = {
  ...fr.confianceFlandre,
  title: 'Parties: the least trusted institution in Flanders',
  subtitle: 'Share of residents of the Flemish Region with (very) high trust, autumn 2025',
  unit: '%',
  sources: [
    {
      label: 'Statistiek Vlaanderen, “Vertrouwen in instellingen” (SV survey 2025)',
      href: fr.confianceFlandre.sources[0].href,
    },
  ],
  note: 'The survey covers 23 institutions: education and the police come top, political parties come last.',
  data: bars(fr.confianceFlandre.data, [
    { label: 'Education' },
    { label: 'Police' },
    { label: 'Political parties' },
  ]),
};

export const participationFlandre = {
  ...fr.participationFlandre,
  title: 'Without compulsory voting, who still votes?',
  subtitle: 'Self-reported turnout in the Flemish municipal elections of 13 October 2024, by group',
  unit: '%',
  sources: [
    {
      label: 'Agentschap Binnenlands Bestuur, evaluation report on the abolition of compulsory voting (April 2025)',
      href: fr.participationFlandre.sources[0].href,
    },
  ],
  note: 'Survey data (BLES 2024): respondents report voting more than they actually do (73.6% against an official turnout of 63.5%). What matters are the gaps between groups.',
  data: bars(fr.participationFlandre.data, [
    { label: 'Aged 65 and over', display: '86.4' },
    { label: 'Aged 18-24', display: '55.7' },
    { label: 'Higher-education graduates', display: '81.2' },
    { label: 'Secondary education at most', display: '67.2' },
    { label: 'Belgian origin', display: '78.3' },
    { label: 'Foreign origin', display: '51.2' },
  ]),
};

export const presidents = {
  ...fr.presidents,
  title: 'Electing a party president: the plebiscite as the norm',
  subtitle: 'Score in the most recent internal election (%), single candidate or contested election',
  unit: '%',
  sources: [
    { label: 'La Libre, 26 April 2025 (N-VA)', href: fr.presidents.sources[0].href },
    { label: 'La DH, 15 July 2024 (MR)', href: fr.presidents.sources[1].href },
    { label: 'RTBF, 11 March 2023 (PS)', href: fr.presidents.sources[2].href },
    { label: 'The Brussels Times, 13 April 2025 (Les Engagés)', href: fr.presidents.sources[3].href },
    { label: 'La Libre, 15 March 2026 (Ecolo)', href: fr.presidents.sources[4].href },
    { label: 'BX1, 21 March 2026 (Groen)', href: fr.presidents.sources[5].href },
    { label: 'The Brussels Times, 16 May 2025 (CD&V)', href: fr.presidents.sources[6].href },
    { label: 'BX1, 5 July 2024 (contest for the DéFI presidency)', href: fr.presidents.sources[7].href },
    { label: 'Baudewyns et al., Political Data Yearbook 2025 (Open Vld, Groen 2024, DéFI)', href: fr.presidents.sources[8].href },
  ],
  note: 'Blue bars: single candidate or single ticket. Grey bars: contested election. For Ecolo, share of “yes” votes out of about 615 ballots.',
  data: bars(fr.presidents.data, [
    { label: 'N-VA, Valerie Van Peel (2025)', note: 'Sole candidate', display: '96.3' },
    { label: 'MR, Georges-Louis Bouchez (2024)', note: 'Sole candidate, “nearly 96%”' },
    { label: 'Ecolo, M.-C. Leroy and G. Vanden Burre (2026)', note: 'Single ticket: 584 votes in favour out of about 615 ballots' },
    { label: 'PS, Paul Magnette (2023)', note: 'Sole candidate, turnout of 33.8%', display: '93.5' },
    { label: 'Les Engagés, Yvan Verougstraete (2025)', note: 'Sole candidate after his opponent withdrew', display: '89.3' },
    { label: 'CD&V, Sammy Mahdi (2025)', note: 'Against a single challenger, a municipal councillor in Herent', display: '88.8' },
    { label: 'DéFI, Sophie Rohonyi (2024)', note: 'Against Emmanuel De Bock' },
    { label: 'Groen, Bart Dhondt and Bright Adiyia (2024)', note: 'Second round', display: '59.1' },
    { label: 'Open Vld, Eva De Bleeker (2024)', note: 'Two rounds, against Vincent Verbeecke (43.4%)', display: '54.7' },
    { label: 'Groen, Aimen Horch (2026)', note: 'Three candidates, elected in the first round', display: '51.1' },
  ]),
};

export const eiu2025 = {
  ...fr.eiu2025,
  title: 'A solid democracy at the ballot box, weak on participation',
  subtitle: 'Belgium’s scores (out of 10) by category, EIU Democracy Index 2025',
  sources: [
    {
      label: 'Economist Intelligence Unit, Democracy Index 2025 (as reported by Wikipedia)',
      href: fr.eiu2025.sources[0].href,
    },
  ],
  note: 'Overall score: 7.77 out of 10, 34th in the world, “flawed democracy” category.',
  data: bars(fr.eiu2025.data, [
    { label: 'Electoral process and pluralism', display: '9.58' },
    { label: 'Civil liberties', display: '8.53' },
    { label: 'Functioning of government', display: '8.21' },
    { label: 'Political culture', display: '6.88' },
    { label: 'Political participation', display: '5.00' },
  ]),
};

export const votePreference = {
  ...fr.votePreference,
  title: 'Preference voting has become the norm',
  subtitle: 'Share of voters who vote for one or more candidates rather than for the list as a whole (parliamentary elections)',
  unit: '%',
  sources: [
    {
      label: 'L. De Winter, “Partitocracy (Anatomy and pathologies)”, in The Winter of Democracy (PUL, 2022), pp. 45-51',
      href: fr.votePreference.sources[0].href,
    },
  ],
  note: 'Despite this rise, the transfer effect of list votes and the order of candidates on the list still decide most of those elected at regional and federal level.',
  data: bars(fr.votePreference.data, [
    { label: '1961' },
    { label: '2003 (peak)' },
    { label: '2019', display: '53.7' },
  ]),
};

const POPULATION: Source[] = [
  {
    label: 'Population: Statbel (Belga News Agency), CBS, Insee Première no. 2087, Eurostat',
    href: 'https://www.belganewsagency.eu/belgiums-population-tops-118-million-driven-by-migration',
  },
];

export const parlementsParHabitant = {
  ...fr.parlementsParHabitant,
  title: 'What parliaments cost, per inhabitant',
  subtitle: '2026 budgets of the assemblies, in euros per inhabitant per year',
  unit: '',
  sources: [
    { label: 'La Libre, 12 March 2026 (funding of the Belgian parliaments)', href: fr.parlementsParHabitant.sources[0].href },
    { label: 'Rijksoverheid, 2026 budget of the States General (chapter IIA)', href: fr.parlementsParHabitant.sources[1].href },
    { label: 'Bundestag, hib 610/2025 (2026 budget of the Bundestag)', href: fr.parlementsParHabitant.sources[2].href },
    { label: 'French Senate, Law Committee, 2026 finance bill, “Pouvoirs publics” mission', href: fr.parlementsParHabitant.sources[3].href },
    ...POPULATION,
  ],
  note: 'Different scopes: the Belgian figure includes the federal funding of parties (€37.6 million); the German figure covers only the Bundestag, without the sixteen state parliaments; the Dutch figure includes the resources of the parliamentary groups.',
  data: bars(fr.parlementsParHabitant.data, [
    { label: 'Belgium, all assemblies (€584.6m)', note: '€584.6 million for 11.87 million inhabitants', display: '€49' },
    { label: 'Belgium, federal Parliament only (€271.9m)', note: 'Chamber, Senate and federal funding of parties', display: '€23' },
    { label: 'Netherlands, House of Representatives and Senate (€288.2m)', note: '€288.2 million for 18.13 million inhabitants', display: '€16' },
    { label: 'Germany, Bundestag only (€1.28bn)', note: 'Excluding the state parliaments', display: '€15' },
    { label: 'France, National Assembly and Senate (€961.1m)', note: '€607.65 million and €353.47 million for 69.1 million inhabitants', display: '€14' },
  ]),
};

export const partisParHabitant = {
  ...fr.partisParHabitant,
  title: 'What public funding of parties costs, per inhabitant',
  subtitle: 'Public money paid to parties, in euros per inhabitant per year',
  unit: '',
  sources: [
    { label: 'The Brussels Times, 18 July 2026, based on Het Nieuwsblad (Belgium, 2025)', href: fr.partisParHabitant.sources[0].href },
    { label: 'Bundestag, hib 184/2025 (Germany, 2025 ceiling)', href: fr.partisParHabitant.sources[1].href },
    { label: 'Rijksoverheid, “Giften en subsidies politieke partijen” (Netherlands, 2024)', href: fr.partisParHabitant.sources[2].href },
    { label: 'Decree no. 2025-893 of 4 September 2025, amounts compiled by the Landot & associés blog (France, 2025)', href: fr.partisParHabitant.sources[3].href },
    ...POPULATION,
  ],
  note: 'Different scopes: Germany funds the foundations close to the parties separately (about €697 million in 2023); counting them, it would overtake Belgium. The Belgian figure does not count the parliamentary staff placed at the parties’ service.',
  data: bars(fr.partisParHabitant.data, [
    { label: 'Belgium (€86.5m, 2025)', display: '€7.3' },
    { label: 'Germany (€225.4m, 2025 ceiling)', display: '€2.7' },
    { label: 'Netherlands (about €32m, 2024)', display: '€1.8' },
    { label: 'France (€64.1m, 2025)', display: '€0.9' },
  ]),
};
