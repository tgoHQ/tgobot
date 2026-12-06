import {
	ActionRowBuilder,
	type ButtonBuilder,
	ContainerBuilder,
	FileBuilder,
	MediaGalleryBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
} from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

type TopLevelComponent =
	| ActionRowBuilder<ButtonBuilder>
	| ContainerBuilder
	| FileBuilder
	| MediaGalleryBuilder
	| SectionBuilder
	| SeparatorBuilder
	| TextDisplayBuilder;

const topLevelTypes = [
	ActionRowBuilder,
	ContainerBuilder,
	FileBuilder,
	MediaGalleryBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
];

function isTopLevel(
	child: JSX.Element,
): child is JSX.Element & TopLevelComponent {
	return topLevelTypes.some((type) => child instanceof type);
}

/**
 * JSX elements as a message's `components`, e.g. `components: fromJsx(<Container>…</Container>)`.
 * JSX types every element as `JSX.Element`, so this checks each can sit at the top level of a message
 */
export function fromJsx(...children: Children[]) {
	return childrenOf<TopLevelComponent>("fromJsx", children, isTopLevel);
}
