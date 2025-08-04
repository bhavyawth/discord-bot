import { SlashCommandBuilder } from 'discord.js';
import { fetchMovies } from '../utils/fetchMovies.js';

export const data = new SlashCommandBuilder()
  .setName('suggest')
  .setDescription('Get movie suggestions')
  .addStringOption(option =>
    option.setName('genre').setDescription('Movie genre (e.g. 28 for Action)').setRequired(false))
  .addStringOption(option =>
    option.setName('region').setDescription('Country code (e.g. US, IN)').setRequired(false))
  .addStringOption(option =>
    option.setName('year').setDescription('Release year').setRequired(false));

export async function execute(interaction) {
  await interaction.deferReply();

  const genre = interaction.options.getString('genre') || '';
  const region = interaction.options.getString('region') || 'US';
  const year = interaction.options.getString('year') || '';

  const suggestions = await fetchMovies({ genre, region, year });
  await interaction.editReply(suggestions.join('\n'));
}
