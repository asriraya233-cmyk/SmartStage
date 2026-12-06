# SmartStage

## Présentation
SmartStage est une application web permettant de consulter des offres de stage.
Le projet utilise une architecture Frontend / Backend avec une base de données MySQL.

## Technologies utilisées

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- NestJS
- TypeScript
- Prisma ORM
- MySQL

## Architecture du projet

```text
SmartStage-TP/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── prisma/
│   ├── src/
│   ├── .env.example
│   └── package.json
│```
└── .gitignore
## Fonctionnalités
- Afficher la liste des offres de stage.
- Consulter une offre par son identifiant.
- Récupérer les données depuis MySQL.
- Connecter React au backend via une API REST.

## Installation et lancement

### 1. Base de données
- Démarrer MySQL avec XAMPP.
- Créer une base de données nommée smartstage.
- Créer la table stages selon le modèle Prisma.

### 2. Backend

cd backend
pnpm install

Créer un fichier .env à partir de .env.example et configurer DATABASE_URL.

pnpm exec prisma generate
pnpm run start:dev

Backend : http://localhost:3000

### 3. Frontend

cd frontend
npm install
npm run dev

Frontend : http://localhost:5173

## Routes API

| Méthode | Route | Description |
|---|---|---|
| GET | /stages | Afficher toutes les offres |
| GET | /stages/:id | Afficher une offre par ID |

## Auteur
Projet académique — Architecture Web pour IA.
