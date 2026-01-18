const sqlite3 = require("sqlite3").verbose();

// Middleware d'authentification
async function authMiddleware(req, res, next) {

const token = req.cookies.auth;
    if (!token) return res.status(401).json({ error: "Non authentifié" });

    const db = new sqlite3.Database("./database.db");

    db.get(
        `SELECT * FROM personne WHERE token = ?`,
        [token],
        (err, row) => {
            if (err) return res.status(500).json({ error: "Erreur serveur" });

            if (!row) {
                return res.status(401).json({ error: "Token invalide" });
            }

            if (row.token_expiration && new Date(row.token_expiration) < new Date()) {
                return res.status(401).json({ error: "Token expiré" });
            }

            req.user = {
                discord_id: row.discord_id,
                username: row.username,
                is_admin: false
            };

            db.get(
                `SELECT * FROM admin WHERE discord_id = ?`,
                [row.discord_id],
                (err, adminRow) => {
                    if (adminRow) req.user.is_admin = true;
                    next();
                }
            );
        }
    );
}

module.exports = authMiddleware;  
