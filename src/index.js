import 'dotenv/config';
import { Client, GatewayIntentBits, Events } from 'discord.js';
import { handleInteraction } from './commands.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, c => {
	console.log(`Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
	try {
		await handleInteraction(interaction);
	} catch (error) {
		console.error('Error handling interaction', error);
		if (interaction.isRepliable()) {
			await interaction.reply({ content: 'There was an error executing this command.', ephemeral: true }).catch(() => {});
		}
	}
});

client.login(process.env.DISCORD_TOKEN); 