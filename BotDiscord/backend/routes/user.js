const express = require('express');
const router = express.Router();
const {authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');

router.get('/me', authMiddleware, (req, res) => {
    res.json({
        discord_id: req.user.discord_id,
        username: req.user.username,
        is_admin: req.user.is_admin
    });
});

module.exports = router;
