import { ModalBuilder, TextInputStyle } from "discord.js";
import { VISIBILITY_DELAY_TEXT } from "#lib/vouch/vouch";

export function buildVouchAddModal() {
	return new ModalBuilder()
		.setCustomId("vouch-add")
		.setTitle("Vouch for someone you met up with")
		.addTextDisplayComponents((text) =>
			text.setContent(
				`The meetups vouching system is a way to add your own 'seal of approval' after meeting up with a server member in person.\n\nBy "vouching" for someone, you let others know that you met up with this person and had a positive experience. \n\nNewly created vouches stay hidden for ${VISIBILITY_DELAY_TEXT} before they show up publicly, and you can remove yours at any time.`,
			),
		)
		.addLabelComponents(
			(label) =>
				label
					.setLabel("Who are you vouching for?")
					.setDescription(
						"Only add a vouch for someone you physically met up with.",
					)
					.setUserSelectMenuComponent((select) =>
						select.setCustomId("user").setRequired(true),
					),
			(label) =>
				label
					.setLabel("Comment")
					.setDescription("What did you do together? (optional)")
					.setTextInputComponent((input) =>
						input
							.setCustomId("comment")
							.setStyle(TextInputStyle.Paragraph)
							.setMaxLength(150)
							.setRequired(false),
					),
		);
}

export function buildVouchCheckModal() {
	return new ModalBuilder()
		.setCustomId("vouch-check")
		.setTitle("Check someone's vouches")
		.addLabelComponents((label) =>
			label
				.setLabel("Whose vouches do you want to see?")
				.setUserSelectMenuComponent((select) =>
					select.setCustomId("user").setRequired(true),
				),
		);
}
