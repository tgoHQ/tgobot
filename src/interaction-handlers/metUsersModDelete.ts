import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";
import { deleteMetUser } from "#lib/metUsers/metUsers";
import { buildDeletedMetUserModMessage } from "#lib/metUsers/metUsersNotify";
import { Emoji } from "#util/emoji";

export class MetUsersModDeleteButtonHandler extends InteractionHandler {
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
		const [prefix, metUserId] = interaction.customId.split(":");
		if (prefix !== "met-users-mod-delete") return this.none();
		return this.some(Number(metUserId));
	}

	public async run(interaction: ButtonInteraction, metUserId: number) {
		const metUser = await deleteMetUser(metUserId);

		if (!metUser) {
			return interaction.reply({
				content: `${Emoji.False} This record was already removed.`,
				flags: MessageFlags.Ephemeral,
			});
		}

		return interaction.update({
			components: buildDeletedMetUserModMessage(metUser, interaction.user),
			allowedMentions: {},
		});
	}
}
