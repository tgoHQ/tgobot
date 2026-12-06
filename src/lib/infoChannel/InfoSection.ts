import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	SectionBuilder,
	SeparatorSpacingSize,
	TextDisplayBuilder,
} from "discord.js";

import { removeTabs } from "#util/removeTabs";

/** a container with a heading and divider; chain the section's content onto it */
export function InfoSection({
	heading,
	accentColor,
}: {
	heading: string;
	accentColor?: number;
}) {
	const container = new ContainerBuilder()
		.addTextDisplayComponents(text(`## ${heading}`))
		.addSeparatorComponents((separator) =>
			separator.setSpacing(SeparatorSpacingSize.Large),
		);
	return accentColor === undefined
		? container
		: container.setAccentColor(accentColor);
}

/** a text block; indentation from template literals is removed */
export function text(content: string) {
	return new TextDisplayBuilder().setContent(removeTabs(content).trim());
}

export function linkButton(label: string, url: string) {
	return new ButtonBuilder()
		.setStyle(ButtonStyle.Link)
		.setLabel(label)
		.setURL(url);
}

export function linkRow(...buttons: ButtonBuilder[]) {
	return new ActionRowBuilder<ButtonBuilder>().addComponents(buttons);
}

/** a text block with a link button beside it */
export function linkSection(content: string, button: ButtonBuilder) {
	return new SectionBuilder()
		.addTextDisplayComponents(text(content))
		.setButtonAccessory(button);
}
