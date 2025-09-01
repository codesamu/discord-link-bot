import { SlashCommandBuilder } from 'discord.js';

export const commands = [
	new SlashCommandBuilder()
		.setName('math')
		.setDescription('Get the math resources link'),
  new SlashCommandBuilder()
    .setName('physik')
    .setDescription('Get the physics resources link'),
	new SlashCommandBuilder()
		.setName('fsst')
		.setDescription('Get the FSST resources link'),
].map(command => command.toJSON());

export async function handleInteraction(interaction) {
	if (!interaction.isChatInputCommand()) return;

	switch (interaction.commandName) {
		case 'math':
			await interaction.reply('https://www.notion.so/Mathe-23862c2b0df9805ab3d3d45679af8454');
			break;
    case 'physik':
      await interaction.reply('https://www.notion.so/Physik-26162c2b0df98088bd89c7258d02fe7f?source=copy_link');
      break;
		case 'fsst':
			await interaction.reply('https://example.com/fsst');
			break;
		default:
			await interaction.reply({ content: 'Unknown command', ephemeral: true });
	}
} 
