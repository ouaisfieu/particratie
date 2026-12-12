// Deutschsprachige Fassung der Daten hinter den Diagrammen.
// Les chiffres eux-mêmes restent définis une seule fois, dans donnees.ts : ce
// fichier ne reprend que les textes (titres, libellés, notes, sources) traduits
// en allemand. Modifier un chiffre dans donnees.ts le met donc à jour dans les
// trois langues ; ajouter ou retirer une ligne demande de mettre à jour les trois fichiers.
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

/** Ersetzt die Texte jeder Zeile, in derselben Reihenfolge wie in donnees.ts. */
function bars(base: Bar[], texts: BarText[]): Bar[] {
  if (base.length !== texts.length) {
    throw new Error(`donnees-de : ${texts.length} libellés pour ${base.length} lignes`);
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
    throw new Error(`donnees-de : ${texts.length} libellés pour ${base.length} lignes`);
  }
  return base.map((d, i) => ({ ...d, ...texts[i] }));
}

const KAMER_REGIERUNGEN: Source = {
  label: 'Kammer der Volksvertreter, Infoblatt über die belgischen Regierungen (2025, französische Fassung)',
  href: fr.formations.sources[0].href,
};

export const formations = {
  ...fr.formations,
  title: 'Dauer der föderalen Regierungsbildungen',
  subtitle: 'Anzahl der Tage zwischen der Wahl und dem Amtsantritt der vollwertigen Regierung',
  unit: ' Tage',
  sources: [
    KAMER_REGIERUNGEN,
    {
      label: 'Euronews, 3. Februar 2025 (Vereidigung der Regierung De Wever)',
      href: 'https://www.euronews.com/2025/02/03/flemish-nationalist-bart-de-wever-sworn-in-as-belgian-prime-minister',
    },
    {
      label: 'Wahltermine: Wikipedia, „List of elections in Belgium“',
      href: 'https://en.wikipedia.org/wiki/List_of_elections_in_Belgium',
    },
  ],
  note: 'Eigene Berechnung anhand der Wahl- und Ernennungsdaten. Die Quellen weichen um ein oder zwei Tage voneinander ab, je nachdem, ob sie bis zur Ernennung oder bis zur Vereidigung zählen.',
  data: bars(fr.formations.data, [
    { label: 'Martens VIII (Wahl von 1987)', note: 'Wahl am 13. Dezember 1987, Regierung ernannt am 9. Mai 1988' },
    { label: 'Dehaene I (1991)', note: 'Wahl am 24. November 1991, Regierung ernannt am 7. März 1992' },
    { label: 'Dehaene II (1995)', note: 'Wahl am 21. Mai 1995, Regierung ernannt am 23. Juni 1995' },
    { label: 'Verhofstadt I (1999)', note: 'Wahl am 13. Juni 1999, Regierung ernannt am 12. Juli 1999' },
    { label: 'Verhofstadt II (2003)', note: 'Wahl am 18. Mai 2003, Regierung ernannt am 12. Juli 2003' },
    { label: 'Leterme I (2007)', note: 'Wahl am 10. Juni 2007. Nach 194 Tagen tritt eine Übergangsregierung an (Verhofstadt III), Leterme I am 20. März 2008' },
    { label: 'Di Rupo (2010)', note: 'Wahl am 13. Juni 2010, Vereidigung am 6. Dezember 2011: oft zitierter Weltrekord' },
    { label: 'Michel I (2014)', note: 'Wahl am 25. Mai 2014, Regierung ernannt am 11. Oktober 2014' },
    { label: 'De Croo (2019)', note: 'Wahl am 26. Mai 2019, Regierung ernannt am 1. Oktober 2020' },
    { label: 'De Wever (2024)', note: 'Wahl am 9. Juni 2024, Vereidigung am 3. Februar 2025' },
  ]),
};

export const cabinets = {
  ...fr.cabinets,
  title: 'Größe der Ministerkabinette',
  subtitle: 'Zahl der politischen Mitarbeiter der Minister, je Regierung (Größenordnung)',
  sources: [
    {
      label: 'Business AM, 19. Februar 2021 (Zahlen des Gerfa und Recherche der VRT)',
      href: 'https://fr.businessam.be/?p=54472',
    },
    {
      label: 'La Libre, 30. Mai 2022 (Brüsseler Kabinette)',
      href: fr.cabinets.sources[1].href,
    },
    {
      label: 'The Brussels Times, 14. Februar 2025 (Obergrenze der Regierung De Wever)',
      href: fr.cabinets.sources[2].href,
    },
  ],
  note: 'Die Jahre unterscheiden sich je nach Regierung: Diese Zahlen geben eine Größenordnung an, keine genaue Rangfolge.',
  data: bars(fr.cabinets.data, [
    { label: 'Föderal, Regierung De Croo (2020)', note: 'Zahl der Mitarbeiter zu Beginn der Legislaturperiode' },
    { label: 'Föderal, von der Regierung De Wever angekündigte Obergrenze (2025)', note: 'Obergrenze in Vollzeitäquivalenten, angekündigt im Februar 2025' },
    { label: 'Wallonische Regierung (2021)' },
    { label: 'Brüsseler Regierungen (2022)', note: 'Geschätzte jährliche Kosten: 23,1 Millionen Euro' },
    { label: 'Flämische Regierung (2021)' },
  ]),
};

