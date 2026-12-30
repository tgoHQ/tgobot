import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";

import { userInspectComponents } from "#features/moderation/inspect";

/** runs inspect on a user from any button with the ID `inspect-user:<user ID>` */
export class InspectUserButtonHandler extends InteractionHandler {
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
		const [action, userId] = interaction.customId.split(":");
		if (action !== "inspect-user" || !userId) return this.none();
		return this.some(userId);
	}

	public async run(interaction: ButtonInteraction, userId: string) {
		await interaction.deferReply();

		const user = await interaction.client.users.fetch(userId);

		await interaction.editReply({
			flags: MessageFlags.IsComponentsV2,
			components: await userInspectComponents(user),
			allowedMentions: {},
		});
	}
}
