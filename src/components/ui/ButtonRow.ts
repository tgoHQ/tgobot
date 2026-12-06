import { ActionRowBuilder, ButtonBuilder } from "discord.js";

import { type Children, childrenOf } from "#components/jsx-runtime";

/** a row of up to 5 buttons */
export function ButtonRow({ children }: { children: Children }) {
	const buttons = childrenOf(
		"ButtonRow",
		children,
		(child) => child instanceof ButtonBuilder,
	);
	return new ActionRowBuilder<ButtonBuilder>().addComponents(buttons);
}
