import type { ContainerComponentBuilder } from "discord.js";

import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";

/** a container with a heading and divider above its children */
export function InfoSection(
	{ heading, accentColor }: { heading: string; accentColor?: number },
	...children: ContainerComponentBuilder[]
) {
	return Container(
		{ accentColor },
		Text(`## ${heading}`),
		Separator({ spacing: "large" }),
		...children,
	);
}
