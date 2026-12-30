# Kasa

Site de location d'appartements entre particuliers, développé avec React.

## Installation

```bash
npm install
npm start
```

L'application est disponible sur http://localhost:5173.

## Technologies

- React (Vite)
- React Router
- Sass

## Structure du projet

- `src/components/` : composants réutilisables (Header, Footer, Layout, Banner, Card…)
- `src/pages/` : une page par route (Home, About, Logement, NotFound)
- `src/data/` : données des logements (`logements.json`)
- `src/styles/` : fichiers Sass (un partial par composant)
- `src/Router.jsx` : toutes les routes de l'application

## Routes

| Chemin | Page |
|---|---|
| `/` | Accueil |
| `/a-propos` | À propos |
| `/logement/:id` | Fiche d'un logement |
| `*` | Page 404 |

## Composants

### Banner

Bannière avec une image assombrie et un texte facultatif.

| Prop | Type | Obligatoire | Description |
|---|---|---|---|
| `image` | string | oui | Chemin de l'image de fond |
| `text` | string | non | Texte affiché au centre de la bannière |

### Card

Carte cliquable d'un logement, qui mène à sa fiche.

| Prop | Type | Obligatoire | Description |
|---|---|---|---|
| `id` | string | oui | Identifiant du logement, utilisé pour le lien `/logement/:id` |
| `title` | string | oui | Titre affiché sur la carte |
| `cover` | string | oui | URL de l'image de couverture |