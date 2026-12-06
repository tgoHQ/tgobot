import { Command } from "@sapphire/framework";

import {
	buildCheckMetUsersModal,
	buildRecordMetUserModal,
} from "#features/met-irl/metUsersModals";

export class MetUsersCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}

	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) =>
			builder
				.setName("irl")
				.setDescription("Record and check who members have met IRL")
				.addSubcommand((sub) =>
					sub
						.setName("record")
						.setDescription("Record a server member you've met IRL"),
				)
				.addSubcommand((sub) =>
					sub.setName("check").setDescription("See who someone has met IRL"),
				),
		);
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const subcommand = interaction.options.getSubcommand(true);

		switch (subcommand) {
			case "record":
				return interaction.showModal(buildRecordMetUserModal());
			case "check":
				return interaction.showModal(
					buildCheckMetUsersModal(interaction.user.id),
				);
			default:
				throw new Error(`Unknown subcommand: ${subcommand}`);
		}
	}
}
