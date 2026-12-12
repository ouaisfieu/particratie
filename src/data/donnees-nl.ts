// Nederlandstalige versie van de gegevens achter de grafieken.
// Les chiffres eux-mêmes restent définis une seule fois, dans donnees.ts : ce
// fichier ne reprend que les textes (titres, libellés, notes, sources) traduits
// en néerlandais. Modifier un chiffre dans donnees.ts le met donc à jour dans les
// deux langues ; ajouter ou retirer une ligne demande de mettre à jour les deux.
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

/** Vervangt de teksten van elke rij, in dezelfde volgorde als in donnees.ts. */
function bars(base: Bar[], texts: BarText[]): Bar[] {
  if (base.length !== texts.length) {
    throw new Error(`donnees-nl : ${texts.length} libellés pour ${base.length} lignes`);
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
    throw new Error(`donnees-nl : ${texts.length} libellés pour ${base.length} lignes`);
  }
  return base.map((d, i) => ({ ...d, ...texts[i] }));
}

const KAMER_REGERINGEN: Source = {
  label: 'Kamer van volksvertegenwoordigers, infofiche over de Belgische regeringen (2025, Franstalige versie)',
  href: fr.formations.sources[0].href,
};

export const formations = {
  ...fr.formations,
  title: 'Duur van de federale regeringsvormingen',
  subtitle:
    'Aantal dagen tussen de verkiezingen en het aantreden van de volwaardige regering',
  unit: ' d',
  sources: [
    KAMER_REGERINGEN,
    {
      label: 'Euronews, 3 februari 2025 (eedaflegging van de regering-De Wever)',
      href: 'https://www.euronews.com/2025/02/03/flemish-nationalist-bart-de-wever-sworn-in-as-belgian-prime-minister',
    },
    {
      label: 'Verkiezingsdata: Wikipedia, “List of elections in Belgium”',
      href: 'https://en.wikipedia.org/wiki/List_of_elections_in_Belgium',
    },
  ],
  note: 'Eigen berekening op basis van de verkiezings- en benoemingsdata. De bronnen verschillen een of twee dagen naargelang ze tot de benoeming of tot de eedaflegging tellen.',
  data: bars(fr.formations.data, [
    { label: 'Martens VIII (verkiezingen van 1987)', note: 'Verkiezingen op 13 december 1987, regering benoemd op 9 mei 1988' },
    { label: 'Dehaene I (1991)', note: 'Verkiezingen op 24 november 1991, regering benoemd op 7 maart 1992' },
    { label: 'Dehaene II (1995)', note: 'Verkiezingen op 21 mei 1995, regering benoemd op 23 juni 1995' },
    { label: 'Verhofstadt I (1999)', note: 'Verkiezingen op 13 juni 1999, regering benoemd op 12 juli 1999' },
    { label: 'Verhofstadt II (2003)', note: 'Verkiezingen op 18 mei 2003, regering benoemd op 12 juli 2003' },
    { label: 'Leterme I (2007)', note: 'Verkiezingen op 10 juni 2007. Na 194 dagen treedt een interim-regering aan (Verhofstadt III), Leterme I op 20 maart 2008' },
    { label: 'Di Rupo (2010)', note: 'Verkiezingen op 13 juni 2010, eedaflegging op 6 december 2011: vaak geciteerd wereldrecord' },
    { label: 'Michel I (2014)', note: 'Verkiezingen op 25 mei 2014, regering benoemd op 11 oktober 2014' },
    { label: 'De Croo (2019)', note: 'Verkiezingen op 26 mei 2019, regering benoemd op 1 oktober 2020' },
    { label: 'De Wever (2024)', note: 'Verkiezingen op 9 juni 2024, eedaflegging op 3 februari 2025' },
  ]),
};

export const cabinets = {
  ...fr.cabinets,
  title: 'Omvang van de ministeriële kabinetten',
  subtitle: 'Aantal politieke medewerkers van de ministers, per regering (grootteorde)',
  sources: [
    {
      label: 'Business AM, 19 februari 2021 (cijfers van Gerfa en VRT-onderzoek)',
      href: 'https://fr.businessam.be/?p=54472',
    },
    {
      label: 'La Libre, 30 mei 2022 (Brusselse kabinetten)',
      href: fr.cabinets.sources[1].href,
    },
    {
      label: 'The Brussels Times, 14 februari 2025 (plafond van de regering-De Wever)',
      href: fr.cabinets.sources[2].href,
    },
  ],
  note: 'De jaartallen verschillen per regering: deze cijfers geven een grootteorde, geen exacte rangschikking.',
  data: bars(fr.cabinets.data, [
    { label: 'Federaal, regering-De Croo (2020)', note: 'Aantal medewerkers bij het begin van de legislatuur' },
    { label: 'Federaal, door de regering-De Wever aangekondigd plafond (2025)', note: 'Plafond in voltijdse equivalenten, aangekondigd in februari 2025' },
    { label: 'Waalse regering (2021)' },
    { label: 'Brusselse regeringen (2022)', note: 'Geschatte jaarlijkse kostprijs: 23,1 miljoen euro' },
    { label: 'Vlaamse regering (2021)' },
  ]),
};

