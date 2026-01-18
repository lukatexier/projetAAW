const { REST, Routes, SlashCommandBuilder, Client, GatewayIntentBits } = require('discord.js');
const {config} = require("./config");
const {lireEDT, setCours} = require("./spreadsheet/spreadsheetService");
// Construct and prepare an instance of the REST module
// for interacting with the Discord API

const commands = [
  // Ping command
  new SlashCommandBuilder()
    .setName('hmt_ping')
    .setDescription('Renvoie Pong!'),
  // Emploi du temps command
  new SlashCommandBuilder()
    .setName('hmt_edt')
    .setDescription('mon edt'),
  // Effacer un créneau command
  new SlashCommandBuilder()
    .setName('hmt_effacer')
    .setDescription('Efface un créneau dans l\'emploi du temps')
    .addIntegerOption(option=>
      option
      .setName(`jour`)
      .setDescription(`jour de la semaine`)
      .setRequired(true)
      .addChoices(
        {name:'Lundi',value:0},
        {name:'Mardi',value:1},
        {name:'Mercredi',value:2},
        {name:'Jeudi',value:3},
        {name:'Vendredi',value:4},
      )
    )


    .addIntegerOption(option=>
      option
      .setName(`heure`)
      .setDescription(`heure de la journée`)
      .setRequired(true)
      .addChoices(
        {name:'8h',value:8},
        {name:'9h',value:9},
        {name:'10h',value:10},
        {name:'11h',value:11},
        {name:'12h',value:12},
        {name:'13h',value:13},
        {name:'14h',value:14},
        {name:'15h',value:15},
        {name:'16h',value:16},
        {name:'17h',value:17}
      )
    ),
  // Enregistrer un créneau command
  new SlashCommandBuilder()
    .setName('hmt_enregitre')
    .setDescription("Enregistre une valeur dans l'emploi du temps")
    .addIntegerOption(option=>
      option
      .setName(`jour`)
      .setDescription(`jour de la semaine`)
      .setRequired(true)
      .addChoices(
        {name:'Lundi',value:0},
        {name:'Mardi',value:1},
        {name:'Mercredi',value:2},
        {name:'Jeudi',value:3},
        {name:'Vendredi',value:4},
      )
    )


    .addIntegerOption(option=>
      option
      .setName(`heure`)
      .setDescription(`heure de la journée`)
      .setRequired(true)
      .addChoices(
        {name:'8h',value:8},
        {name:'9h',value:9},
        {name:'10h',value:10},
        {name:'11h',value:11},
        {name:'12h',value:12},
        {name:'13h',value:13},
        {name:'14h',value:14},
        {name:'15h',value:15},
        {name:'16h',value:16},
        {name:'17h',value:17}
      )
    )
    .addStringOption(option=>
      option
      .setName(`matière`)
      .setDescription(`indiquez la matière`)
      .setRequired(true)
    )
].map(command => command.toJSON());

// Déploiement des slash commands
const rest = new REST({ version: '10' }).setToken(config.TOKEN);

(async () => {
  try {
    console.log('Déploiement des slash commands...');

      await rest.put(
      Routes.applicationCommands(config.CLIENT_ID),
      { body: commands }
    );

    console.log('Slash commands déployées');
  } catch (error) {
    console.error(error);
  }
})();

// Création du client Discord
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// Événement déclenché lorsque le bot est prêt
client.once('clientReady', () => {
  console.log(` Connecté en tant que ${client.user.tag}`);
});

// Gestion des interactions
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'hmt_ping') {
    console.log(interaction.user.id);
    await interaction.reply(`Pong ! ${interaction.user.id}`);
  }
  if (interaction.commandName === 'hmt_edt') {
   var edt = await lireEDT(interaction.user.id);
    console.log("edt",edt);
    var days = ['Lundi','Mardi','Mercredi','Jeudi','Vendredi'];
    edt= edt.filter(line=>line.cours.length>0);
    var response = "Voici ton emploi du temps:\n";
    for (jour=0; jour<5; jour++) {
        for(heure=8; heure<18; heure++) {
            var cell = edt.find(c => c.jour == jour && c.heure == heure);
            if(cell != null) {
                response += `${days[jour]}\t${heure}h\t${cell.cours}\n`;
            }
        }
    }


    await interaction.reply(response);
  }
  if (interaction.commandName === 'hmt_enregitre') {
    
    await setCours(interaction.user.id, interaction.options.getInteger('jour'), interaction.options.getInteger('heure'), interaction.options.getString('matière'));
    await interaction.reply(`enregistrement terminé`);
  }

  if (interaction.commandName === 'hmt_effacer') {
    
    await setCours(interaction.user.id, interaction.options.getInteger('jour'), interaction.options.getInteger('heure'), '');
    await interaction.reply(`créneau effacé`);
  }
});

client.login(config.DISCORD_TOKEN);

