# Projet React + Vite

Application frontend construite avec React et Vite.

## Prerequis

- [Node.js](https://nodejs.org/) (version 18+ recommandee)
- npm (installe avec Node.js)

## Installation du repo (premiere fois)

```bash
git clone https://github.com/manyblur/reactRL.git
cd reactRL
npm install
```

## Commandes a faire (etape par etape)

### 1) Installer les dependances

```bash
npm install
```

### 2) Lancer le projet en local

```bash
npm run dev
```

Le serveur de developpement demarre ensuite sur l'URL affichee dans le terminal (souvent `http://localhost:5173`).

### 3) Verifier le code (lint)

```bash
npm run lint
```

### 4) Faire un build de production

```bash
npm run build
```

### 5) Previsualiser le build

```bash
npm run preview
```

### 6) Recuperer les nouvelles modifications du repo

```bash
git pull origin main
```

## Commandes Git pour contribuer

### 1) Se mettre a jour avant de commencer

```bash
git pull origin main
```

### 2) Verifier les fichiers modifies

```bash
git status
```

### 3) Ajouter les fichiers au commit

```bash
git add .
```

### 4) Creer un commit

```bash
git commit -m "feat: description courte du changement"
```

### 5) Envoyer les modifications sur GitHub

```bash
git push origin main
```

### Convention de messages de commit (recommandee)

Utilise un prefixe simple pour garder un historique lisible :

- `feat:` nouvelle fonctionnalite
- `fix:` correction de bug
- `docs:` modification de documentation
- `style:` mise en forme (sans changement fonctionnel)
- `refactor:` reorganisation du code (sans nouvelle feature ni fix)
- `chore:` taches techniques (config, dependances, scripts)

Exemples :

```bash
git commit -m "feat: add responsive navbar menu"
git commit -m "fix: correct mobile spacing in hero section"
git commit -m "docs: update installation steps in README"
git commit -m "chore: upgrade vite and eslint dependencies"
```

## Scripts disponibles

- `npm run dev` : lance le serveur Vite en mode developpement
- `npm run build` : genere le build de production
- `npm run preview` : previsualise le build localement
- `npm run lint` : lance ESLint sur le projet

## Librairies principales

### Dependencies

- `react` : bibliotheque UI principale
- `react-dom` : rendu React dans le DOM
- `tailwindcss` : framework CSS utilitaire
- `@tailwindcss/vite` : integration Tailwind avec Vite
- `lucide-react` : pack d'icones React

### Dev dependencies

- `vite` : bundler et serveur de developpement
- `@vitejs/plugin-react` : support React pour Vite
- `eslint`, `@eslint/js` : linting JavaScript
- `eslint-plugin-react-hooks` : regles ESLint pour hooks React
- `eslint-plugin-react-refresh` : regles ESLint pour React Refresh
- `globals` : variables globales standard pour ESLint
- `@babel/core`, `@rolldown/plugin-babel`, `babel-plugin-react-compiler` : toolchain Babel / React Compiler
- `@types/react`, `@types/react-dom` : types React (utile outillage/IDE)
