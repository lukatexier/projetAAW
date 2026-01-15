// sqlite/createbd.js
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db', (err) => {
    if (err) return console.error(err);
    console.log("SQLite OK !");
});

db.run(`
    CREATE TABLE IF NOT EXISTS personne (
        id_personne INTEGER PRIMARY KEY AUTOINCREMENT,
        discord_id TEXT UNIQUE NOT NULL,
        username TEXT NOT NULL,
        admin INTEGER DEFAULT 0,
        token TEXT,
        token_expiration TEXT
    )
`, (err) => {
    if (err) console.error("Erreur création table :", err);
    else console.log("Table personne OK !");
});

db.close();

