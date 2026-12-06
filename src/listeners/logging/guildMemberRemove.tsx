import { Listener } from "@sapphire/framework";
import { GuildMember, MessageFlags } from "discord.js";
import humanizeDuration from "humanize-duration";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { channels, roles } from "#lib/discordObjects";

export class GuildMemberRemoveListener extends Listener {
	public async run(member: GuildMember) {
		const memberFor = member.joinedTimestamp
			? humanizeDuration(Date.now() - member.joinedTimestamp, {
					largest: 2,
					units: ["y", "mo", "d", "h", "m", "s"],
				})
			: "Unknown";
		// highest role first; @everyone shares the guild's ID
		const memberRoles = member.roles.cache
			.filter((role) => role.id !== member.guild.id)
			.sorted((a, b) => b.position - a.position);

		function memberLeftPost(accentColor: number) {
			return fromJsx(
				<Container accentColor={accentColor}>
					<Section
						accessory={<Thumbnail url={member.user.displayAvatarURL()} />}
					>
						<Text>{`
							## User Left
							${member.user}
							### Username
							${member.user.username}
							### Member For
							${memberFor}
							### Roles
							${memberRoles.size ? memberRoles.map((role) => role.toString()).join(", ") : "None"}
						`}</Text>
						<Text>-# ID {member.user.id}</Text>
					</Section>
				</Container>,
			);
		}

		await channels.log.send({
			components: memberLeftPost(colors.staffGreen.decimal),
			flags: MessageFlags.IsComponentsV2,
		});

		if (member.roles.cache.has(roles.leavingAlert.id)) {
			await channels.alert.send({
				components: memberLeftPost(colors.yellow.decimal),
				flags: MessageFlags.IsComponentsV2,
			});
		}
	}
}
