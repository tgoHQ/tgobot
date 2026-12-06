import { Command } from "@sapphire/framework";
import { MessageFlags } from "discord.js";
import humanizeDuration from "humanize-duration";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { Emoji } from "#config/emoji";

export class AboutCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder
				.setName("about")
				.setDescription("Displays information about this bot.");
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const uptime = humanizeDuration(interaction.client.uptime, {
			largest: 1,
			maxDecimalPoints: 0,
		});

		await interaction.reply({
			flags: MessageFlags.IsComponentsV2,
			components: fromJsx(
				<Container accentColor={colors.staffGreen.decimal}>
					<Text>{`
						# \`tgobot\`
						-# Up for ${uptime}
					`}</Text>
					<Separator spacing="large" />
					<Text>{`
						### ${Emoji.Developer} Developer
						\`tgobot\` was built by <@247070105916276736>.
						### ${Emoji.Shine2} Open Source
						\`tgobot\` is AGPLv3! You can view and use the source code on [GitHub](https://github.com/tgoHQ/tgobot).
						### ${Emoji.IconsDiscord} Icons
						Some icons used by this bot are provided by [iconsdiscord](https://discord.com/invite/aPvvhefmt3).
					`}</Text>
				</Container>,
			),
			allowedMentions: {},
		});
	}
}
