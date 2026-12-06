import { Command } from "@sapphire/framework";
import { PermissionFlagsBits, ChannelType } from "discord.js";

import { slowmode } from "#features/moderation/actions/tools/slowmode";
import { parseDurationInput } from "#features/moderation/parseDurationInput";
import { getDuration } from "#util/getDuration";

export class SlowmodeCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder
				.setName("slowmode")
				.setDescription("Sets slowmode on a channel.")
				.addStringOption((option) =>
					option
						.setName("interval")
						.setDescription(
							"Slowmode interval. Accepts units and abbreviations. Set to 0 to disable slowmode.",
						)
						.setRequired(true),
				)
				.addChannelOption((option) =>
					option
						.setName("channel")
						.setDescription("Channel to set slowmode on")
						.addChannelTypes(
							ChannelType.GuildText,
							ChannelType.GuildAnnouncement,
							ChannelType.GuildStageVoice,
							ChannelType.AnnouncementThread,
							ChannelType.PublicThread,
							ChannelType.GuildVoice,
						),
				)
				.addStringOption((option) =>
					option.setName("reason").setDescription("Reason for the slowmode"),
				)
				.setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		// Discord caps slowmode at 6 hours, and 0 turns it off
		const interval = parseDurationInput({
			input: interaction.options.getString("interval", true),
			min: 0,
			max: getDuration.hours(6),
		});
		const channelOption = interaction.options.getChannel("channel", false, [
			ChannelType.GuildText,
			ChannelType.GuildAnnouncement,
			ChannelType.GuildStageVoice,
			ChannelType.AnnouncementThread,
			ChannelType.PublicThread,
			ChannelType.GuildVoice,
		]);

		if (!interaction.channel || interaction.channel.isDMBased()) {
			throw new Error("Expected a guild channel");
		}

		const targetChannel = channelOption ?? interaction.channel;

		await interaction.deferReply();

		//use slowmode module for all execution
		await interaction.editReply(
			await slowmode({
				targetChannel,
				reason: interaction.options.getString("reason") ?? undefined,
				author: interaction.user,
				interval,
			}),
		);
	}
}
