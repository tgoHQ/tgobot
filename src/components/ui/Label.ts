import { LabelBuilder, UserSelectMenuBuilder } from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

type LabelInput = UserSelectMenuBuilder;

function isLabelInput(child: JSX.Element): child is JSX.Element & LabelInput {
	return child instanceof UserSelectMenuBuilder;
}

type LabelProps = {
	/** up to 45 characters */
	label: string;
	/** up to 100 characters; shown above or below the input depending on the platform */
	description?: string;
	/** exactly one input, such as UserSelect */
	children: Children;
};

/** a modal question: label text with one input under it */
export function Label({ label, description, children }: LabelProps) {
	const inputs = childrenOf<LabelInput>("Label", children, isLabelInput);
	const [input] = inputs;
	if (!input || inputs.length > 1)
		throw new Error("A Label must contain exactly one input");
	return new LabelBuilder({ label, description }).setUserSelectMenuComponent(
		input,
	);
}
