import { Command } from "@sapphire/framework";
import { PermissionFlagsBits } from "discord.js";

import { Emoji } from "#config/emoji";
import { deleteMetUser } from "#features/met-irl/metUsers";

export class DelIrlCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}

	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) =>
			builder
				.setName("delirl")
				.setDescription("Delete a Met IRL record")
				.addIntegerOption((option) =>
					option
						.setName("id")
						.setDescription("The ID of the record to delete")
						.setRequired(true),
				)
				.setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
		);
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const id = interaction.options.getInteger("id", true);
		const metUser = await deleteMetUser(id);

		if (!metUser) {
			return interaction.reply({
				content: `${Emoji.False} No Met IRL record found with ID \`${id}\`.`,
			});
		}

		return interaction.reply({
			content: `${Emoji.Delete} Deleted Met IRL record \`${metUser.id}\`: <@${metUser.recorderId}> recorded meeting <@${metUser.metUserId}> IRL.`,
			allowedMentions: {},
		});
	}
}
