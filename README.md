# 🎮 Gestion de Collection de Jeux Vidéo

Application fullstack de gestion de collection de jeux vidéo avec Node.js, Express, MongoDB/Mongoose et Vanilla JavaScript.

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- MongoDB (installé et en cours d'exécution sur `localhost:27017`)

## 🚀 Installation

1. Installer les dépendances :

```bash
npm install
```

2. Vérifier que MongoDB est démarré :

```bash
# Windows
net start MongoDB

# Ou démarrer manuellement mongod
mongod
```

## ▶️ Lancement

Démarrer le serveur :

```bash
npm start
```

Ou en mode développement avec rechargement automatique :

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

## 🏗️ Structure du Projet

```
Exos_nosql/
├── src/
│   ├── models/
│   │   └── Game.js          # Modèle Mongoose
│   └── server.js            # Serveur Express + API
├── public/
│   ├── index.html           # Interface utilisateur
│   ├── style.css            # Styles CSS
│   └── app.js               # Logique frontend
├── package.json
└── README.md
```

## 🛠️ Fonctionnalités

### Backend (API REST)

**Endpoints disponibles :**

- `POST /api/games` - Créer un jeu
- `GET /api/games` - Lister les jeux (avec filtres)
- `GET /api/games/:id` - Récupérer un jeu par ID
- `PUT /api/games/:id` - Mettre à jour un jeu
- `DELETE /api/games/:id` - Supprimer un jeu
- `POST /api/games/:id/favorite` - Basculer le statut favori
- `GET /api/stats` - Statistiques globales
- `GET /api/games/export` - Exporter toute la collection en JSON

**Filtres disponibles :**

- `?genre=RPG`
- `?plateforme=PC`
- `?termine=true`

### Frontend

- ✅ Tableau de bord avec statistiques
- ✅ Liste des jeux en cartes
- ✅ Ajout/Édition de jeux via modale
- ✅ Filtres par genre, plateforme, statut
- ✅ Recherche par titre
- ✅ Gestion des favoris (toggle)
- ✅ Export de données JSON
- ✅ Design responsive

## 📊 Modèle de Données (Mongoose)

```javascript
{
  titre: String (requis),
  genre: [String] (requis, min 1),
  plateforme: [String] (requis, min 1),
  editeur: String,
  developpeur: String,
  annee_sortie: Number (1970-2025),
  metacritic_score: Number (0-100),
  temps_jeu_heures: Number (≥0),
  termine: Boolean (défaut: false),
  est_favori: Boolean (défaut: false),
  date_ajout: Date (auto),
  date_modification: Date (auto)
}
```

## 🧪 Test de l'API

Exemples avec `curl` ou un outil comme Postman :

```bash
# Créer un jeu
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "The Witcher 3",
    "genre": ["RPG", "Action"],
    "plateforme": ["PC", "PlayStation 5"],
    "editeur": "CD Projekt",
    "annee_sortie": 2015,
    "metacritic_score": 92
  }'

# Récupérer tous les jeux
curl http://localhost:3000/api/games

# Filtrer par genre
curl http://localhost:3000/api/games?genre=RPG

# Statistiques
curl http://localhost:3000/api/stats
```

## 🎨 Technologies Utilisées

- **Backend :** Node.js, Express.js, Mongoose
- **Base de données :** MongoDB
- **Frontend :** HTML5, CSS3, JavaScript (Vanilla)
- **Outils :** Fetch API, CSS Grid/Flexbox

## 📝 Notes

- MongoDB doit être en cours d'exécution sur `mongodb://localhost:27017`
- La base de données `game_collection_db` sera créée automatiquement
- Les validations Mongoose assurent l'intégrité des données
- Le hook `pre('save')` met automatiquement à jour `date_modification`

## 🐛 Dépannage

**MongoDB non connecté :**

```bash
# Vérifier si MongoDB est démarré
mongod --version

# Démarrer MongoDB
net start MongoDB  # Windows
brew services start mongodb-community  # macOS
sudo systemctl start mongod  # Linux
```

**Port 3000 déjà utilisé :**

- Modifier le port dans `src/server.js`
- Ou arrêter le processus utilisant le port 3000

---

Développé selon les spécifications du projet EFREI - BDD2
