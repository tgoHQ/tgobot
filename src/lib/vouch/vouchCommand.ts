import { chatInputApplicationCommandMention } from "discord.js";

const VOUCH_COMMAND_ID = "1578155027497885747";

/** clickable mention of a /vouch subcommand */
export function vouchCommandMention(subcommand: "add" | "list" | "check") {
	return chatInputApplicationCommandMention(
		"vouch",
		subcommand,
		VOUCH_COMMAND_ID,
	);
}
