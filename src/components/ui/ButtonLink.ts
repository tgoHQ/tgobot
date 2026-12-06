import {
	ButtonBuilder,
	ButtonStyle,
	type ComponentEmojiResolvable,
} from "discord.js";

type ButtonLinkProps = {
	/** up to 512 characters */
	url: string;
	disabled?: boolean;
} & (
	| { label: string; emoji?: ComponentEmojiResolvable }
	| { label?: string; emoji: ComponentEmojiResolvable }
);

/**
 * a button that opens a URL; needs a label (up to 80 characters), an emoji, or both.
 * `emoji` takes a unicode emoji or a custom one like `<:name:id>`
 */
export function ButtonLink({ url, label, emoji, disabled }: ButtonLinkProps) {
	return new ButtonBuilder({
		style: ButtonStyle.Link,
		url,
		label,
		emoji,
		disabled,
	});
}
