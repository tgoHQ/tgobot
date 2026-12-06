import {
	ButtonBuilder,
	SectionBuilder,
	TextDisplayBuilder,
	ThumbnailBuilder,
} from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

/** one to three Text components with a button or thumbnail beside them */
export function Section({
	accessory,
	children,
}: {
	accessory: JSX.Element;
	children: Children;
}) {
	const section = new SectionBuilder().addTextDisplayComponents(
		childrenOf(
			"Section",
			children,
			(child) => child instanceof TextDisplayBuilder,
		),
	);
	if (accessory instanceof ButtonBuilder)
		return section.setButtonAccessory(accessory);
	if (accessory instanceof ThumbnailBuilder)
		return section.setThumbnailAccessory(accessory);
	throw new Error("A Section's accessory must be a button or thumbnail");
}
