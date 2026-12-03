import { Command } from "@sapphire/framework";
import { ApplicationCommandType, MessageFlags } from "discord.js";
import { buildPublicVouchList } from "#lib/vouch/vouchList";

export class VouchCheckContextCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}

	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerContextMenuCommand((builder) =>
			builder.setName("Check Vouches").setType(ApplicationCommandType.User),
		);
	}

	public override async contextMenuRun(
		interaction: Command.ContextMenuCommandInteraction,
	) {
		if (!interaction.isUserContextMenuCommand()) return;

		return interaction.reply({
			components: await buildPublicVouchList(interaction.targetUser, {
				infoButton: true,
			}),
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
