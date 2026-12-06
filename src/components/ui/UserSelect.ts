import { SelectMenuDefaultValueType, UserSelectMenuBuilder } from "discord.js";

type UserSelectProps = {
	/** 1 to 100 characters; identifies the answer in the submitted modal */
	customId: string;
	/** shown when nothing is selected, up to 150 characters */
	placeholder?: string;
	/** IDs of the users selected to start with */
	defaultUsers?: string[];
	/** Discord defaults to 1; at least 1 unless `required` is false */
	minValues?: number;
	/** Discord defaults to 1, up to 25 */
	maxValues?: number;
	/** whether the modal can be submitted without an answer; Discord defaults to true */
	required?: boolean;
};

/** a menu for picking server members, used inside a Label in a modal */
export function UserSelect({
	customId,
	placeholder,
	defaultUsers,
	minValues,
	maxValues,
	required,
}: UserSelectProps) {
	return new UserSelectMenuBuilder({
		custom_id: customId,
		placeholder,
		default_values: defaultUsers?.map((id) => ({
			id,
			type: SelectMenuDefaultValueType.User,
		})),
		min_values: minValues,
		max_values: maxValues,
		required,
	});
}
