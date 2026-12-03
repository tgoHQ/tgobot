import { Command } from "@sapphire/framework";
import { MessageFlags } from "discord.js";
import {
	buildVouchAddModal,
	buildVouchCheckModal,
} from "#lib/vouch/vouchModals";
import { buildVouchList } from "#lib/vouch/vouchList";

export class VouchCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}

	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) =>
			builder
				.setName("vouch")
				.setDescription("Vouch for people you've met up with")
				.addSubcommand((sub) =>
					sub
						.setName("add")
						.setDescription("Vouch for someone you've met up with"),
				)
				.addSubcommand((sub) =>
					sub
						.setName("list")
						.setDescription("See and remove vouches you've given to others"),
				)
				.addSubcommand((sub) =>
					sub
						.setName("check")
						.setDescription("See who has vouched for someone"),
				),
		);
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const subcommand = interaction.options.getSubcommand(true);

		switch (subcommand) {
			case "add":
				return this.add(interaction);
			case "list":
				return this.list(interaction);
			case "check":
				return this.check(interaction);
			default:
				throw new Error(`Unknown subcommand: ${subcommand}`);
		}
	}

	private async add(interaction: Command.ChatInputCommandInteraction) {
		return interaction.showModal(buildVouchAddModal());
	}

	private async list(interaction: Command.ChatInputCommandInteraction) {
		return interaction.reply({
			components: await buildVouchList(interaction.user.id),
			flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral,
		});
	}

	private async check(interaction: Command.ChatInputCommandInteraction) {
		return interaction.showModal(buildVouchCheckModal());
	}
}
