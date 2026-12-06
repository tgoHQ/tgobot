import { UserError } from "@sapphire/framework";
import { type BaseInteraction, MessageFlags } from "discord.js";

import { ErrorMessage } from "#components/ErrorMessage";
import { fromJsx } from "#components/fromJsx";

/**
 * Responds to an interaction whose handler threw. A `UserError` shows its message as-is; any other error
 * shows a generic failure, since its message is meant for the logs.
 * A deferred response is edited in place, so it keeps the visibility the handler chose; otherwise the
 * error is visible only to the user.
 */
export async function replyWithError(
	interaction: BaseInteraction,
	error: unknown,
) {
	if (!interaction.isRepliable()) return;

	const message =
		error instanceof UserError
			? error.message
			: "Internal server error.";
	const components = fromJsx(<ErrorMessage message={message} />);

	if (interaction.deferred && !interaction.replied) {
		await interaction.editReply({
			components,
			flags: MessageFlags.IsComponentsV2,
		});
		return;
	}

	const options = {
		components,
		flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral] as const,
	};

	if (interaction.replied) {
		await interaction.followUp(options);
	} else {
		await interaction.reply(options);
	}
}
