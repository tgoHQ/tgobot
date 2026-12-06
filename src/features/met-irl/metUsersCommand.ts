import { chatInputApplicationCommandMention } from "discord.js";

import { homeGuild } from "#util/discordObjects";

/** clickable mention of an /irl subcommand */
export async function irlCommandMention(subcommand: "record" | "check") {
	const commands = await homeGuild.commands.fetch();
	const irlCommand = commands.find((command) => command.name === "irl");
	if (!irlCommand) throw new Error("The /irl command is not registered");

	return chatInputApplicationCommandMention("irl", subcommand, irlCommand.id);
}
