import { Listener } from "@sapphire/framework";
import { GuildMember, MessageFlags } from "discord.js";
import humanizeDuration from "humanize-duration";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { channels } from "#lib/discordObjects";

export class GuildMemberAddListener extends Listener {
	public async run(member: GuildMember) {
		const accountAge = humanizeDuration(
			Date.now() - member.user.createdTimestamp,
			{
				largest: 2,
				units: ["y", "mo", "d", "h", "m", "s"],
			},
		);

		await channels.log.send({
			components: fromJsx(
				<Container accentColor={colors.staffGreen.decimal}>
					<Section
						accessory={<Thumbnail url={member.user.displayAvatarURL()} />}
					>
						<Text>{`
							## User Joined
							${member.user}
							### Username
							${member.user.username}
							### Account Age
							${accountAge}
						`}</Text>
						<Text>-# ID {member.user.id}</Text>
					</Section>
				</Container>,
			),
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
