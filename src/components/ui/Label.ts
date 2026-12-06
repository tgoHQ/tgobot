import {
	LabelBuilder,
	RadioGroupBuilder,
	StringSelectMenuBuilder,
	TextInputBuilder,
	UserSelectMenuBuilder,
} from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

type LabelInput =
	| RadioGroupBuilder
	| StringSelectMenuBuilder
	| TextInputBuilder
	| UserSelectMenuBuilder;

const inputTypes = [
	RadioGroupBuilder,
	StringSelectMenuBuilder,
	TextInputBuilder,
	UserSelectMenuBuilder,
];

function isLabelInput(child: JSX.Element): child is JSX.Element & LabelInput {
	return inputTypes.some((type) => child instanceof type);
}

type LabelProps = {
	/** up to 45 characters */
	label: string;
	/** up to 100 characters; shown above or below the input depending on the platform */
	description?: string;
	/** exactly one input: TextInput, StringSelect, RadioGroup, or UserSelect */
	children: Children;
};

/** a modal question: label text with one input under it */
export function Label({ label, description, children }: LabelProps) {
	const inputs = childrenOf<LabelInput>("Label", children, isLabelInput);
	const [input] = inputs;
	if (!input || inputs.length > 1)
		throw new Error("A Label must contain exactly one input");

	const labelBuilder = new LabelBuilder({ label, description });
	if (input instanceof RadioGroupBuilder)
		return labelBuilder.setRadioGroupComponent(input);
	if (input instanceof StringSelectMenuBuilder)
		return labelBuilder.setStringSelectMenuComponent(input);
	if (input instanceof TextInputBuilder)
		return labelBuilder.setTextInputComponent(input);
	return labelBuilder.setUserSelectMenuComponent(input);
}
