# Books API – TP6 JWT

Projet Express.js + MongoDB adapté au TP « Authentification JWT avec Express.js ».

## 1. Prérequis

- Node.js et npm
- MongoDB local ou une URI MongoDB accessible
- Postman (pour les tests)

## 2. Installation

Dans le dossier du projet :

```bash
npm install
```

Copier `.env.example` vers `.env`, puis configurer les variables :

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/booksDB
SECRET=votre_cle_secrete
```

Pour générer une clé aléatoire avec Node.js :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Ne jamais publier le fichier `.env`.

## 3. Démarrer le serveur

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000` après la connexion à MongoDB.

## 4. Tests Postman – TP6

### Inscription

- Méthode : `POST`
- URL : `http://localhost:3000/register`
- Body → raw → JSON :

```json
{
  "userName": "etudiant1",
  "password": "Test@123456"
}
```

Résultat attendu : HTTP `201 Created` et `"User bien enregistre"`.

### Connexion

- Méthode : `POST`
- URL : `http://localhost:3000/login`
- Body → raw → JSON :

```json
{
  "userName": "etudiant1",
  "password": "Test@123456"
}
```

Résultat attendu : HTTP `200 OK` et une chaîne JWT. Le token est signé avec HS256 et expire après une heure.

### Tests d'erreur

- Champs manquants : HTTP `400`
- Username déjà utilisé : HTTP `409`
- Utilisateur ou mot de passe incorrect : HTTP `401`

Dans MongoDB Compass, vérifier que le champ `password` contient un hash bcrypt et que `role` vaut `USER`.

## 5. Routes de l'API Books conservées

Les routes de gestion des livres et catégories restent disponibles :

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books` (token requis)
- `PUT /api/books/:id` (token requis)
- `DELETE /api/books/:id` (token requis)
- `GET /api/categories`
- `GET /api/categories/:id`
- `POST /api/categories` (token requis)
- `PUT /api/categories/:id` (token requis)
- `DELETE /api/categories/:id` (token requis)

Pour les routes protégées, ajouter dans Postman :

`Authorization: Bearer VOTRE_JWT`

Le middleware vérifie la signature HS256 et l'expiration du token.

## 6. Remarque

Ce projet suit les champs, endpoints et paramètres JWT demandés dans le TP6, tout en conservant les fonctionnalités existantes de gestion des livres et catégories. Les tests nécessitent une instance MongoDB démarrée et doivent être exécutés dans votre environnement.
