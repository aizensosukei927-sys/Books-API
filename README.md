# Atelier 3 • Book Store

Utilisez Node.js 24 et démarrez MongoDB Community en local (service MongoDB sous Windows).
Ouvrez ReactProject dans VS Code. Lancez les deux terminaux depuis ce dossier.

## Terminal 1
    cd backend
    npm install
    npm start

Attendez « MongoDB connected ». Le fichier backend/.env utilise une base locale bookstore et une nouvelle clé JWT de développement. Pour retrouver vos anciens livres, remettez votre ancienne MONGO_URI dans ce fichier et redémarrez Express.

## Terminal 2
    cd frontend
    npm install
    npm run dev

Ouvrez http://localhost:5173. Gardez ce port pour CORS.
Si PowerShell bloque npm, utilisez npm.cmd à la place.

## Vérification
1. Ouvrez Connexion puis Créer un compte. La connexion est automatique après inscription.
2. Ajoutez Learning React, Alex Banks, 180 DH. Créez Informatique ou choisissez une catégorie existante.
3. Recherchez BANKS puis effacez la recherche. Vérifiez les détails et rechargez la page.
4. Modifiez le prix à 200 DH. Vérifiez le retour au catalogue, rechargez et contrôlez le compteur sur Accueil.
5. Annulez une suppression puis confirmez-la. Rechargez pour vérifier la persistance.
6. Dans F12 > Network, ralentissez la connexion et rechargez. Arrêtez Express avant une suppression. Le livre doit rester visible avec une erreur. Redémarrez Express.
7. Importez Atelier3.postman_collection.json dans Postman. Exécutez les requêtes dans l’ordre sur une base de test. La collection crée un compte et une catégorie de test, puis supprime le livre de test. Le dernier GET doit répondre 404.

## Tâche 10 • Réponses attendues
1. GET http://localhost:3000/api/books récupère le catalogue.
2. Une lecture réussie renvoie 200 OK. Une revalidation du cache peut donner 304.
3. Content-Type vaut application/json avec charset utf-8. Le corps est un tableau de documents contenant _id, title, author, price et la catégorie. Access-Control-Allow-Origin autorise http://localhost:5173.
4. useEffect avec [] lance la lecture au montage. Avec [id], il relance la lecture quand le livre change. AbortController annule la requête au démontage.
5. setBooks enregistre les données dans l’état et déclenche le rendu de la liste et du compteur.

## Où lire la solution
- Tâches 1 à 4 • backend/app.js et backend/routes/book_routes.js
- 5 à 12 • frontend/src/services, App.jsx et pages/BooksPage.jsx
- 13 à 20 • components/BookForm.jsx et BookCard.jsx. L’état change après confirmation du serveur.
- 21 à 24 • pages/BookDetailsPage.jsx et services/useBook.js
- 25 à 28 • pages/EditBookPage.jsx réutilise le formulaire. PUT renvoie le livre modifié, map remplace le document puis navigate ouvre le catalogue.
- 29 • frontend/.env et src/services/api.js. Seule l’adresse publique est exposée.
