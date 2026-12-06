import { Listener } from "@sapphire/framework";
import { GuildMember, MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { channels, roles } from "#lib/discordObjects";

export class GuildMemberRemoveListener extends Listener {
	public async run(member: GuildMember) {
		const components = fromJsx(
			<Container accentColor={colors.staffGreen.decimal}>
				<Section accessory={<Thumbnail url={member.user.displayAvatarURL()} />}>
					<Text>{`
						## User Left
						${member.user}
						${member.user.username}
						${member.user.id}
						Roles
						${member.roles.cache.map((role) => role.toString()).join(", ")}
					`}</Text>
				</Section>
			</Container>,
		);

		await channels.log.send({
			components,
			flags: MessageFlags.IsComponentsV2,
		});

		if (member.roles.cache.has(roles.leavingAlert.id)) {
			await channels.alert.send({
				components,
				flags: MessageFlags.IsComponentsV2,
			});
		}
	}
}
