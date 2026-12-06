import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import type { ButtonInteraction, ModalBuilder } from "discord.js";

import {
	buildCheckMetUsersModal,
	buildRecordMetUserModal,
} from "#features/met-irl/metUsersModals";

export class MetUsersOpenModalButtonHandler extends InteractionHandler {
	public constructor(
		context: InteractionHandler.LoaderContext,
		options: InteractionHandler.Options,
	) {
		super(context, {
			...options,
			interactionHandlerType: InteractionHandlerTypes.Button,
		});
	}

	public override parse(interaction: ButtonInteraction) {
		switch (interaction.customId) {
			case "met-users-open-record":
				return this.some(buildRecordMetUserModal());
			case "met-users-open-check":
				return this.some(buildCheckMetUsersModal(interaction.user.id));
			default:
				return this.none();
		}
	}

	public async run(interaction: ButtonInteraction, modal: ModalBuilder) {
		return interaction.showModal(modal);
	}
}
