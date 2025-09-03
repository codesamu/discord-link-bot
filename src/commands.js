import { SlashCommandBuilder } from 'discord.js';

const commandMeta = [
	{ name: 'math', description: 'Get the math resources link' },
	{ name: 'fsst', description: 'Get the FSST resources link' },
	{ name: 'help', description: 'Show available commands' },
];

export const commands = [
	new SlashCommandBuilder().setName('math').setDescription('Get the math resources link'),
	new SlashCommandBuilder().setName('fsst').setDescription('Get the FSST resources link'),
	new SlashCommandBuilder().setName('help').setDescription('Show available commands'),
].map(command => command.toJSON());

export async function handleInteraction(interaction) {
	if (!interaction.isChatInputCommand()) return;

	switch (interaction.commandName) {
		case 'math':
			await interaction.reply('Here is the math link: https://example.com/math');
			break;
		case 'fsst':
			await interaction.reply('Here is the FSST link: https://example.com/fsst');
			break;
		case 'help': {
			const text = commandMeta
				.map(c => `/${c.name} — ${c.description}`)
				.join('\n');
			await interaction.reply({ content: text, ephemeral: true });
			break;
		}
		default:
			await interaction.reply({ content: 'Unknown command', ephemeral: true });
	}
} 
