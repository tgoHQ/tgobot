import {
	ButtonBuilder,
	ButtonStyle,
	type ComponentEmojiResolvable,
} from "discord.js";

/**
 * what every button shows: a label (up to 80 characters), an emoji, or both.
 * `emoji` takes a unicode emoji or a custom one like `<:name:id>`
 */
type ButtonContent = { disabled?: boolean } & (
	| { label: string; emoji?: ComponentEmojiResolvable }
	| { label?: string; emoji: ComponentEmojiResolvable }
);

const styles = {
	primary: ButtonStyle.Primary,
	secondary: ButtonStyle.Secondary,
	success: ButtonStyle.Success,
	danger: ButtonStyle.Danger,
} as const;

type ButtonProps = ButtonContent & {
	/** 1 to 100 characters; identifies the button to its interaction handler */
	customId: string;
	/** defaults to secondary; Discord requires a style, so this is our default rather than Discord's */
	style?: keyof typeof styles;
};

/** a button that sends an interaction to the bot */
export function Button({
	customId,
	style = "secondary",
	label,
	emoji,
	disabled,
}: ButtonProps) {
	return new ButtonBuilder({
		style: styles[style],
		custom_id: customId,
		label,
		emoji,
		disabled,
	});
}

type ButtonLinkProps = ButtonContent & {
	/** up to 512 characters */
	url: string;
};

/** a button that opens a URL; it never reaches the bot */
export function ButtonLink({ url, label, emoji, disabled }: ButtonLinkProps) {
	return new ButtonBuilder({
		style: ButtonStyle.Link,
		url,
		label,
		emoji,
		disabled,
	});
}
