import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { MessageFlags, type ButtonInteraction } from "discord.js";
import { deleteVouch } from "#lib/vouch/vouch";
import { buildDeletedVouchModMessage } from "#lib/vouch/vouchModMessage";
import { Emoji } from "#util/emoji";

export class VouchModDeleteButtonHandler extends InteractionHandler {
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
		const [prefix, vouchId] = interaction.customId.split(":");
		if (prefix !== "vouch-mod-delete") return this.none();
		return this.some(Number(vouchId));
	}

	public async run(interaction: ButtonInteraction, vouchId: number) {
		const vouch = await deleteVouch(vouchId);

		if (!vouch) {
			return interaction.reply({
				content: `${Emoji.False} This vouch was already removed.`,
				flags: MessageFlags.Ephemeral,
			});
		}

		return interaction.update({
			components: buildDeletedVouchModMessage(vouch, interaction.user),
			allowedMentions: {},
		});
	}
}
