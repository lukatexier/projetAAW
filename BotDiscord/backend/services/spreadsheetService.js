const { google } = require('googleapis');
const sheets = google.sheets('v4');
const auth = new google.auth.GoogleAuth({
  keyFile: 'credentials.json', // fichier JSON du compte de service
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

// Obtenir le client d'authentification
async function getAuthClient() {
  return await auth.getClient();
}

// ID de la feuille de calcul Google Sheets
const SPREADSHEET_ID = '1D6Y-DXBZ1_uCkmbLrgiFUSIkHSbbCIrJYMeE4z6s1lw';
// Plage des utilisateurs
const RANGE = 'Liste Étudiant!A1:B22';
// Colonnes pour les jours de la semaine (B à F)
const COLONNES = ['B', 'C', 'D', 'E', 'F'];

// Lire la liste des utilisateurs
async function lireUser() {
  
    const client = await getAuthClient();
    return await getUser(client);
}

// Obtenir les utilisateurs depuis la feuille
async function getUser(client) {
  const res = await sheets.spreadsheets.values.get({
    auth: client,
    spreadsheetId:SPREADSHEET_ID,
    range:RANGE,
  });

  var users = [];
  res.data.values.forEach(row => {

    users.push({
      name: row[0],
      id: row[1]
    });
  });


  return users;
}


// Lire l'emploi du temps d'un utilisateur
var lireEDT = async (id) => {
    const client = await getAuthClient();
    
    return await getEDT(id, client);

}

// Obtenir l'EDT depuis la feuille
var getEDT = async (id, client) => {
    
    
    var users = await getUser(client);
    var user = users.find(u => u.id == id);

    if(user != null) {
        const res = await sheets.spreadsheets.values.get({
            auth: client,
            spreadsheetId:SPREADSHEET_ID,
            range:`${user.id}-${user.name}!B2:F11`,
        });


        const resDate = await sheets.spreadsheets.values.get({ 
          auth: client, 
          spreadsheetId: SPREADSHEET_ID, 
          range: `${user.id}-${user.name}!B14`, 
        }); 

        const lastUpdate = resDate.data.values?.[0]?.[0] || null; 

        var edt = [];
        for(h = 0; h < 10; h++) {
            var row = res.data.values[h];
            if(row == null){
                for (d = 0; d < 5; d++) {
                    edt.push({
                        jour : d,
                        heure : h+8, 
                        cours : ''
                    })
                }
            }
            else {
                for (d = 0; d < 5; d++) {
                    var cell = row[d];
                    
                    edt.push({
                        jour: d,
                        heure: h+8,
                        cours: cell? cell : ''
                    });
                    
                }
            }
        }
        
        return {edt, lastUpdate};
        
    }

}

// Convertir l'EDT en valeurs pour Google Sheets
function edtToValues(edt) { 
  const NB_HEURES = 10; // 8 à 17
  const NB_JOURS = 5;

    // Initialisation tableau vide
    const values = Array.from({ length: NB_HEURES }, () =>
      Array.from({ length: NB_JOURS }, () => '')
    );

    edt.forEach(cell => {
      const h = cell.heure - 8; // 8h -> index 0
      const d = cell.jour;     // 0..4

      if (h >= 0 && h < NB_HEURES && d >= 0 && d < NB_JOURS) {
        values[h][d] = cell.cours;
      }
    });

    return values;
  }

// Convertir une heure en numéro de ligne dans Google Sheets
function heureVersLigne(heure) {
  return (heure - 8) + 2;
}

// Mettre à jour un cours dans l'emploi du temps
async function setCours(id, jour, heure, cours) {
  const client = await getAuthClient();

  const users = await getUser(client);
  const user = users.find(u => u.id == id);
  if (!user) return;6

  const colonne = COLONNES[jour];
  const ligne = heureVersLigne(heure);

  const range = `${user.id}-${user.name}!${colonne}${ligne}`;
  const rangeDate = `${user.id}-${user.name}!B14`;

  await sheets.spreadsheets.values.update({
    auth: client,
    spreadsheetId: SPREADSHEET_ID,
    range,
    valueInputOption: 'RAW',
    requestBody: {
      values: [[cours]]
    }
  });

  // Mise à jour de la date de modification 
  const now = new Date().toLocaleString("fr-FR"); 
  await sheets.spreadsheets.values.update({ 
    auth: client, 
    spreadsheetId: SPREADSHEET_ID, 
    range: rangeDate, 
    valueInputOption: 'RAW', 
    requestBody: { 
      values: [[now]] } 
});

}


// Obtenir tous les emplois du temps
async function getAllEDT() {
  const client = await getAuthClient();
  const users = await getUser(client);
  const allEDT = {};

  for (const user of users) {
    try {
      const edt = await lireEDT(user.id, client);
      allEDT[user.id] = edt;
    } catch (error) {
      console.warn(`Pas de feuille pour l'étudiant ${user.id}: ${error.message}`);
      allEDT[user.id] = null; 
    }
  }

  return allEDT;
}



module.exports = {
  lireUser,
  lireEDT,
  setCours, 
  getAllEDT
};