const GERUNDET = 'Von der Quelle gerundeter Wert';

export const fondsPropres2021 = {
  ...fr.fondsPropres2021,
  title: 'Eigenkapital der Parteien im Jahr 2021',
  subtitle: 'In Millionen Euro. Insgesamt 156,8 Millionen, ein Rekord laut der Analyse der Rechnungsabschlüsse',
  sources: [
    {
      label: 'The Brussels Times, 27. Juli 2022, nach De Standaard',
      href: fr.fondsPropres2021.sources[0].href,
    },
  ],
  note: 'Für Vooruit, PVDA-PTB, Ecolo und Les Engagés nennt die Quelle jeweils „etwa 11 Millionen“, ohne genaue Zahl.',
  data: bars(fr.fondsPropres2021.data, [
    { label: 'N-VA' },
    { label: 'PS' },
    { label: 'Vlaams Belang' },
    { label: 'MR' },
    { label: 'CD&V' },
    { label: 'Vooruit', note: GERUNDET },
    { label: 'PVDA-PTB', note: GERUNDET },
    { label: 'Ecolo', note: GERUNDET },
    { label: 'Les Engagés', note: GERUNDET },
    { label: 'Open Vld (heute Anders)' },
    { label: 'Groen' },
    { label: 'DéFI' },
  ]),
};

export const adherents = {
  ...fr.adherents,
  title: 'Der Mitgliederschwund der Parteien aus den Säulen',
  subtitle: 'Angegebene Mitgliederzahl: Höchststand laut Quelle, danach die letzte verfügbare Zahl',
  fromLabel: 'Genannter Höchststand',
  toLabel: 'Letzte verfügbare Zahl',
  sources: [
    {
      label: 'T. Legein und É. van Haute, „Les partis politiques au prisme de l’organisation“, in Les partis politiques en Belgique (ULB), S. 44-45',
      href: fr.adherents.sources[0].href,
    },
  ],
  note: 'Von der Quelle gerundete Zahlen („fast“, „etwas mehr als“). Die Quelle datiert den Höchststand nur für die CD&V (1994-1995).',
  data: dumbbells(fr.adherents.data, [
    { label: 'CD&V (ehem. CVP)', fromNote: '1994-1995', toNote: '2020, „etwas mehr als 40.000“' },
    { label: 'PS', fromNote: '„fast 120.000“', toNote: '2020, „weniger als 50.000“' },
    { label: 'Vooruit (ehem. sp.a)', fromNote: '„fast 80.000“', toNote: '2015, „weniger als 45.000“' },
    { label: 'Les Engagés (ehem. cdH)', fromNote: '30.000', toNote: '2017, „etwas mehr als 16.000“' },
  ]),
};

export const confianceFlandre = {
  ...fr.confianceFlandre,
  title: 'Parteien: die Institution mit dem geringsten Vertrauen in Flandern',
  subtitle: 'Anteil der Einwohner der Flämischen Region mit (sehr) großem Vertrauen, Herbst 2025',
  unit: ' %',
  sources: [
    {
      label: 'Statistiek Vlaanderen, „Vertrouwen in instellingen“ (SV-Umfrage 2025)',
      href: fr.confianceFlandre.sources[0].href,
    },
  ],
  note: 'Die Umfrage erfasst 23 Institutionen: Unterrichtswesen und Polizei stehen ganz oben, die politischen Parteien ganz unten.',
  data: bars(fr.confianceFlandre.data, [
    { label: 'Unterrichtswesen' },
    { label: 'Polizei' },
    { label: 'Politische Parteien' },
  ]),
};

export const participationFlandre = {
  ...fr.participationFlandre,
  title: 'Wer wählt noch ohne Wahlpflicht?',
  subtitle: 'Angegebene Wahlbeteiligung bei den flämischen Kommunalwahlen vom 13. Oktober 2024, nach Gruppen',
  unit: ' %',
  sources: [
    {
      label: 'Agentschap Binnenlands Bestuur, Evaluierungsbericht über die Abschaffung der Wahlpflicht (April 2025)',
      href: fr.participationFlandre.sources[0].href,
    },
  ],
  note: 'Umfragedaten (BLES 2024): Befragte geben häufiger an zu wählen, als sie es tatsächlich tun (73,6 % gegenüber einer amtlichen Beteiligung von 63,5 %). Aussagekräftig sind die Unterschiede zwischen den Gruppen.',
  data: bars(fr.participationFlandre.data, [
    { label: '65 Jahre und älter' },
    { label: '18-24 Jahre' },
    { label: 'Hochschulabschluss' },
    { label: 'Höchstens Sekundarabschluss' },
    { label: 'Belgischer Herkunft' },
    { label: 'Ausländischer Herkunft' },
  ]),
};

