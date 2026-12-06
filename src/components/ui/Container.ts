import { ContainerBuilder, type ContainerComponentBuilder } from "discord.js";

type ContainerProps = {
	/** RGB color of the bar along the left edge, from 0x000000 to 0xffffff */
	accentColor?: number;
	/** blurs the container until clicked */
	spoiler?: boolean;
};

/** a card grouping its children: Text, Section, ButtonRow, Separator, media galleries, and files */
export function Container(
	{ accentColor, spoiler }: ContainerProps,
	...children: ContainerComponentBuilder[]
) {
	return new ContainerBuilder({
		accent_color: accentColor,
		spoiler,
	}).spliceComponents(0, 0, children);
}
