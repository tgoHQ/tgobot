import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";
import { buildVouchList } from "#lib/vouch/vouchList";

export class VouchOpenListButtonHandler extends InteractionHandler {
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
		if (interaction.customId !== "vouch-open-list") return this.none();
		return this.some();
	}

	public async run(interaction: ButtonInteraction) {
		return interaction.reply({
			components: await buildVouchList(interaction.user.id),
			flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
		});
	}
}