export const presidents = {
  ...fr.presidents,
  title: 'Einen Parteivorsitzenden wählen: das Plebiszit als Regel',
  subtitle: 'Ergebnis der letzten internen Wahl (in %), einziger Kandidat oder umkämpfte Wahl',
  unit: ' %',
  sources: [
    { label: 'La Libre, 26. April 2025 (N-VA)', href: fr.presidents.sources[0].href },
    { label: 'La DH, 15. Juli 2024 (MR)', href: fr.presidents.sources[1].href },
    { label: 'RTBF, 11. März 2023 (PS)', href: fr.presidents.sources[2].href },
    { label: 'The Brussels Times, 13. April 2025 (Les Engagés)', href: fr.presidents.sources[3].href },
    { label: 'La Libre, 15. März 2026 (Ecolo)', href: fr.presidents.sources[4].href },
    { label: 'BX1, 21. März 2026 (Groen)', href: fr.presidents.sources[5].href },
    { label: 'The Brussels Times, 16. Mai 2025 (CD&V)', href: fr.presidents.sources[6].href },
    { label: 'BX1, 5. Juli 2024 (Duell um den Vorsitz von DéFI)', href: fr.presidents.sources[7].href },
    { label: 'Baudewyns u. a., Political Data Yearbook 2025 (Open Vld, Groen 2024, DéFI)', href: fr.presidents.sources[8].href },
  ],
  note: 'Blaue Balken: einziger Kandidat oder einziges Duo. Graue Balken: umkämpfte Wahl. Bei Ecolo: Anteil der Ja-Stimmen bei etwa 615 Stimmzetteln.',
  data: bars(fr.presidents.data, [
    { label: 'N-VA, Valerie Van Peel (2025)', note: 'Einzige Kandidatin' },
    { label: 'MR, Georges-Louis Bouchez (2024)', note: 'Einziger Kandidat, „fast 96 %“' },
    { label: 'Ecolo, M.-C. Leroy und G. Vanden Burre (2026)', note: 'Einziges Duo: 584 Ja-Stimmen bei etwa 615 Stimmzetteln' },
    { label: 'PS, Paul Magnette (2023)', note: 'Einziger Kandidat, Beteiligung von 33,8 %' },
    { label: 'Les Engagés, Yvan Verougstraete (2025)', note: 'Einziger Kandidat nach dem Rückzug seines Gegenkandidaten' },
    { label: 'CD&V, Sammy Mahdi (2025)', note: 'Gegen einen Herausforderer, Gemeinderat in Herent' },
    { label: 'DéFI, Sophie Rohonyi (2024)', note: 'Gegen Emmanuel De Bock' },
    { label: 'Groen, Bart Dhondt und Bright Adiyia (2024)', note: 'Zweiter Wahlgang' },
    { label: 'Open Vld, Eva De Bleeker (2024)', note: 'Zwei Wahlgänge, gegen Vincent Verbeecke (43,4 %)' },
    { label: 'Groen, Aimen Horch (2026)', note: 'Drei Kandidaten, im ersten Wahlgang gewählt' },
  ]),
};

export const eiu2025 = {
  ...fr.eiu2025,
  title: 'Eine solide Demokratie an der Wahlurne, schwach bei der Beteiligung',
  subtitle: 'Werte Belgiens (von 10) nach Kategorie, Democracy Index 2025 der EIU',
  sources: [
    {
      label: 'Economist Intelligence Unit, Democracy Index 2025 (übernommen von Wikipedia)',
      href: fr.eiu2025.sources[0].href,
    },
  ],
  note: 'Gesamtwert: 7,77 von 10, Platz 34 weltweit, Kategorie „unvollständige Demokratie“ (flawed democracy).',
  data: bars(fr.eiu2025.data, [
    { label: 'Wahlprozess und Pluralismus' },
    { label: 'Bürgerliche Freiheiten' },
    { label: 'Funktionsweise der Regierung' },
    { label: 'Politische Kultur' },
    { label: 'Politische Beteiligung' },
  ]),
};

