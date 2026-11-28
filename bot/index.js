const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once("ready", () => {
  console.log(`DJbot conectado como ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "play") {
    const voiceChannel = interaction.member?.voice?.channel;

    if (!voiceChannel) {
      await interaction.reply({
        content: "Entra primero a un canal de voz para usar `/play` con **DJbot**.",
        ephemeral: true
      });
      return;
    }

    await interaction.reply(
      `Listo: **DJbot** ha recibido \`/play\` en el canal **${voiceChannel.name}**.`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
