import { Listener } from "@sapphire/framework";
import {
	ContainerBuilder,
	GuildMember,
	TextDisplayBuilder,
	MessageFlags,
	SectionBuilder,
	ThumbnailBuilder,
} from "discord.js";

import { colors } from "#config/colors";
import { channels, roles } from "#lib/discordObjects";
import { removeTabs } from "#util/removeTabs";

export class GuildMemberRemoveListener extends Listener {
	public async run(member: GuildMember) {
		const components = [
			new ContainerBuilder()
				.setAccentColor(colors.staffGreen.decimal)

				.addSectionComponents(
					new SectionBuilder()
						.setThumbnailAccessory(
							new ThumbnailBuilder().setURL(member.user.displayAvatarURL()),
						)
						.addTextDisplayComponents(
							new TextDisplayBuilder().setContent(
								removeTabs(
									`
										## User Left
										${member.user}
										${member.user.username}
										${member.user.id}
										Roles
										${member.roles.cache.map((role) => role.toString()).join(", ")}
									`,
								),
							),
						),
				),
		];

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
