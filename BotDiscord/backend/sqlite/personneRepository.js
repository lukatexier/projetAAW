const db = require('./db');

// Sauvegarde ou mise à jour d'un utilisateur Discord
async function saveUser(discordId, username) {

    // Vérifier si l'utilisateur est admin
    const adminRow = await db.get(
        "SELECT 1 FROM admin WHERE discord_id = ?",
        [discordId]
    );

    const isAdmin = !!adminRow;

    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO personne (discord_id, username)
            VALUES (?, ?)
            ON CONFLICT(discord_id) DO UPDATE SET
                username = excluded.username
        `;

        db.run(query, [discordId, username], function (err) {
            if (err) return reject(err);

            resolve({
                discord_id: discordId,
                username,
                is_admin: isAdmin
            });
        });
    });
}

module.exports = { saveUser };
