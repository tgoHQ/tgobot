import { TextInputBuilder, TextInputStyle } from "discord.js";

const styles = {
	short: TextInputStyle.Short,
	paragraph: TextInputStyle.Paragraph,
} as const;

type TextInputProps = {
	/** 1 to 100 characters; identifies the answer in the submitted modal */
	customId: string;
	/** `short` is one line, `paragraph` is several; defaults to short, since Discord requires a style */
	style?: keyof typeof styles;
	/** shown when the input is empty, up to 100 characters */
	placeholder?: string;
	/** text filled in to start with, up to 4000 characters */
	value?: string;
	/** 0 to 4000 */
	minLength?: number;
	/** 1 to 4000 */
	maxLength?: number;
	/** whether the modal can be submitted without an answer; Discord defaults to true */
	required?: boolean;
};

/** a box for typing an answer, used inside a Label in a modal */
export function TextInput({
	customId,
	style = "short",
	placeholder,
	value,
	minLength,
	maxLength,
	required,
}: TextInputProps) {
	return new TextInputBuilder({
		custom_id: customId,
		style: styles[style],
		placeholder,
		value,
		min_length: minLength,
		max_length: maxLength,
		required,
	});
}
