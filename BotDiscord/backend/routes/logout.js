const express = require('express');
const router = express.Router();
const db = require('../sqlite/db');

// Route de déconnexion
router.post('/logout', (req, res) => {


    if (req.user) {
        db.run(
            `UPDATE personne SET token = NULL, token_expiration = NULL WHERE discord_id = ?`,
            [req.user.discord_id],
            (err) => {
                if (err) console.error("Erreur DB :", err);
            }
        );  
    }

    // suppression du cookie JWT
    res.clearCookie("auth", {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    return res.json({ message: "Déconnexion réussie" });
});





module.exports = router;
