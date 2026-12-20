# Portfolio — Bakayoko Bassindou Junior (Dev Full Stack & Cybersécurité)

Application Angular 22 + Tailwind CSS 4.

## Lancer le projet

```bash
npm install      # node_modules n'est pas inclus dans le zip
npm start        # http://localhost:4200
npm run build    # version de production dans dist/
```

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` publie le site automatiquement à chaque push sur `main`.

1. Poussez le projet sur GitHub (dépôt `devsec-portfolio`).
2. Sur GitHub : **Settings > Pages > Build and deployment > Source : GitHub Actions** (une seule fois).
3. Poussez sur `main` (ou lancez le workflow depuis l'onglet **Actions**).
4. Le site est en ligne sur `https://bakjunior.github.io/devsec-portfolio/`.

Le chemin du site suit automatiquement le nom du dépôt. Pour tester en local la version Pages : `npm run build:gh`.

## Mettre à jour le contenu

**Tout le texte est dans `src/app/data.ts`.** Pas besoin de toucher aux composants.

| Section du site | Bloc dans `data.ts` |
|---|---|
| En-tête, contact, réseaux | `profile`, `stats` |
| À propos | `strengths`, `languages` |
| Compétences (niveau 1 à 3) | `skillGroups`, `otherTech`, `functionalSkills` |
| Savoir-faire | `knowHow` |
| Parcours | `experience`, `education` |
| Projets | `projects` |
| **Volet sécurité** | `securitySkills`, `roadmap`, `certifications`, `ctfPlatforms`, `securityLog` |

### Suivre la progression cybersécurité

Dans `roadmap`, changez pour chaque étape :
- `status` : `'todo'` (à venir), `'progress'` (en cours), `'done'` (terminé) ;
- `progress` : un pourcentage de 0 à 100.

La progression globale (en-tête et section Sécurité) est calculée automatiquement.
Pour une certification obtenue : `status: 'done'` et la date. Pour les plateformes CTF : modifiez `value`.
Ajoutez une ligne **en haut** de `securityLog` à chaque étape franchie.

### Photo et CV

- Photo : déposez-la sous le nom `public/img/photo.jpg` (portrait 4:5, ex. 800 x 1000 px). Sans fichier, les initiales « BJ » s'affichent dans le cadre.
- CV téléchargeable : `public/cv/CV_Bakayoko_Bassindou_Junior.pdf`.
- LinkedIn : remplacez l'URL de recherche par l'URL exacte de votre profil dans `profile.socials`.

## Structure

```
src/app/
  data.ts                 contenu du site
  sections/               navbar, header, about, skills, knowhow, experience, projects, security, contact, footer
  shared/                 icônes, logo, animations (reveal, count-up)
  core/theme.ts           mode clair / sombre
src/styles.css            thème (couleurs, grille, style terminal)
```

Design d'origine : HTML Codex (licence CC BY 4.0, crédit conservé dans le pied de page).
