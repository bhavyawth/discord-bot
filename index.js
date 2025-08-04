import { Client, Collection, GatewayIntentBits, REST, Routes } from 'discord.js';
import { DISCORD_TOKEN, CLIENT_ID } from './config/index.js';
import * as suggestCommand from './commands/suggest.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();
client.commands.set(suggestCommand.data.name, suggestCommand);

client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command.execute(interaction);
  } catch (err) {
    console.error("❌ Error executing command:", err);
    await interaction.reply({ content: 'There was an error.', ephemeral: true });
  }
});

client.login(DISCORD_TOKEN);

// Register slash commands
const rest = new REST({ version: '10' }).setToken(DISCORD_TOKEN);

(async () => {
  try {
    await rest.put(Routes.applicationCommands(CLIENT_ID), {
      body: [suggestCommand.data.toJSON()],
    });
    console.log('✅ Slash commands registered.');
  } catch (err) {
    console.error('❌ Failed to register slash commands:', err);
  }
})();
