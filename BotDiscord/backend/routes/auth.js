const express = require('express');
const router = express.Router();
const jwt = require("jsonwebtoken");
const { saveUser } = require('../sqlite/personneRepository');
const sqlite3 = require("sqlite3").verbose();


// Route de callback OAuth2
router.get('/oauth2/callback', async (req, res) => {


    const url = `${process.env.url_discord}/token`;
    let params = `client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}`;
    params += `&redirect_uri=${encodeURIComponent(process.env.REDIRECT_URI)}`;
    params += `&grant_type=authorization_code&code=${req.query.code}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params
    });

    if (!response.ok) {
        const error = await response.text();
        console.error('Error:', error);
        return res.send('Error: ' + error);
    }

    const json = await response.json();

    const userInfo = await fetch('https://discord.com/api/users/@me', {
        headers: { 'Authorization': `Bearer ${json.access_token}` }
    });

    const user = await userInfo.json();

    // Enregistrer l'utilisateur (sans token)
    const saved = await saveUser(user.id, user.username);

    // Générer le JWT
    const internalToken = jwt.sign(
        {
            discord_id: saved.discord_id,
            username: saved.username,
            is_admin: saved.is_admin
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    // enregistrer le token dans la base de données
    const db = new sqlite3.Database("./database.db");
    db.run(
        `UPDATE personne SET token = ?, token_expiration = datetime('now', '+7 days') WHERE discord_id = ?`,
        [internalToken, saved.discord_id],
        (err) => {
            if (err) console.error("Erreur enregistrement token :", err);
        }
    );

    // poser le cookie
    res.cookie("auth", internalToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.redirect("http://localhost:5173/");
});


// Route pour initier la connexion Discord
router.get('/connexion', (req, res) => {
    const discordAuthUrl = `${process.env.URL_DISCORD}/authorize?client_id=${process.env.CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.REDIRECT_URI)}&response_type=code&scope=identify`;
    res.redirect(discordAuthUrl);
});


// Route pour initier la connexion Discord (version bis), renvoie juste l'URL
router.get('/connexion/bis', (req, res) => {
    const discordAuthUrl = `${process.env.URL_DISCORD}/authorize?client_id=${process.env.CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.REDIRECT_URI)}&response_type=code&scope=identify`;
    res.send(discordAuthUrl);
});

module.exports = router;
