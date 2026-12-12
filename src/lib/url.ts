// Construit un lien interne qui tient compte du chemin de base du site
// (« /particratie/ » sur GitHub Pages). À utiliser dans les pages MDX et les
// composants ; dans le Markdown ordinaire, les liens « /... » sont corrigés
// automatiquement par le plugin baseLinks.
export function lien(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