const AFGEROND = 'Door de bron afgeronde waarde';

export const fondsPropres2021 = {
  ...fr.fondsPropres2021,
  title: 'Eigen vermogen van de partijen in 2021',
  subtitle: 'In miljoen euro. Totaal: 156,8 miljoen, een record volgens de analyse van de rekeningen',
  sources: [
    {
      label: 'The Brussels Times, 27 juli 2022, op basis van De Standaard',
      href: fr.fondsPropres2021.sources[0].href,
    },
  ],
  note: 'Voor Vooruit, PVDA-PTB, Ecolo en Les Engagés geeft de bron telkens “ongeveer 11 miljoen”, zonder exact cijfer.',
  data: bars(fr.fondsPropres2021.data, [
    { label: 'N-VA' },
    { label: 'PS' },
    { label: 'Vlaams Belang' },
    { label: 'MR' },
    { label: 'CD&V' },
    { label: 'Vooruit', note: AFGEROND },
    { label: 'PVDA-PTB', note: AFGEROND },
    { label: 'Ecolo', note: AFGEROND },
    { label: 'Les Engagés', note: AFGEROND },
    { label: 'Open Vld (nu Anders)' },
    { label: 'Groen' },
    { label: 'DéFI' },
  ]),
};

export const adherents = {
  ...fr.adherents,
  title: 'De terugval van het ledenaantal bij de partijen uit de zuilen',
  subtitle: 'Aantal opgegeven leden: hoogtepunt volgens de bron, daarna het laatst beschikbare cijfer',
  fromLabel: 'Vermeld hoogtepunt',
  toLabel: 'Laatst beschikbaar cijfer',
  sources: [
    {
      label: 'T. Legein en É. van Haute, “Les partis politiques au prisme de l’organisation”, in Les partis politiques en Belgique (ULB), p. 44-45',
      href: fr.adherents.sources[0].href,
    },
  ],
  note: 'Door de bron afgeronde cijfers (“bijna”, “iets meer dan”). De bron dateert het hoogtepunt alleen voor CD&V (1994-1995).',
  data: dumbbells(fr.adherents.data, [
    { label: 'CD&V (ex-CVP)', fromNote: '1994-1995', toNote: '2020, “iets meer dan 40.000”' },
    { label: 'PS', fromNote: '“bijna 120.000”', toNote: '2020, “minder dan 50.000”' },
    { label: 'Vooruit (ex-sp.a)', fromNote: '“bijna 80.000”', toNote: '2015, “minder dan 45.000”' },
    { label: 'Les Engagés (ex-cdH)', fromNote: '30.000', toNote: '2017, “iets meer dan 16.000”' },
  ]),
};

export const confianceFlandre = {
  ...fr.confianceFlandre,
  title: 'Partijen: de minst vertrouwde instelling in Vlaanderen',
  subtitle: 'Aandeel inwoners van het Vlaams Gewest met (zeer) veel vertrouwen, najaar 2025',
  unit: '%',
  sources: [
    {
      label: 'Statistiek Vlaanderen, “Vertrouwen in instellingen” (SV-survey 2025)',
      href: fr.confianceFlandre.sources[0].href,
    },
  ],
  note: 'De survey peilt naar 23 instellingen: onderwijs en politie staan bovenaan, de politieke partijen helemaal onderaan.',
  data: bars(fr.confianceFlandre.data, [
    { label: 'Onderwijs' },
    { label: 'Politie' },
    { label: 'Politieke partijen' },
  ]),
};

export const participationFlandre = {
  ...fr.participationFlandre,
  title: 'Wie stemt nog zonder opkomstplicht?',
  subtitle: 'Opgegeven opkomst bij de Vlaamse lokale verkiezingen van 13 oktober 2024, per groep',
  unit: '%',
  sources: [
    {
      label: 'Agentschap Binnenlands Bestuur, evaluatierapport over de afschaffing van de opkomstplicht (april 2025)',
      href: fr.participationFlandre.sources[0].href,
    },
  ],
  note: 'Surveygegevens (BLES 2024): respondenten zeggen vaker te stemmen dan in werkelijkheid (73,6% tegenover een officiële opkomst van 63,5%). Het gaat om de verschillen tussen groepen.',
  data: bars(fr.participationFlandre.data, [
    { label: '65 jaar en ouder' },
    { label: '18-24 jaar' },
    { label: 'Hoger opgeleiden' },
    { label: 'Hoogstens diploma secundair' },
    { label: 'Belgische herkomst' },
    { label: 'Buitenlandse herkomst' },
  ]),
};

