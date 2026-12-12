# Particratie

Site de référence sur la particratie en Belgique : **comprendre** ses mécanismes, **évaluer** dans quelle mesure elle entrave l'exercice de la citoyenneté et le fonctionnement démocratique, à tous les niveaux de pouvoir, et **agir**.

Adresse publique (après déploiement) : https://ouaisfieu.github.io/particratie/

## Contenu

| Partie | Pages |
| --- | --- |
| Comprendre | Définition, histoire, acteurs, et cinq mécanismes : listes et vote, formation des gouvernements, Parlement, cabinets et nominations, financement |
| Évaluer | La thèse du site, effets sur la citoyenneté et sur la démocratie, niveaux de pouvoir, études de cas, contre-arguments, bilan |
| Agir | Réformes possibles, démocratie délibérative, ce que chacun peut faire |
| Outils | Chiffres et graphiques, partis, chronologie, glossaire, questions fréquentes, bibliographie |

Le site défend une analyse assumée et argumentée. Chaque fait est sourcé en note ; les sources sont vérifiées en ligne et rassemblées dans la bibliographie. La méthode est décrite dans la page « À propos et méthode ».

## Structure du dépôt

```
src/content/docs/   pages du site (Markdown et MDX)
src/data/           données des graphiques, avec leurs sources
src/components/     graphiques (barres, haltères), chiffres clés, info-bulles
src/styles/         styles du site et des graphiques
src/plugins/        typographie française (espaces insécables), notes en néerlandais, en allemand et en anglais, liens
src/lib/            liens et langue de la page (fr/nl/de/en)
scripts/            vérification des liens, bibliographie, images
public/             favicon et image de partage
```

## Travailler en local

Prérequis : Node.js 22 (voir `.nvmrc`).

```sh
npm ci                  # installer les dépendances
npm run dev             # serveur de développement : http://localhost:4321/particratie/
npm run build           # construire le site dans dist/
npm run check:links     # vérifier les liens internes et les ancres du site construit
npm run preview         # prévisualiser le site construit
```

Après avoir ajouté ou modifié des notes de bas de page, régénérez la bibliographie :

```sh
python3 scripts/bibliographie.py
```

## Rédaction

- Une page = un fichier dans `src/content/docs/`. Le menu latéral est défini dans `astro.config.mjs`.
- Chaque fait est accompagné d'une note de bas de page (`[^cle]`) avec la référence complète et un lien.
- Utilisez les guillemets français « » : les guillemets droits sont transformés automatiquement.
- Les liens internes s'écrivent depuis la racine du site, sans le préfixe : `/evaluer/these/`. Dans les composants MDX, utilisez la fonction `lien()` de `src/lib/url.ts`.

## Version néerlandaise

Le site existe aussi en néerlandais, sous `/nl/` (sélecteur de langue et balises hreflang gérés par Starlight).

- Les pages néerlandaises sont dans `src/content/docs/nl/`, avec **les mêmes noms de fichiers** que les pages françaises : c'est ce qui permet au sélecteur de langue de passer d'une version à l'autre. Une page absente en néerlandais est remplacée par la page française.
- Les liens internes néerlandais commencent par `/nl/` : `/nl/evaluer/these/`.
- Les textes des graphiques sont dans `src/data/donnees-nl.ts`, qui reprend les chiffres de `src/data/donnees.ts` : une donnée ne se modifie donc qu'à un seul endroit.
- Les références des notes gardent leur titre d'origine ; les citations françaises sont traduites dans le texte.
- La bibliographie néerlandaise (`nl/outils/bibliographie.md`) n'est pas générée par le script : après l'ajout d'une source, reportez-la à la main.
- Le menu latéral est traduit dans `astro.config.mjs` (`translations`).

## Version allemande

Le site existe aussi en allemand, sous `/de/`, sur le même modèle que la version néerlandaise.

- Les pages allemandes sont dans `src/content/docs/de/`, avec les mêmes noms de fichiers que les pages françaises.
- Les liens internes allemands commencent par `/de/` : `/de/evaluer/these/`.
- Les textes des graphiques sont dans `src/data/donnees-de.ts`, qui reprend lui aussi les chiffres de `src/data/donnees.ts`.
- La terminologie suit l'usage de la Communauté germanophone quand il existe (Kammer, Parlament der DG, Bürgerdialog).
- La bibliographie allemande (`de/outils/bibliographie.md`) n'est pas générée par le script : après l'ajout d'une source, reportez-la à la main, comme pour le néerlandais.

## Version anglaise

Le site existe aussi en anglais britannique, sous `/en/`, sur le même modèle.

- Les pages anglaises sont dans `src/content/docs/en/`, avec les mêmes noms de fichiers que les pages françaises.
- Les liens internes anglais commencent par `/en/` : `/en/evaluer/these/`.
- Les textes des graphiques sont dans `src/data/donnees-en.ts`, qui reprend lui aussi les chiffres de `src/data/donnees.ts`.
- Le public étant international, les termes propres à la Belgique sont expliqués brièvement à leur première apparition, avec le terme d'origine entre parenthèses (*case de tête*, *effet dévolutif*, *cabinet ministériel*). Les citations d'ouvrages en anglais reprennent le texte original.
- La bibliographie anglaise (`en/outils/bibliographie.md`) n'est pas générée par le script : après l'ajout d'une source, reportez-la à la main.

## Déploiement

Le site est publié sur GitHub Pages par le workflow `.github/workflows/deploy.yml`, à chaque modification de la branche `main`. Pour l'activer une première fois : **Settings > Pages > Build and deployment > Source : GitHub Actions**.

Chaque pull request est vérifiée par le workflow `.github/workflows/verifications.yml` (construction et liens internes).

## Contribuer

Les corrections sont bienvenues : ouvrez un ticket en indiquant la page, l'erreur et une source, ou proposez directement une modification (lien « Modifier cette page » en bas de chaque page).

## Licences

- Contenus (textes, graphiques, données) : [CC BY-SA 4.0](LICENSE-CONTENU.md).
- Code : [MIT](LICENSE).

Construit avec [Astro](https://astro.build/) et [Starlight](https://starlight.astro.build/).
