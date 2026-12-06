import { ActionRowBuilder, type ButtonBuilder } from "discord.js";

/** a row of up to 5 buttons */
export function ButtonRow(...buttons: ButtonBuilder[]) {
	return new ActionRowBuilder<ButtonBuilder>().addComponents(buttons);
}
