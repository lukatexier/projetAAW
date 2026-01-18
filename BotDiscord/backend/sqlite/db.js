const sqlite3 = require('sqlite3').verbose();

// Connexion à la base de données SQLite (ou création si elle n'existe pas)
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) return console.error(err);
    console.log("SQLite OK !");
});

module.exports = db;


