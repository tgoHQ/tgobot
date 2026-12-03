import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import type { ButtonInteraction, ModalBuilder } from "discord.js";
import {
	buildVouchAddModal,
	buildVouchCheckModal,
} from "#lib/vouch/vouchModals";

export class VouchOpenModalButtonHandler extends InteractionHandler {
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
			case "vouch-open-add":
				return this.some(buildVouchAddModal());
			case "vouch-open-check":
				return this.some(buildVouchCheckModal());
			default:
				return this.none();
		}
	}

	public async run(interaction: ButtonInteraction, modal: ModalBuilder) {
		return interaction.showModal(modal);
	}
}
