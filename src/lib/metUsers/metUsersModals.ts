import { ModalBuilder } from "discord.js";

export function buildRecordMetUserModal() {
	return new ModalBuilder()
		.setCustomId("met-users-record")
		.setTitle("Record someone you met IRL")
		.addTextDisplayComponents((text) =>
			text.setContent(
				"Record a server member you've met up with in person. It shows on both of your Met IRL lists, so other members can see who you've each met and ask them how it went.\n\nThe other person gets a ping letting them know. Only mods can remove a record, so make sure you really met.",
			),
		)
		.addLabelComponents((label) =>
			label
				.setLabel("Who did you meet up with?")
				.setDescription("Only record someone you physically met up with.")
				.setUserSelectMenuComponent((select) =>
					select.setCustomId("user").setRequired(true),
				),
		);
}

/** modal for picking whose Met IRL list to see, with `defaultUserId` preselected */
export function buildCheckMetUsersModal(defaultUserId: string) {
	return new ModalBuilder()
		.setCustomId("met-users-check")
		.setTitle("Check who someone has met IRL")
		.addLabelComponents((label) =>
			label
				.setLabel("Whose Met IRL list do you want to see?")
				.setUserSelectMenuComponent((select) =>
					select
						.setCustomId("user")
						.setRequired(true)
						.setDefaultUsers(defaultUserId),
				),
		);
}
