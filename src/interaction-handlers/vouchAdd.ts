import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ModalSubmitInteraction } from "discord.js";
import {
	createVouch,
	getAllVouchesForUser,
	VISIBILITY_DELAY_TEXT,
} from "#lib/vouch/vouch";
import { isNegativeComment } from "#lib/vouch/commentFilter";
import { vouchCommandMention } from "#lib/vouch/vouchCommand";
import { sendVouchModMessage } from "#lib/vouch/vouchModMessage";
import { Emoji } from "#util/emoji";

export class VouchAddModalHandler extends InteractionHandler {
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
		if (interaction.customId !== "vouch-add") return this.none();
		return this.some();
	}

	public async run(interaction: ModalSubmitInteraction) {
		await interaction.deferReply({ flags: MessageFlags.Ephemeral });

		const targetUser = interaction.fields
			.getSelectedUsers("user", true)
			.first()!;
		const comment =
			interaction.fields.getTextInputValue("comment").trim() || null;

		if (targetUser.id === interaction.user.id) {
			return interaction.editReply(
				`${Emoji.False} You can't vouch for yourself.`,
			);
		}

		if (targetUser.bot) {
			return interaction.editReply(`${Emoji.False} You can't vouch for a bot.`);
		}

		const existingVouches = await getAllVouchesForUser(targetUser.id);
		if (
			existingVouches.some((vouch) => vouch.authorId === interaction.user.id)
		) {
			return interaction.editReply(
				`${Emoji.False} You've already vouched for ${targetUser}.`,
			);
		}

		if (comment && (await isNegativeComment(comment))) {
			return interaction.editReply(
				`${Emoji.False} Your comment reads as negative, so the vouch wasn't added. Vouches are only for positive experiences. If you had a bad experience with someone, please tell the mods instead.\n>>> ${comment}`,
			);
		}

		const vouch = await createVouch({
			targetUser,
			author: interaction.user,
			comment,
		});
		await sendVouchModMessage(vouch);

		return interaction.editReply(
			`${Emoji.True} You vouched for ${targetUser}. It will show publicly in ${VISIBILITY_DELAY_TEXT}. You can see or remove it at any time with ${vouchCommandMention("list")}.`,
		);
	}
}
