const express = require("express");
const router = express.Router();
const db = require("../sqlite/db");
const authMiddleware = require("../middlewares/authMiddleware");


// Toutes les routes admin doivent être protégées
router.use(authMiddleware);

// Route pour deconnecter un utilisateur (révoquer son token)
router.post("/logout-user", (req, res) => {
    const { discord_id } = req.body;

    if (!req.user || !req.user.is_admin) {
        return res.status(403).json({ error: "Accès refusé" });
    }

    db.run(
        `UPDATE personne SET token = NULL, token_expiration = NULL WHERE discord_id = ?`,
        [discord_id],
        (err) => {
            if (err) {
                console.error("Erreur suppression token :", err);
                return res.status(500).json({ error: "Erreur serveur" });
            }

            return res.json({ success: true });
        }
    );
});

module.exports = router;
