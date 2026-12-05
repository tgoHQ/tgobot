import { ContainerBuilder, SeparatorSpacingSize } from "discord.js";

import { removeTabs } from "#util/removeTabs";

export function InfoSection({
	heading,
	body,
	accentColor,
}: {
	heading: string;
	body: string;
	accentColor?: number;
}) {
	const container = new ContainerBuilder()
		.addTextDisplayComponents((text) => text.setContent(`## ${heading}`))
		.addSeparatorComponents((separator) =>
			separator.setSpacing(SeparatorSpacingSize.Large),
		)
		.addTextDisplayComponents((text) =>
			text.setContent(removeTabs(body).trim()),
		);
	return accentColor === undefined
		? container
		: container.setAccentColor(accentColor);
}
