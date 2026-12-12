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
src/plugins/        typographie française (espaces insécables) et liens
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

## Déploiement

Le site est publié sur GitHub Pages par le workflow `.github/workflows/deploy.yml`, à chaque modification de la branche `main`. Pour l'activer une première fois : **Settings > Pages > Build and deployment > Source : GitHub Actions**.

Chaque pull request est vérifiée par le workflow `.github/workflows/verifications.yml` (construction et liens internes).

## Contribuer

Les corrections sont bienvenues : ouvrez un ticket en indiquant la page, l'erreur et une source, ou proposez directement une modification (lien « Modifier cette page » en bas de chaque page).

## Licences

- Contenus (textes, graphiques, données) : [CC BY-SA 4.0](LICENSE-CONTENU.md).
- Code : [MIT](LICENSE).

Construit avec [Astro](https://astro.build/) et [Starlight](https://starlight.astro.build/).
