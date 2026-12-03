import {
	InteractionHandler,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import type { ButtonInteraction } from "discord.js";
import { deleteVouch } from "#lib/vouch/vouch";
import { buildVouchList } from "#lib/vouch/vouchList";

export class VouchRemoveButtonHandler extends InteractionHandler {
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
		if (prefix !== "vouch-remove") return this.none();
		return this.some(Number(vouchId));
	}

	public async run(interaction: ButtonInteraction, vouchId: number) {
		await deleteVouch(vouchId);

		return interaction.update({
			components: await buildVouchList(interaction.user.id),
		});
	}
}
