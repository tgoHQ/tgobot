import {
	ActionRowBuilder,
	ContainerBuilder,
	FileBuilder,
	MediaGalleryBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
	type ContainerComponentBuilder,
} from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

const childTypes = [
	ActionRowBuilder,
	FileBuilder,
	MediaGalleryBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
];

function isContainerChild(
	child: JSX.Element,
): child is JSX.Element & ContainerComponentBuilder {
	return childTypes.some((type) => child instanceof type);
}

type ContainerProps = {
	/** RGB color of the bar along the left edge, from 0x000000 to 0xffffff */
	accentColor?: number;
	/** blurs the container until clicked */
	spoiler?: boolean;
	children: Children;
};

/** a card grouping its children: Text, Section, ButtonRow, Separator, media galleries, and files */
export function Container({ accentColor, spoiler, children }: ContainerProps) {
	return new ContainerBuilder({
		accent_color: accentColor,
		spoiler,
	}).spliceComponents(
		0,
		0,
		childrenOf<ContainerComponentBuilder>(
			"Container",
			children,
			isContainerChild,
		),
	);
}