export const votePreference = {
  ...fr.votePreference,
  title: 'Die Vorzugsstimme ist zur Regel geworden',
  subtitle: 'Anteil der Wähler, die für einen oder mehrere Kandidaten statt für die Liste stimmen (Parlamentswahlen)',
  unit: ' %',
  sources: [
    {
      label: 'L. De Winter, „Partitocracy (Anatomy and pathologies)“, in The Winter of Democracy (PUL, 2022), S. 45-51',
      href: fr.votePreference.sources[0].href,
    },
  ],
  note: 'Trotz dieses Anstiegs bestimmen die devolutive Wirkung der Listenstimme und die Reihenfolge auf der Liste nach wie vor die meisten Gewählten auf regionaler und föderaler Ebene.',
  data: bars(fr.votePreference.data, [
    { label: '1961' },
    { label: '2003 (Höchststand)' },
    { label: '2019' },
  ]),
};

const BEVOELKERUNG: Source[] = [
  {
    label: 'Bevölkerung: Statbel (Belga News Agency), CBS, Insee Première Nr. 2087, Eurostat',
    href: 'https://www.belganewsagency.eu/belgiums-population-tops-118-million-driven-by-migration',
  },
];

export const parlementsParHabitant = {
  ...fr.parlementsParHabitant,
  title: 'Was die Parlamente kosten, pro Einwohner',
  subtitle: 'Haushalte 2026 der Versammlungen, in Euro pro Einwohner und Jahr',
  sources: [
    { label: 'La Libre, 12. März 2026 (Dotationen der belgischen Parlamente)', href: fr.parlementsParHabitant.sources[0].href },
    { label: 'Rijksoverheid, Haushalt 2026 der Generalstaaten (Kapitel IIA)', href: fr.parlementsParHabitant.sources[1].href },
    { label: 'Bundestag, hib 610/2025 (Haushalt 2026 des Bundestages)', href: fr.parlementsParHabitant.sources[2].href },
    { label: 'Französischer Senat, Rechtsausschuss, PLF 2026, Mission „Pouvoirs publics“', href: fr.parlementsParHabitant.sources[3].href },
    ...BEVOELKERUNG,
  ],
  note: 'Unterschiedliche Abgrenzung: Die belgische Zahl enthält die föderale Parteiendotation (37,6 Millionen Euro); die deutsche Zahl umfasst nur den Bundestag, ohne die sechzehn Landesparlamente; die niederländische Zahl enthält die Mittel der Fraktionen.',
  data: bars(fr.parlementsParHabitant.data, [
    { label: 'Belgien, alle Versammlungen (584,6 Mio. €)', note: '584,6 Millionen Euro für 11,87 Millionen Einwohner' },
    { label: 'Belgien, nur das föderale Parlament (271,9 Mio. €)', note: 'Kammer, Senat und föderale Parteiendotation' },
    { label: 'Niederlande, Zweite und Erste Kammer (288,2 Mio. €)', note: '288,2 Millionen Euro für 18,13 Millionen Einwohner' },
    { label: 'Deutschland, nur der Bundestag (1,28 Mrd. €)', note: 'Ohne die Landesparlamente' },
    { label: 'Frankreich, Nationalversammlung und Senat (961,1 Mio. €)', note: '607,65 und 353,47 Millionen Euro für 69,1 Millionen Einwohner' },
  ]),
};

export const partisParHabitant = {
  ...fr.partisParHabitant,
  title: 'Was die öffentliche Parteienfinanzierung kostet, pro Einwohner',
  subtitle: 'Öffentliche Mittel für die Parteien, in Euro pro Einwohner und Jahr',
  sources: [
    { label: 'The Brussels Times, 18. Juli 2026, nach Het Nieuwsblad (Belgien, 2025)', href: fr.partisParHabitant.sources[0].href },
    { label: 'Bundestag, hib 184/2025 (Deutschland, Obergrenze 2025)', href: fr.partisParHabitant.sources[1].href },
    { label: 'Rijksoverheid, „Giften en subsidies politieke partijen“ (Niederlande, 2024)', href: fr.partisParHabitant.sources[2].href },
    { label: 'Dekret Nr. 2025-893 vom 4. September 2025, Beträge aufgelistet vom Blog Landot & associés (Frankreich, 2025)', href: fr.partisParHabitant.sources[3].href },
    ...BEVOELKERUNG,
  ],
  note: 'Unterschiedliche Abgrenzung: Deutschland finanziert die parteinahen Stiftungen gesondert (etwa 697 Millionen Euro im Jahr 2023); rechnet man sie hinzu, liegt es vor Belgien. Die belgische Zahl berücksichtigt nicht die parlamentarischen Mitarbeiter, die im Dienst der Parteien stehen.',
  data: bars(fr.partisParHabitant.data, [
    { label: 'Belgien (86,5 Mio. €, 2025)' },
    { label: 'Deutschland (225,4 Mio. €, Obergrenze 2025)' },
    { label: 'Niederlande (etwa 32 Mio. €, 2024)' },
    { label: 'Frankreich (64,1 Mio. €, 2025)' },
  ]),
};