export const presidents = {
  ...fr.presidents,
  title: 'Een partijvoorzitter verkiezen: het plebisciet als norm',
  subtitle: 'Score bij de laatste interne verkiezing (in %), enige kandidaat of betwiste verkiezing',
  unit: '%',
  sources: [
    { label: 'La Libre, 26 april 2025 (N-VA)', href: fr.presidents.sources[0].href },
    { label: 'La DH, 15 juli 2024 (MR)', href: fr.presidents.sources[1].href },
    { label: 'RTBF, 11 maart 2023 (PS)', href: fr.presidents.sources[2].href },
    { label: 'The Brussels Times, 13 april 2025 (Les Engagés)', href: fr.presidents.sources[3].href },
    { label: 'La Libre, 15 maart 2026 (Ecolo)', href: fr.presidents.sources[4].href },
    { label: 'BX1, 21 maart 2026 (Groen)', href: fr.presidents.sources[5].href },
    { label: 'The Brussels Times, 16 mei 2025 (CD&V)', href: fr.presidents.sources[6].href },
    { label: 'BX1, 5 juli 2024 (duel om het voorzitterschap van DéFI)', href: fr.presidents.sources[7].href },
    { label: 'Baudewyns e.a., Political Data Yearbook 2025 (Open Vld, Groen 2024, DéFI)', href: fr.presidents.sources[8].href },
  ],
  note: 'Blauwe balken: enige kandidaat of enig duo. Grijze balken: betwiste verkiezing. Voor Ecolo: aandeel ja-stemmen op ongeveer 615 stembiljetten.',
  data: bars(fr.presidents.data, [
    { label: 'N-VA, Valerie Van Peel (2025)', note: 'Enige kandidaat' },
    { label: 'MR, Georges-Louis Bouchez (2024)', note: 'Enige kandidaat, “bijna 96%”' },
    { label: 'Ecolo, M.-C. Leroy en G. Vanden Burre (2026)', note: 'Enig duo: 584 ja-stemmen op ongeveer 615 stembiljetten' },
    { label: 'PS, Paul Magnette (2023)', note: 'Enige kandidaat, opkomst van 33,8%' },
    { label: 'Les Engagés, Yvan Verougstraete (2025)', note: 'Enige kandidaat na de terugtrekking van zijn tegenkandidaat' },
    { label: 'CD&V, Sammy Mahdi (2025)', note: 'Tegen één uitdager, gemeenteraadslid in Herent' },
    { label: 'DéFI, Sophie Rohonyi (2024)', note: 'Tegen Emmanuel De Bock' },
    { label: 'Groen, Bart Dhondt en Bright Adiyia (2024)', note: 'Tweede ronde' },
    { label: 'Open Vld, Eva De Bleeker (2024)', note: 'Twee rondes, tegen Vincent Verbeecke (43,4%)' },
    { label: 'Groen, Aimen Horch (2026)', note: 'Drie kandidaten, verkozen in de eerste ronde' },
  ]),
};

export const eiu2025 = {
  ...fr.eiu2025,
  title: 'Een stevige democratie aan de stembus, zwak in participatie',
  subtitle: 'Scores van België (op 10) per categorie, Democracy Index 2025 van de EIU',
  sources: [
    {
      label: 'Economist Intelligence Unit, Democracy Index 2025 (overgenomen door Wikipedia)',
      href: fr.eiu2025.sources[0].href,
    },
  ],
  note: 'Totaalscore: 7,77 op 10, 34e plaats wereldwijd, categorie “onvolkomen democratie” (flawed democracy).',
  data: bars(fr.eiu2025.data, [
    { label: 'Verkiezingsproces en pluralisme' },
    { label: 'Burgerlijke vrijheden' },
    { label: 'Functioneren van de overheid' },
    { label: 'Politieke cultuur' },
    { label: 'Politieke participatie' },
  ]),
};

