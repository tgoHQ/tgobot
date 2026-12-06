import { TextDisplayBuilder } from "discord.js";

import { removeTabs } from "#util/removeTabs";

/** a TextDisplay component; indentation from template literals is removed */
export function Text(content: string) {
	return new TextDisplayBuilder().setContent(removeTabs(content).trim());
}
