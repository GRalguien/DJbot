const { REST, Routes, SlashCommandBuilder } = require("discord.js");
require("dotenv").config();

const commands = [
  new SlashCommandBuilder()
    .setName("play")
    .setDescription("Reproduce la lista seleccionada de DJbot en tu canal de voz")
].map((cmd) => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("Registrando comando /play...");
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );
    console.log("Comando /play registrado correctamente.");
  } catch (error) {
    console.error("Error registrando comandos:", error);
  }
})();
