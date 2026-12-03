import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ModalSubmitInteraction } from "discord.js";
import { buildPublicVouchList } from "#lib/vouch/vouchList";

export class VouchCheckModalHandler extends InteractionHandler {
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
		if (interaction.customId !== "vouch-check") return this.none();
		return this.some();
	}

	public async run(interaction: ModalSubmitInteraction) {
		const user = interaction.fields.getSelectedUsers("user", true).first()!;

		return interaction.reply({
			components: await buildPublicVouchList(user, { infoButton: true }),
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
