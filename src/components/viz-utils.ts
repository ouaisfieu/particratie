// Petits utilitaires partagés par les graphiques.
const NICE = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10];

/** Arrondit vers le haut à une valeur « ronde » (1, 1,2, 1,5, 2, 2,5, 3, 4, 5…). */
export function niceCeil(v: number): number {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const n = NICE.find((x) => f <= x + 1e-9) ?? 10;
  return n * exp;
}

/** Graduations régulières de 0 à max (environ quatre intervalles). */
export function ticks(max: number): number[] {
  const raw = max / 4;
  const exp = Math.pow(10, Math.floor(Math.log10(raw)));
  const f = raw / exp;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * exp;
  const out: number[] = [];
  for (let t = 0; t <= max + 1e-9; t += step) out.push(Math.round(t * 1e6) / 1e6);
  return out;
}

/** Formate un nombre à la belge (« 1 234,5 » en français, « 1.234,5 » en néerlandais et en allemand, « 1,234.5 » en anglais). */
export function fmt(v: number, digits?: number, lang: 'fr' | 'nl' | 'de' | 'en' = 'fr'): string {
  const locale = lang === 'nl' ? 'nl-BE' : lang === 'de' ? 'de-BE' : lang === 'en' ? 'en-GB' : 'fr-BE';
  const opts: Intl.NumberFormatOptions =
    digits !== undefined
      ? { minimumFractionDigits: digits, maximumFractionDigits: digits }
      : { maximumFractionDigits: 2 };
  return new Intl.NumberFormat(locale, opts).format(v);
}

let counter = 0;
export function uid(prefix = 'viz'): string {
  counter += 1;
  return `${prefix}-${counter}`;
}
