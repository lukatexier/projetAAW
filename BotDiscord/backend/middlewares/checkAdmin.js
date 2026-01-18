const sqlite3 = require("sqlite3").verbose();
const db = require('../sqlite/db');


// Middleware pour vérifier si l'utilisateur est admin
function checkAdmin(req, res, next) {
  const discordId = req.user.discord_id;

  db.get(
    "SELECT * FROM admin WHERE discord_id = ?",
    [discordId],
    (err, row) => {
      if (err) {
        console.error("Erreur SQLite :", err);
        return res.status(500).json({ error: "Erreur serveur" });
      }

      req.isAdmin = !!row; 
      next();
    }
  );
}

module.exports = checkAdmin;

