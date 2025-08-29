# Discord Slash Command Bot

A minimal Discord bot using slash commands `/math` and `/fsst`.

## Prerequisites
- Node.js 18+
- A Discord account

## Setup
1. Create a new application:
   - Go to the Discord Developer Portal → Applications → New Application.
   - Note the Application ID (Client ID).
2. Add a bot user:
   - In your application → Bot → Add Bot.
   - Copy the Bot Token (you can regenerate it if needed).
3. Configure environment variables:
   - Create a file named `.env` in the project root with:
     ```
     DISCORD_TOKEN=YOUR_BOT_TOKEN
     CLIENT_ID=YOUR_APPLICATION_ID
     GUILD_ID=YOUR_SERVER_ID
     ```
   - To get `GUILD_ID`, right-click your server in Discord (enable Developer Mode in Settings → Advanced) and copy ID.

## Install
```bash
npm install
```

## Register slash commands (guild)
Guild registration is instant (good for testing):
```bash
npm run deploy:commands
```

## Invite the bot to your server
Use this URL template. Replace CLIENT_ID with your actual application ID:
```
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&scope=bot%20applications.commands&permissions=0
```
- Scope includes `applications.commands` for slash commands and `bot` for joining servers.
- `permissions=0` asks for no privileged permissions. Adjust if needed.

## Run the bot
```bash
npm start
```
You should see a login message in the terminal. In your server, type `/math` or `/fsst`.

## Customize links
Edit `src/commands.js` to change the URLs sent by `/math` and `/fsst`. 