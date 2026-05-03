# Amiens Far West

Site one-page de l'événement annuel "Amiens Far West" au Parc Saint-Pierre.
Esthétique cinématique : vidéo de fond fullscreen, glassmorphisme, typographie Instrument Serif.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Google Fonts : Instrument Serif (display) + Inter (body)

## Lancer le site

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Build production

```bash
npm run build
npm run preview
```

## Structure du contenu

- **Hero** : titre cinématique, baseline, deux CTA ("Réserver" et "Voir le programme")
- **Partie I — Journée des Enfants** : 4 cartes programme (10h00 → 15h30) + 6 activités annexes
- **Partie II — Soirée des Adultes** : 5 cartes programme (18h30 → 23h30) + 6 activités annexes
- **Lanternes sur l'eau** : section finale dédiée au clou du spectacle
- **Footer** : signature de l'événement

## Personnalisation rapide

- **Couleurs du thème** : `:root` dans `src/index.css` (variables HSL)
- **Vidéo de fond** : balise `<source>` dans `src/App.tsx`
- **Programme & activités** : tout est dans `src/App.tsx`, avec des composants `ProgramCard` et `ActivityCard` réutilisables
- **Effet glass** : classe `.liquid-glass` réutilisable sur n'importe quel élément
