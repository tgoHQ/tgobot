import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ModalSubmitInteraction } from "discord.js";

import { buildMetUsersList } from "#features/met-irl/metUsersList";

export class MetUsersCheckModalHandler extends InteractionHandler {
	public constructor(
		context: InteractionHandler.LoaderContext,
		options: InteractionHandler.Options,
	) {
		super(context, {
			...options,
			interactionHandlerType: InteractionHandlerTypes.ModalSubmit,
		});
	}

	public override parse(interaction: ModalSubmitInteraction) {
		if (interaction.customId !== "met-users-check") return this.none();
		return this.some();
	}

	public async run(interaction: ModalSubmitInteraction) {
		const user = interaction.fields.getSelectedUsers("user", true).first()!;

		return interaction.reply({
			components: await buildMetUsersList(user, { infoButton: true }),
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
