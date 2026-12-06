import {
	ButtonBuilder,
	SectionBuilder,
	type TextDisplayBuilder,
	type ThumbnailBuilder,
} from "discord.js";

/** one to three Text components with a button or thumbnail beside them */
export function Section(
	{ accessory }: { accessory: ButtonBuilder | ThumbnailBuilder },
	...children: TextDisplayBuilder[]
) {
	const section = new SectionBuilder().addTextDisplayComponents(children);
	return accessory instanceof ButtonBuilder
		? section.setButtonAccessory(accessory)
		: section.setThumbnailAccessory(accessory);
}
