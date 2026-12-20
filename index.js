const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const comandos = [
  new SlashCommandBuilder()
    .setName('orion')
    .setDescription('Mostra informações do ORION E-SPORTS'),

  new SlashCommandBuilder()
    .setName('sala')
    .setDescription('Cria uma sala privada de partida'),

  new SlashCommandBuilder()
    .setName('regras')
    .setDescription('Mostra as regras do servidor')
];

client.once('ready', () => {
  console.log(`ORION ONLINE: ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'orion') {
    await interaction.reply('🦜 **ORION E-SPORTS** está funcionando!');
  }

  if (interaction.commandName === 'regras') {
    await interaction.reply('📜 Respeite os jogadores, cumpra os horários e siga as regras da organização.');
  }

  if (interaction.commandName === 'sala') {
    await interaction.reply('🎮 Solicitação de sala recebida! A equipe ORION vai organizar sua partida.');
  }
});

client.login(process.env.DISCORD_TOKEN);
