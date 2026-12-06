import {
	type ComponentEmojiResolvable,
	StringSelectMenuBuilder,
} from "discord.js";

type StringSelectOption = {
	/** up to 100 characters */
	label: string;
	/** up to 100 characters; what the submitted modal reports for this option */
	value: string;
	/** up to 100 characters, shown under the label */
	description?: string;
	/** a unicode emoji or a custom one like `<:name:id>` */
	emoji?: ComponentEmojiResolvable;
	/** whether the option is selected to start with */
	default?: boolean;
};

type StringSelectProps = {
	/** 1 to 100 characters; identifies the answer in the submitted modal */
	customId: string;
	/** 1 to 25 */
	options: StringSelectOption[];
	/** shown when nothing is selected, up to 150 characters */
	placeholder?: string;
	/** Discord defaults to 1; at least 1 unless `required` is false */
	minValues?: number;
	/** Discord defaults to 1, up to 25 */
	maxValues?: number;
	/** whether the modal can be submitted without an answer; Discord defaults to true */
	required?: boolean;
};

/** a dropdown of up to 25 options, used inside a Label in a modal */
export function StringSelect({
	customId,
	options,
	placeholder,
	minValues,
	maxValues,
	required,
}: StringSelectProps) {
	// addOptions turns string emojis into the object form Discord takes
	return new StringSelectMenuBuilder({
		custom_id: customId,
		placeholder,
		min_values: minValues,
		max_values: maxValues,
		required,
	}).addOptions(options);
}
