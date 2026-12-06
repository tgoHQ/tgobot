import { Command } from "@sapphire/framework";
import { ApplicationCommandType, MessageFlags } from "discord.js";

import { buildMetUsersList } from "#features/met-irl/metUsersList";

export class MetUsersContextCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}

	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerContextMenuCommand((builder) =>
			builder.setName("Check Met IRL").setType(ApplicationCommandType.User),
		);
	}

	public override async contextMenuRun(
		interaction: Command.ContextMenuCommandInteraction,
	) {
		if (!interaction.isUserContextMenuCommand()) return;

		return interaction.reply({
			components: await buildMetUsersList(interaction.targetUser, {
				infoButton: true,
			}),
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
