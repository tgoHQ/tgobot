import {
	type ButtonBuilder,
	ContainerBuilder,
	SectionBuilder,
} from "discord.js";

import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";

/** a container with a heading and divider; chain the section's content onto it */
export function InfoSection({
	heading,
	accentColor,
}: {
	heading: string;
	accentColor?: number;
}) {
	const container = new ContainerBuilder()
		.addTextDisplayComponents(Text(`## ${heading}`))
		.addSeparatorComponents(Separator({ spacing: "large" }));
	return accentColor === undefined
		? container
		: container.setAccentColor(accentColor);
}

/** a text block with a link button beside it */
export function linkSection(content: string, button: ButtonBuilder) {
	return new SectionBuilder()
		.addTextDisplayComponents(Text(content))
		.setButtonAccessory(button);
}
