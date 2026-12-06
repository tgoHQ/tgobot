import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";

import { buildMetUsersInfo } from "#features/met-irl/metUsersInfo";

export class MetUsersInfoButtonHandler extends InteractionHandler {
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
		if (interaction.customId !== "met-users-info") return this.none();
		return this.some();
	}

	public async run(interaction: ButtonInteraction) {
		return interaction.reply({
			components: await buildMetUsersInfo(),
			flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
			allowedMentions: {},
		});
	}
}