export const votePreference = {
  ...fr.votePreference,
  title: 'De voorkeurstem is gemeengoed geworden',
  subtitle: 'Aandeel kiezers dat op een of meer kandidaten stemt in plaats van een lijststem (parlementsverkiezingen)',
  unit: '%',
  sources: [
    {
      label: 'L. De Winter, “Partitocracy (Anatomy and pathologies)”, in The Winter of Democracy (PUL, 2022), p. 45-51',
      href: fr.votePreference.sources[0].href,
    },
  ],
  note: 'Ondanks die stijging bepalen de devolutieve kracht van de lijststem en de volgorde op de lijst nog steeds de meeste verkozenen op regionaal en federaal niveau.',
  data: bars(fr.votePreference.data, [
    { label: '1961' },
    { label: '2003 (piek)' },
    { label: '2019' },
  ]),
};

const BEVOLKING: Source[] = [
  {
    label: 'Bevolking: Statbel (Belga News Agency), CBS, Insee Première nr. 2087, Eurostat',
    href: 'https://www.belganewsagency.eu/belgiums-population-tops-118-million-driven-by-migration',
  },
];

export const parlementsParHabitant = {
  ...fr.parlementsParHabitant,
  title: 'Wat de parlementen kosten, per inwoner',
  subtitle: 'Begrotingen 2026 van de assemblees, in euro per inwoner per jaar',
  sources: [
    { label: 'La Libre, 12 maart 2026 (dotaties van de Belgische parlementen)', href: fr.parlementsParHabitant.sources[0].href },
    { label: 'Rijksoverheid, begroting 2026 van de Staten-Generaal (hoofdstuk IIA)', href: fr.parlementsParHabitant.sources[1].href },
    { label: 'Bundestag, hib 610/2025 (begroting 2026 van de Bundestag)', href: fr.parlementsParHabitant.sources[2].href },
    { label: 'Franse Senaat, commissie voor de wetten, PLF 2026, missie “Pouvoirs publics”', href: fr.parlementsParHabitant.sources[3].href },
    ...BEVOLKING,
  ],
  note: 'Verschillende afbakening: het Belgische cijfer bevat de federale partijdotatie (37,6 miljoen euro); het Duitse cijfer telt alleen de Bundestag, zonder de zestien deelstaatparlementen; het Nederlandse cijfer bevat de middelen van de fracties.',
  data: bars(fr.parlementsParHabitant.data, [
    { label: 'België, alle assemblees (584,6 milj. €)', note: '584,6 miljoen euro voor 11,87 miljoen inwoners' },
    { label: 'België, alleen het federaal parlement (271,9 milj. €)', note: 'Kamer, Senaat en federale partijdotatie' },
    { label: 'Nederland, Tweede en Eerste Kamer (288,2 milj. €)', note: '288,2 miljoen euro voor 18,13 miljoen inwoners' },
    { label: 'Duitsland, alleen de Bundestag (1,28 mld. €)', note: 'Zonder de deelstaatparlementen' },
    { label: 'Frankrijk, Assemblée nationale en Senaat (961,1 milj. €)', note: '607,65 en 353,47 miljoen euro voor 69,1 miljoen inwoners' },
  ]),
};

export const partisParHabitant = {
  ...fr.partisParHabitant,
  title: 'Wat de overheidsfinanciering van de partijen kost, per inwoner',
  subtitle: 'Overheidsgeld voor de partijen, in euro per inwoner per jaar',
  sources: [
    { label: 'The Brussels Times, 18 juli 2026, op basis van Het Nieuwsblad (België, 2025)', href: fr.partisParHabitant.sources[0].href },
    { label: 'Bundestag, hib 184/2025 (Duitsland, plafond 2025)', href: fr.partisParHabitant.sources[1].href },
    { label: 'Rijksoverheid, “Giften en subsidies politieke partijen” (Nederland, 2024)', href: fr.partisParHabitant.sources[2].href },
    { label: 'Decreet nr. 2025-893 van 4 september 2025, bedragen opgelijst door de blog Landot & associés (Frankrijk, 2025)', href: fr.partisParHabitant.sources[3].href },
    ...BEVOLKING,
  ],
  note: 'Verschillende afbakening: Duitsland financiert de partijgebonden stichtingen apart (ongeveer 697 miljoen euro in 2023); rekent men die mee, dan gaat het België voorbij. Het Belgische cijfer telt de parlementaire medewerkers die ten dienste van de partijen staan niet mee.',
  data: bars(fr.partisParHabitant.data, [
    { label: 'België (86,5 milj. €, 2025)' },
    { label: 'Duitsland (225,4 milj. €, plafond 2025)' },
    { label: 'Nederland (ongeveer 32 milj. €, 2024)' },
    { label: 'Frankrijk (64,1 milj. €, 2025)' },
  ]),
};
