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

const nf = new Intl.NumberFormat('fr-BE', { maximumFractionDigits: 2 });
export function fmt(v: number, digits?: number): string {
  if (digits !== undefined) {
    return new Intl.NumberFormat('fr-BE', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(v);
  }
  return nf.format(v);
}

let counter = 0;
export function uid(prefix = 'viz'): string {
  counter += 1;
  return `${prefix}-${counter}`;
}
