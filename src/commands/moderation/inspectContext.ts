import { Command } from "@sapphire/framework";
import {
	ApplicationCommandType,
	PermissionFlagsBits,
	MessageFlags,
} from "discord.js";

import { userInspectComponents } from "#features/moderation/inspect";

export class UserInspectContextCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerContextMenuCommand((builder) => {
			builder
				.setName("Inspect User")
				.setType(ApplicationCommandType.User)
				.setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);
		});
	}

	public override async contextMenuRun(
		interaction: Command.ContextMenuCommandInteraction,
	) {
		if (!interaction.isUserContextMenuCommand()) return;

		await interaction.deferReply();

		await interaction.editReply({
			flags: MessageFlags.IsComponentsV2,
			components: await userInspectComponents(interaction.targetUser),
			allowedMentions: {},
		});
	}
}
