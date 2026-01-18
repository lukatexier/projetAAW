# 📅 Gestionnaire d’Emploi du Temps (EDT)

Application web permettant aux étudiants de consulter et modifier leur emploi du temps, et aux administrateurs de gérer l’ensemble des EDT.  
Développée en **React + Node.js + Express**, avec une API REST sécurisée et une interface moderne.

---

## 📂 Structure du projet

Voici la hiérarchie du projet, partie web (botDiscord/):


/client
├── /src
│    ├── /components
│    │     ├── Navbar.jsx
│    │     ├── protectedRoute.jsx
│    │ 
│    ├── /pages
│    │     ├── Home.jsx
│    │     ├── Etudiants.jsx
│    │     ├── Edt.jsx
│    │     ├── ModifierEDT.jsx
│    │
│    ├── /services
│    │     ├── api.js
│    │     ├── useAuth.js
│    │
│    ├── /styles
│    │     ├── navbar.css
│    │     ├── home.css
│    │     ├── etudiants.css
│    │     ├── edt.css
│    │     ├── modifier.css
│    │
│    ├── App.jsx
│    ├── main.jsx
│
├── index.html
├── package.json

/backend
├── /routes
│     ├── edt.js
│     ├── auth.js
│     ├── students.js
│
├── /middlewares
│     ├── authMiddleware.js
│     ├── checkAdmin.js
│     ├── checkPermission.js
│
├── /controller
│     ├── studentsController.js
│
├── /sqlite
│     ├── db.js
│     ├── createbd.js
│     ├── personneRepository.js
│
├── app.js
├── database.db
├── package.json


Voici la hiérarchie du projet, partie web (botDiscord/):


/bot

  ├── spreadsheet/
        ├── spreadsheetService.js           # Dossier contenant les fichiers liés aux feuilles Google (si utilisé)

  ├── .env                   # Variables d'environnement (token, clés API…)
  ├── .env_test              # Version test des variables d'environnement
  ├── .gitignore             # Fichiers ignorés par Git

  ├── config.js              # Configuration générale du bot (tokens, IDs, options…)
  ├── credentials.json       # Identifiants Google API (OAuth / service account)
  ├── index.js               # Fichier principal du bot (point d’entrée)
  
  ├── package.json           # Dépendances + scripts npm
  ├── package-lock.json      # Verrouillage des versions des dépendances


  INSTALLATION ET LANCEMENT DU PROJET (SANS NODE_MODULES)

1) Prérequis :
- Node.js installé (version 18+ recommandée)
- npm installé
- Connexion internet pour installer les dépendances

------------------------------------------------------------
BACKEND (SERVER)
------------------------------------------------------------

Ouvrir un terminal puis exécuter :

cd BotDiscord/backend
npm install
node app.js

Le backend démarre sur :
http://localhost:3000

------------------------------------------------------------
FRONTEND (CLIENT)
------------------------------------------------------------

Ouvrir un second terminal puis exécuter :

cd BotDiscord/client
npm install
npm run dev

Le frontend démarre sur :
http://localhost:5173

------------------------------------------------------------
BOT
------------------------------------------------------------
Installation du bot : 
coller le lien ci dessous dans le navigateur 
https://discord.com/oauth2/authorize?client_id=1452643035522531454&permissions=2048&integration_type=0&scope=bot+applications.commands

je n'ai pas les accès au serveur AAWModule pour installer un bot 

Ouvrir un terminal puis exécuter :

cd serverBot
npm install googleapi
npm install discord.js
node --env-file=.env index.js   

Assurez-vous que les fichiers suivants existent :
- .env
- credentials.json

------------------------------------------------------------
LE PROJET EST PRET
------------------------------------------------------------

Lancer :
- le backend
- le frontend
- le bot (si utilisé)

Vous pouvez maintenant utiliser l'application en local.

