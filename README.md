# HyperCalc - Interface Frontend pour l'API Calculatrice

Interface React moderne pour l'API calculatrice Node.js. Ce projet fait partie d'un atelier sur les tests unitaires et l'**intégration continue** dans le cadre du Master 1 Informatique.

## A propos du projet

HyperCalc est une application web interactive qui permet d'effectuer des **opérations mathématiques** (addition, soustraction, multiplication, division) via une API backend. Le frontend se connecte à l'API [calculator-api-js](https://github.com/A-FERRULLI/calculator-api-js) pour **exécuter** les calculs et afficher les **résultats** avec des visualisations graphiques.

### Fonctionnalités principales

- **Calculatrice interactive** : Interface clavier complète avec gestion des opérations en chaîne
- **Visualisation mathématique** : Représentation graphique SVG des opérations (vecteurs pour addition/soustraction, aires pour multiplication, partitions pour division)
- **Explorateur d'API** : Interface pour tester directement les endpoints de l'API avec paramètres ajustables
- **Console API Live** : Affichage en temps réel des requêtes HTTP, temps de réponse, statuts et réponses JSON
- **Historique des calculs** : Conservation des 50 derniers calculs avec possibilité de restauration
- **Mode simulation** : Fonctionnement hors ligne avec calculs locaux (sans API)
- **Gestion des thèmes** : Trois thèmes disponibles (Violet Néon, Hologramme Turquoise, Volcan Ambré)
- **Vérification automatique** : Détection du statut de l'API et basculement automatique

## Pre-requis

- Node.js 18+ (**recommandé** : 20+)
- npm ou yarn
- Le projet backend [calculator-api-js](https://github.com/A-FERRULLI/calculator-api-js) pour le mode API live

## Installation

### Prérequis : Cloner les deux projets

Ce projet frontend nécessite le backend [calculator-api-js](https://github.com/A-FERRULLI/calculator-api-js) pour fonctionner en mode API live. Clonez les deux projets dans le même dossier parent :

```bash
# Cloner le backend
git clone https://github.com/A-FERRULLI/calculator-api-js.git

# Cloner le frontend
git clone https://github.com/A-FERRULLI/calculator-api-js-front.git

# Installer les dépendances du frontend
cd calculator-api-js-front
npm install
```

### Démarrer le backend (optionnel pour le mode API live)

Dans un **nouveau terminal**, depuis le dossier parent :

```bash
cd calculator-api-js
npm install
npm start
```

Le serveur backend **démarre** sur `http://localhost:3000` **par défaut**.

### Démarrer le frontend

Dans un autre terminal, depuis le dossier du frontend :

```bash
cd calculator-api-js-front
npm run dev
```

L'application sera accessible sur `http://localhost:5173` (ou le port disponible).

## Configuration

### Configuration de la connexion API

L'application se connecte **par défaut** à `http://localhost:3000`. Vous pouvez modifier cette URL via :

1. **Interface graphique** : Dans le panneau "Paramètres de Liaison API" (en bas à droite)
2. **Variable d'environnement** : Définissez `VITE_API_URL` avant de démarrer
3. **LocalStorage** : L'URL est sauvegardée dans le navigateur

### Modes de fonctionnement

- **Mode API Live** : L'application envoie des **requêtes** HTTP au backend. Nécessite que le serveur backend soit en cours d'**exécution**.
- **Mode Simulation** : Tous les calculs sont **effectués** localement dans le navigateur. Utile pour le **développement** ou quand le backend n'est pas disponible.

## Structure du projet

```
calculator-api-js-front/
├── public/                  # Assets statiques
├── src/
│   ├── App.jsx             # Composant principal de l'application
│   ├── main.jsx            # Point d'entrée React
│   ├── index.css           # Styles globaux et thèmes
│   ├── App.css             # Styles des composants
│   └── assets/              # Images et ressources
├── index.html              # Template HTML principal
├── package.json            # **Dépendances** et scripts
├── vite.config.js          # Configuration Vite
└── eslint.config.js        # Configuration ESLint
```

## Utilisation

### Via l'interface

1. **Calculatrice** : Utilisez le clavier numérique ou votre clavier physique pour saisir les **opérations**
2. **Explorateur d'API** : Saisissez les **paramètres** A et B, sélectionnez l'**opération**, et cliquez sur "Exécuter la requête API"
3. **Historique** : Cliquez sur un **élément** de l'historique pour restaurer le calcul
4. **Thèmes** : Changez de **thème** via les boutons en haut à droite

### Raccourcis clavier (dans l'onglet Calculatrice)

| Touche | Action |
|--------|--------|
| 0-9 | Saisir le chiffre |
| . | Saisir le point décimal |
| +, -, *, / | Sélectionner l'opération |
| = ou Enter | Exécuter le calcul |
| Backspace | Supprimer le dernier chiffre |
| Escape | Effacer tout |

## API Backend

Ce projet est conçu pour fonctionner avec l'API [calculator-api-js](https://github.com/A-FERRULLI/calculator-api-js).

### Endpoint utilisé

```
GET /calculate?operation=<operation>&a=<nombre>&b=<nombre>
```

### Opérations disponibles

- `add` : Addition (a + b)
- `subtract` : Soustraction (a - b)
- `multiply` : Multiplication (a * b)
- `divide` : Division (a / b)

### Réponse JSON

**Succès (200)** :
```json
{
  "operation": "add",
  "a": 5,
  "b": 3,
  "result": 8
}
```

**Erreur (400)** :
```json
{
  "error": "Message d'erreur"
}
```

## Technologies utilisées

- **Frontend** : React 19, Vite 8
- **Styling** : CSS natif avec variables CSS pour les thèmes
- **Gestion d'état** : React hooks (useState, useEffect, useRef)
- **Requêtes HTTP** : Fetch API natif
- **Validation** : Coercition JavaScript native
- **Linter** : ESLint 10

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement avec HMR |
| `npm run build` | Construit l'application pour la production |
| `npm run lint` | Exécute ESLint sur le code source |
| `npm run preview` | Preview la version build |

## Contexte pédagogique

Ce projet a **été réalisé** dans le cadre du module **Tests Unitaires** du Master 1 Informatique. Il illustre les concepts suivants :

- **Séparation** frontend/backend
- Communication via API REST
- Gestion des erreurs et des **états** de chargement
- Persistance locale (localStorage)
- Tests d'**intégration** (le backend dispose de tests Jest complets)
- CI/CD avec GitHub Actions (**configuré** dans le backend)

## Documentation associée

- [Dépôt Backend](https://github.com/A-FERRULLI/calculator-api-js) : Code source de l'API

## Auteur

Développé dans le cadre universitaire par des étudiants du Master 1 Informatique.

## Licence

Ce projet est sous licence ISC (**héritée** du backend).
