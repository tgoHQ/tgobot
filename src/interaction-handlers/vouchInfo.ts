import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";
import { buildVouchInfo } from "#lib/vouch/vouchInfo";

export class VouchInfoButtonHandler extends InteractionHandler {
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
		if (interaction.customId !== "vouch-info") return this.none();
		return this.some();
	}

	public async run(interaction: ButtonInteraction) {
		return interaction.reply({
			components: [buildVouchInfo()],
			flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
		});
	}
}
