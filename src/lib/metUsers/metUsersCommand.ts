import { chatInputApplicationCommandMention } from "discord.js";

import { GUILD } from "#lib/loadDiscordObjects";

/** clickable mention of an /irl subcommand */
export async function irlCommandMention(subcommand: "record" | "check") {
	const commands = await (await GUILD()).commands.fetch();
	const irlCommand = commands.find((command) => command.name === "irl");
	if (!irlCommand) throw new Error("The /irl command is not registered");

	return chatInputApplicationCommandMention("irl", subcommand, irlCommand.id);
}
