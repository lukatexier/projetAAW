const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const checkAdmin = require('../middlewares/checkAdmin');


// Route pour obtenir les informations de l'utilisateur connecté
router.get('/me', authMiddleware, checkAdmin, (req, res) => {
    res.json({
        discord_id: req.user.discord_id,
        username: req.user.username,
        is_admin: req.isAdmin
    });
});

module.exports = router;
