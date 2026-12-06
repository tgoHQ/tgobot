import { TextDisplayBuilder } from "discord.js";

import { removeTabs } from "#util/removeTabs";

/**
 * a TextDisplay component; indentation from template literals is removed.
 * JSX joins plain text onto one line, so write multi-line markdown as {`…`}
 */
export function Text({ children }: { children: string | string[] }) {
	const content = [children].flat().join("");
	return new TextDisplayBuilder({ content: removeTabs(content).trim() });
}
