const db = require('./db');
const crypto = require('crypto');

function generateToken() {
    return crypto.randomBytes(32).toString('hex');
}

async function saveUser(discordId, username) {
    const token = generateToken();
    const expiration = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const isAdmin = discordId === process.env.ADMIN_DISCORD_ID ? 1 : 0;

    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO personne (discord_id, username, token, token_expiration, admin)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(discord_id) DO UPDATE SET
                username = excluded.username,
                token = excluded.token,
                token_expiration = excluded.token_expiration,
                admin = excluded.admin
        `;

        db.run(query, [discordId, username, token, expiration, isAdmin], function (err) {
            if (err) return reject(err);

            resolve({
                discord_id: discordId,
                username,
                token,
                token_expiration: expiration,
                admin: isAdmin
            });
        });
    });
}


module.exports = { saveUser };
