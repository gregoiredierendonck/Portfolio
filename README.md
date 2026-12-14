# Portfolio de Grégoire Dierendonck

Site en ligne : https://www.gregoiredierendonck.fr

Le site est construit avec [Astro](https://astro.build) et publié automatiquement sur GitHub Pages
à chaque `git push` sur la branche `master`.

## Travailler sur le site

Prérequis : [Node.js](https://nodejs.org) 22 ou plus récent (24 recommandé, comme sur GitHub) (la version LTS suffit).

```bash
npm install        # une seule fois, installe les dépendances
npm run dev        # aperçu local sur http://localhost:4321, mis à jour à chaque modification
npm run build      # compile le site dans dist/ (facultatif : GitHub le fait pour toi)
npm run preview    # affiche la version compilée
```

## Mettre en ligne

```bash
git add .
git commit -m "Description de la modification"
git push
```

Le workflow `.github/workflows/deploy.yml` compile puis publie le site en une à deux minutes.
Le suivi se fait dans l'onglet **Actions** du dépôt GitHub.

Réglage à faire une seule fois sur GitHub : **Settings › Pages › Build and deployment › Source** =
**GitHub Actions**. Le nom de domaine personnalisé est déclaré dans `public/CNAME`.

## Où modifier quoi

| Je veux modifier…                                   | Fichier                                   |
| --------------------------------------------------- | ----------------------------------------- |
| Mes coordonnées, l'accroche de l'accueil            | `src/data/site.ts`                        |
| Le profil et les expertises (page « À propos »)     | `src/data/site.ts`                        |
| Une étude de cas                                    | `src/content/projets/<projet>.yaml`       |
| Les images des études de cas                        | `src/content/projets/images/`             |
| Mon CV                                              | `public/gregoiredierendonck-cv.pdf`       |
| Le design (couleurs, typographies)                  | `src/styles/global.css`                   |
| L'en-tête, la navigation, le pied de page           | `src/layouts/Base.astro`                  |
| La page d'accueil, une étude de cas, « À propos »   | `src/pages/`                              |

### Ajouter une étude de cas

1. Dépose les images dans `src/content/projets/images/` (1000 à 2400 px de large, Astro les
   redimensionne et les convertit automatiquement en WebP).
2. Duplique un fichier existant de `src/content/projets/`, par exemple `delcourt.yaml`, et renomme-le.
   Le nom du fichier devient l'adresse de la page : `mon-projet.yaml` → `/projets/mon-projet/`.
3. Remplis les champs :

```yaml
client: Nom du client
title: Titre du projet
order: 1            # position dans la liste de l'accueil
draft: false        # true pour masquer le projet sans le supprimer
cover:              # vignette sur l'accueil (format 3:2)
  src: ./images/mon-projet-vignette.jpg
  alt: Description de l'image
hero:               # grande image en tête de page
  src: ./images/mon-projet-intro.jpg
  alt: Description de l'image
intro: Contexte du projet.
sections:
  - title: Titre de la section
    text: |
      Premier paragraphe.

      Deuxième paragraphe, avec un <a href="https://exemple.fr">lien</a> si besoin.
    images:
      - src: ./images/mon-projet-1.jpg
        alt: Description de l'image
    links:
      - label: Voir le prototype
        url: https://exemple.fr
```

Si un champ est mal rempli, `npm run dev` affiche une erreur qui indique le fichier et le champ concernés.

## Anciennes adresses

Les pages `.html` de l'ancien site (Middleman, jusqu'en 2022) redirigent vers les nouvelles
adresses grâce aux fichiers de `public/` (par exemple `public/profil.html`). L'ancien code
source reste disponible dans l'historique Git de la branche `master`.
