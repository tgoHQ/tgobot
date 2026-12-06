import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ModalSubmitInteraction } from "discord.js";

import { Emoji } from "#config/emoji";
import {
	createMetUser,
	getMetUsers,
	getOtherUserId,
} from "#features/met-irl/metUsers";
import {
	sendMetUserModMessage,
	sendMetUserPing,
} from "#features/met-irl/metUsersNotify";

export class MetUsersRecordModalHandler extends InteractionHandler {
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
		if (interaction.customId !== "met-users-record") return this.none();
		return this.some();
	}

	public async run(interaction: ModalSubmitInteraction) {
		await interaction.deferReply({ flags: MessageFlags.Ephemeral });

		const metUser = interaction.fields.getSelectedUsers("user", true).first()!;

		if (metUser.id === interaction.user.id) {
			return interaction.editReply(
				`${Emoji.False} You can't record meeting yourself.`,
			);
		}

		if (metUser.bot) {
			return interaction.editReply(
				`${Emoji.False} You can't record meeting a bot.`,
			);
		}

		const existing = await getMetUsers(interaction.user.id);
		if (
			existing.some(
				(meetup) => getOtherUserId(meetup, interaction.user.id) === metUser.id,
			)
		) {
			return interaction.editReply(
				`${Emoji.False} You and ${metUser} are already recorded as having met.`,
			);
		}

		const meetup = await createMetUser({ recorder: interaction.user, metUser });
		await sendMetUserPing(meetup);
		await sendMetUserModMessage(meetup);

		return interaction.editReply(
			`${Emoji.True} Recorded that you met ${metUser} IRL. It now shows on both of your Met IRL lists.`,
		);
	}
}
