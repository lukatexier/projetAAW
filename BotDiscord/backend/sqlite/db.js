const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db', (err) => {
    if (err) return console.error(err);
    console.log("SQLite OK !");
});

module.exports = db;


