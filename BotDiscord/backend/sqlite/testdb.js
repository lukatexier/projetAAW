const db = require('./db');

db.all("SELECT * FROM personne", (err, rows) => {
    if (err) return console.error(err);
    console.log(rows);
});
