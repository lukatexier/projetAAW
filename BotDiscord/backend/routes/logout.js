const express = require('express');
const router = express.Router();
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');
const db = require('../sqlite/db');

router.post('/logout', authMiddleware, (req, res) => {
    db.run(
        `UPDATE personne SET token = NULL, token_expiration = NULL WHERE discord_id = ?`,
        [req.user.discord_id],
        (err) => {
            if (err) return res.status(500).json({ error: "Erreur base de données" });
            res.json({ message: "Déconnexion réussie" });
        }
    );
});

module.exports = router;
