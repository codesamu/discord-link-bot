import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { commands } from './commands.js';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID; // Application (bot) ID
const guildId = process.env.GUILD_ID; // Target server ID for faster dev

if (!token || !clientId || !guildId) {
	console.error('Missing DISCORD_TOKEN, CLIENT_ID, or GUILD_ID in environment');
	process.exit(1);
}

const rest = new REST({ version: '10' }).setToken(token);

async function main() {
	try {
		console.log(`Registering ${commands.length} application (/) commands to guild ${guildId}...`);
		await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
		console.log('Successfully registered commands.');
	} catch (error) {
		console.error('Failed to register commands:', error);
		process.exit(1);
	}
}

main(); 