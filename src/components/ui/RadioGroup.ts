import { RadioGroupBuilder } from "discord.js";

type RadioGroupOption = {
	/** up to 100 characters */
	label: string;
	/** up to 100 characters; what the submitted modal reports for this option */
	value: string;
	/** up to 100 characters, shown under the label */
	description?: string;
	/** whether the option is selected to start with */
	default?: boolean;
};

type RadioGroupProps = {
	/** 1 to 100 characters; identifies the answer in the submitted modal */
	customId: string;
	/** 2 to 10 */
	options: RadioGroupOption[];
	/** whether the modal can be submitted without an answer; Discord defaults to true */
	required?: boolean;
};

/** a list of 2 to 10 options where only one can be picked, used inside a Label in a modal */
export function RadioGroup({ customId, options, required }: RadioGroupProps) {
	return new RadioGroupBuilder({ custom_id: customId, options, required });
}
