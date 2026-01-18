
const sqlite3 = require('sqlite3').verbose();

// Connexion à la base de données SQLite (ou création si elle n'existe pas)
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) return console.error(err);
    console.log("SQLite OK !");
});

// ------------------ TABLE PERSONNE ------------------
db.run(`
    CREATE TABLE IF NOT EXISTS personne (
        id_personne INTEGER PRIMARY KEY AUTOINCREMENT,
        discord_id TEXT UNIQUE NOT NULL,
        username TEXT NOT NULL,
        token TEXT,
        token_expiration TEXT
    )
`, (err) => {
    if (err) console.error("Erreur création table personne :", err);
    else console.log("Table personne OK !");
});



// ------------------ TABLE ADMIN ------------------
db.run(`
    CREATE TABLE IF NOT EXISTS admin (
        id_admin INTEGER PRIMARY KEY AUTOINCREMENT,
        discord_id TEXT UNIQUE NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`, (err) => {
    if (err) {
        console.error("Erreur création table admin :", err);
    } else {
        console.log("Table admin OK !");

        // ------------------ INSERTION DES ADMINS APRÈS CRÉATION ------------------
        const adminIds = [
            "689387108304945167",
            "664134848029655040"
        ];

        adminIds.forEach((id) => {
            db.run(
                `INSERT OR IGNORE INTO admin (discord_id) VALUES (?)`,
                [id],
                (err) => {
                    if (err) console.error("Erreur insertion admin :", err);
                    else console.log(`Admin ajouté : ${id}`);
                }
            );
        });
    }
});

db.close();
