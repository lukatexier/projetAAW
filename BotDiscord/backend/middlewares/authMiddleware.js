const db = require('../sqlite/db');

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: "Token manquant" });
    }

    const token = authHeader.split(" ")[1];

    db.get(
        `SELECT * FROM personne WHERE token = ? AND token_expiration > ?`,
        [token, new Date().toISOString()],
        (err, row) => {
            if (err) return res.status(500).json({ error: "Erreur base de données" });
            if (!row) return res.status(403).json({ error: "Token invalide ou expiré" });

            req.user = row;
            next();
        }
    );
}

function adminMiddleware(req, res, next) {
    if (req.user.is_admin !== 1) {
        return res.status(403).json({ error: "Accès réservé aux administrateurs" });
    }
    next();
}




module.exports = { authMiddleware, adminMiddleware };
