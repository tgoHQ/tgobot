import { Command } from "@sapphire/framework";
import { PermissionFlagsBits } from "discord.js";

import { timeout } from "#lib/moderation/actions/users/timeout";
import { parseDurationInput } from "#lib/moderation/parseDurationInput";
import { getDuration } from "#util/getDuration";

export class TimeoutCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder
				.setName("timeout")
				.setDescription("Timeouts a user.")
				.addUserOption((option) =>
					option
						.setName("user")
						.setDescription("The user to timeout")
						.setRequired(true),
				)
				.addStringOption((option) =>
					option
						.setName("duration")
						.setDescription(
							"Duration of the timeout. Accepts units and abbreviations.",
						)
						.setRequired(true),
				)
				.addStringOption((option) =>
					option
						.setName("reason")
						.setDescription("Reason for the timeout")
						.setRequired(true),
				)
				.setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		//todo if user is not a member of the server

		// Discord caps timeouts at 28 days
		const duration = parseDurationInput({
			input: interaction.options.getString("duration", true),
			min: getDuration.seconds(1),
			max: getDuration.days(28),
		});

		await interaction.deferReply();

		await interaction.editReply(
			await timeout({
				targetUser: interaction.options.getUser("user", true),
				reason: interaction.options.getString("reason", true),
				author: interaction.user,
				duration: duration,
			}),
		);
	}
}
